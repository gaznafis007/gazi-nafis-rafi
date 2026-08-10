"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/components/providers/motion-provider";

type Options = {
  typeSpeed?: number;
  deleteSpeed?: number;
  holdTime?: number;
  loop?: boolean;
  startDelay?: number;
};

/** Cycles through phrases with a type/delete effect. */
export function useTypewriter(words: string[], options: Options = {}) {
  const {
    typeSpeed = 55,
    deleteSpeed = 28,
    holdTime = 1800,
    loop = true,
    startDelay = 400,
  } = options;

  const reducedMotion = useReducedMotion();
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [reducedMotion, startDelay]);

  useEffect(() => {
    if (reducedMotion || !started || words.length === 0) return;

    const word = words[index % words.length];

    if (!deleting && text === word) {
      if (!loop && index === words.length - 1) return;
      const t = setTimeout(() => setDeleting(true), holdTime);
      return () => clearTimeout(t);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }

    const t = setTimeout(
      () => {
        setText((prev) =>
          deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1)
        );
      },
      deleting ? deleteSpeed : typeSpeed
    );

    return () => clearTimeout(t);
  }, [
    text,
    deleting,
    index,
    words,
    typeSpeed,
    deleteSpeed,
    holdTime,
    loop,
    reducedMotion,
    started,
  ]);

  // Reduced motion: show the first phrase immediately, no animation.
  if (reducedMotion) {
    return { text: words[0] ?? "", isDeleting: false };
  }

  return { text, isDeleting: deleting };
}
