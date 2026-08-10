"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/** https://music.youtube.com/watch?v=phLb_SoPBlA */
export const YOUTUBE_VIDEO_ID = "phLb_SoPBlA";
export const TRACK_NAME = "they not like us";

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  getPlayerState: () => number;
  destroy: () => void;
};

type MusicContextValue = {
  playing: boolean;
  ready: boolean;
  play: () => Promise<boolean>;
  pause: () => void;
  toggle: () => Promise<void>;
  onAnalyserFrame: (fn: (data: Uint8Array) => void) => () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

const YT_PLAYING = 1;
const YT_PAUSED = 2;

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used within MusicProvider");
  return ctx;
}

/** Loads the YouTube iframe API script once. */
function loadYouTubeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  const w = window as Window & {
    YT?: { Player: new (...args: unknown[]) => YTPlayer };
    onYouTubeIframeAPIReady?: () => void;
  };

  if (w.YT?.Player) return Promise.resolve();

  return new Promise((resolve) => {
    const prev = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };

    if (!document.getElementById("youtube-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "youtube-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
    }
  });
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const listenersRef = useRef<Set<(data: Uint8Array) => void>>(new Set());
  const syntheticRef = useRef<Uint8Array | null>(null);

  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  const play = useCallback(async () => {
    const player = playerRef.current;
    if (!player) return false;
    try {
      player.playVideo();
      return true;
    } catch {
      return false;
    }
  }, []);

  const pause = useCallback(() => {
    playerRef.current?.pauseVideo();
  }, []);

  const toggle = useCallback(async () => {
    const player = playerRef.current;
    if (!player) return;
    if (player.getPlayerState() === YT_PLAYING) pause();
    else await play();
  }, [play, pause]);

  const onAnalyserFrame = useCallback((fn: (data: Uint8Array) => void) => {
    listenersRef.current.add(fn);
    return () => listenersRef.current.delete(fn);
  }, []);

  // Mount the hidden YouTube player.
  useEffect(() => {
    let destroyed = false;

    void loadYouTubeApi().then(() => {
      if (destroyed || !hostRef.current) return;

      const YT = (window as unknown as { YT: { Player: new (
            el: HTMLElement,
            opts: {
              height: string;
              width: string;
              videoId: string;
              playerVars: Record<string, number | string>;
              events: {
                onReady: (e: { target: YTPlayer }) => void;
                onStateChange: (e: { data: number }) => void;
                onError: () => void;
              };
            }
          ) => YTPlayer } }).YT;

      playerRef.current = new YT.Player(hostRef.current, {
        height: "1",
        width: "1",
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 1,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: (e) => {
            setReady(true);
            e.target.playVideo();
          },
          onStateChange: (e) => {
            setPlaying(e.data === YT_PLAYING);
          },
          onError: () => setReady(false),
        },
      });
    });

    return () => {
      destroyed = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  // Autoplay attempt + unlock on first interaction.
  useEffect(() => {
    const unlock = () => {
      void play();
    };

    void play();

    window.addEventListener("pointerdown", unlock, { once: true, passive: true });
    window.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("touchstart", unlock, { once: true, passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
  }, [play]);

  // Synthetic FFT for the visualiser — YouTube iframes can't expose audio data.
  useEffect(() => {
    if (!syntheticRef.current) syntheticRef.current = new Uint8Array(32);

    let frame = 0;
    const tick = () => {
      if (playing) {
        const data = syntheticRef.current!;
        const t = Date.now() / 1000;
        for (let i = 0; i < data.length; i++) {
          data[i] = Math.floor(
            90 + Math.sin(t * 8 + i * 0.9) * 55 + Math.sin(t * 13 + i) * 25
          );
        }
        listenersRef.current.forEach((fn) => fn(data));
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return (
    <MusicContext.Provider
      value={{ playing, ready, play, pause, toggle, onAnalyserFrame }}
    >
      <div
        ref={hostRef}
        className="pointer-events-none fixed -left-[9999px] -top-[9999px] size-px overflow-hidden opacity-0"
        aria-hidden="true"
      />
      {children}
    </MusicContext.Provider>
  );
}
