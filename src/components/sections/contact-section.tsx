"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionHeading } from "@/components/motion/section-heading";
import { ScrollStage } from "@/components/motion/scroll-stage";
import { Prompt } from "@/components/ui/terminal-window";
import { submitContact, type ContactFormState } from "@/lib/actions/contact";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const initialState: ContactFormState = { success: false, message: "" };

type Field = {
  key: "name" | "email" | "message";
  label: string;
  question: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
};

const FIELDS: Field[] = [
  {
    key: "name",
    label: "name",
    question: "Who am I talking to?",
    type: "text",
    placeholder: "your name",
  },
  {
    key: "email",
    label: "email",
    question: "Where should I reply?",
    type: "email",
    placeholder: "you@example.com",
  },
  {
    key: "message",
    label: "message",
    question: "What's on your mind?",
    type: "textarea",
    placeholder: "tell me about your project...",
  },
];

function CopyRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} copied to clipboard`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  return (
    <div className="group flex items-center gap-3 border border-term-green/15 bg-term-green/[0.02] p-3 transition-colors hover:border-term-green/40">
      <span className="flex size-9 shrink-0 items-center justify-center border border-term-green/25 bg-term-green/10 text-term-green">
        <Icon className="size-4" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="block truncate font-mono text-sm text-foreground transition-colors hover:text-term-green"
          >
            {value}
          </a>
        ) : (
          <p className="truncate font-mono text-sm text-foreground">{value}</p>
        )}
      </div>

      <button
        onClick={copy}
        aria-label={`Copy ${label}`}
        data-cursor-label="copy"
        className="shrink-0 text-muted-foreground opacity-0 transition-opacity hover:text-term-green group-hover:opacity-100"
      >
        {copied ? (
          <Check className="size-4 text-term-green" />
        ) : (
          <Copy className="size-4" />
        )}
      </button>
    </div>
  );
}

export function ContactSection() {
  const [state, action, pending] = useActionState(submitContact, initialState);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!state.message) return;
    if (state.success) {
      toast.success(state.message);
      setValues({ name: "", email: "", message: "" });
      setStep(0);
    } else {
      toast.error(state.message);
    }
  }, [state]);

  const activeField = FIELDS[step];
  const isLast = step === FIELDS.length - 1;

  // Keep the caret in the console as the visitor advances through prompts,
  // but never steal focus on first paint.
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    inputRef.current?.focus({ preventScroll: true });
  }, [step]);

  const goNext = () => {
    if (!values[activeField.key].trim()) return;
    if (!isLast) setStep((s) => s + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && !isLast) {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <section id="contact" className="section-padding scroll-mt-nav">
      <div className="container mx-auto px-4">
        <SectionHeading
          index="05"
          command="./connect.sh --init"
          title="Open a Channel"
          description="Got a project, a role, or just a good idea? The console is live."
        />

        <ScrollStage className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* ---------- Left: direct channels ---------- */}
          <div data-anim className="space-y-6">
            <div className="terminal-panel rounded-md p-5">
              <p className="mb-4 font-mono text-xs">
                <Prompt path="~/contact" />
                <span className="text-foreground">cat channels.json</span>
              </p>

              <div className="space-y-3">
                <CopyRow
                  icon={Mail}
                  label="email"
                  value={profile.email}
                  href={`mailto:${profile.email}`}
                />
                <CopyRow
                  icon={Phone}
                  label="phone"
                  value={profile.phone}
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                />
                <CopyRow icon={MapPin} label="location" value={profile.location} />
              </div>
            </div>

            <div className="terminal-panel rounded-md p-5">
              <p className="mb-3 font-mono text-xs">
                <Prompt path="~/contact" />
                <span className="text-foreground">status --now</span>
              </p>
              <ul className="space-y-2 font-mono text-xs">
                <li className="flex items-center gap-2 text-term-green">
                  <span className="size-1.5 rounded-full bg-term-green shadow-[0_0_6px_var(--term-green)]" />
                  Available for freelance & full-time
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-term-cyan" />
                  Typical reply time: under 24h
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-term-amber" />
                  Timezone: GMT+6 (Asia/Dhaka)
                </li>
              </ul>
            </div>
          </div>

          {/* ---------- Right: interactive console form ---------- */}
          <div data-anim>
            <div className="terminal-panel overflow-hidden rounded-md">
              <div className="flex items-center gap-2 border-b border-term-green/20 bg-term-green/[0.04] px-3 py-2">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-term-red/70" />
                  <span className="size-2.5 rounded-full bg-term-amber/70" />
                  <span className="size-2.5 rounded-full bg-term-green/70" />
                </div>
                <span className="ml-1 font-mono text-[11px] text-muted-foreground">
                  message-composer — bash — 80×24
                </span>
              </div>

              <form
                ref={formRef}
                action={action}
                className="space-y-4 p-5 font-mono text-sm"
              >
                {/* Hidden inputs carry the real values to the server action */}
                {FIELDS.map((f) => (
                  <input
                    key={f.key}
                    type="hidden"
                    name={f.key}
                    value={values[f.key]}
                  />
                ))}

                <p className="text-muted-foreground">
                  <span className="text-term-green">$</span> ./connect.sh
                </p>
                <p className="text-term-cyan">
                  Initializing secure channel... <span className="text-term-green">OK</span>
                </p>

                {/* Answered steps */}
                {FIELDS.slice(0, step).map((f) => (
                  <div key={f.key} className="space-y-1">
                    <p className="text-muted-foreground">
                      <span className="text-term-green">?</span> {f.question}
                    </p>
                    <p className="flex items-start gap-2 text-foreground">
                      <span className="text-term-cyan">›</span>
                      <span className="whitespace-pre-wrap break-words">
                        {values[f.key]}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStep(FIELDS.indexOf(f))}
                        className="ml-auto shrink-0 text-[10px] uppercase tracking-wider text-muted-foreground hover:text-term-green"
                      >
                        edit
                      </button>
                    </p>
                    {state.errors?.[f.key] && (
                      <p className="text-xs text-term-red">
                        ✗ {state.errors[f.key][0]}
                      </p>
                    )}
                  </div>
                ))}

                {/* Active step */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeField.key}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-2"
                  >
                    <label
                      htmlFor={`field-${activeField.key}`}
                      className="block text-muted-foreground"
                    >
                      <span className="text-term-green">?</span>{" "}
                      {activeField.question}
                    </label>

                    <div className="flex items-start gap-2 border border-term-green/25 bg-term-green/[0.03] px-3 py-2 transition-colors focus-within:border-term-green focus-within:bg-term-green/[0.06]">
                      <span className="pt-0.5 text-term-cyan">›</span>
                      {activeField.type === "textarea" ? (
                        <textarea
                          id={`field-${activeField.key}`}
                          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                          rows={4}
                          value={values[activeField.key]}
                          onChange={(e) =>
                            setValues((v) => ({
                              ...v,
                              [activeField.key]: e.target.value,
                            }))
                          }
                          placeholder={activeField.placeholder}
                          className="w-full resize-none bg-transparent text-foreground caret-term-green outline-none placeholder:text-muted-foreground/50"
                          autoComplete="off"
                        />
                      ) : (
                        <input
                          id={`field-${activeField.key}`}
                          ref={inputRef as React.RefObject<HTMLInputElement>}
                          type={activeField.type}
                          value={values[activeField.key]}
                          onChange={(e) =>
                            setValues((v) => ({
                              ...v,
                              [activeField.key]: e.target.value,
                            }))
                          }
                          onKeyDown={handleKeyDown}
                          placeholder={activeField.placeholder}
                          className="w-full bg-transparent text-foreground caret-term-green outline-none placeholder:text-muted-foreground/50"
                          autoComplete={
                            activeField.key === "email" ? "email" : "name"
                          }
                        />
                      )}
                    </div>

                    {state.errors?.[activeField.key] && (
                      <p className="text-xs text-term-red">
                        ✗ {state.errors[activeField.key][0]}
                      </p>
                    )}

                    {!isLast && (
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                        press enter to continue
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2">
                  {!isLast ? (
                    <button
                      type="button"
                      onClick={goNext}
                      disabled={!values[activeField.key].trim()}
                      data-cursor-label="next"
                      className="group relative overflow-hidden border border-term-green/50 px-5 py-2.5 text-xs uppercase tracking-wider text-term-green transition-colors hover:text-background disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:text-term-green"
                    >
                      <span className="absolute inset-0 origin-left scale-x-0 bg-term-green transition-transform duration-300 ease-out group-enabled:group-hover:scale-x-100" />
                      <span className="relative z-10">next →</span>
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={pending || !values.message.trim()}
                      data-cursor-label="transmit"
                      className={cn(
                        "group relative inline-flex items-center gap-2 overflow-hidden border border-term-green bg-term-green/10 px-6 py-2.5 text-xs uppercase tracking-wider text-term-green transition-colors",
                        "hover:text-background disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-term-green"
                      )}
                    >
                      <span className="absolute inset-0 origin-left scale-x-0 bg-term-green transition-transform duration-300 ease-out group-enabled:group-hover:scale-x-100" />
                      <Send className="relative z-10 size-3.5" />
                      <span className="relative z-10">
                        {pending ? "transmitting..." : "send message"}
                      </span>
                    </button>
                  )}

                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                      className="text-xs uppercase tracking-wider text-muted-foreground hover:text-term-green"
                    >
                      ← back
                    </button>
                  )}
                </div>

                {/* Transmission log */}
                {pending && (
                  <p className="text-xs text-term-amber">
                    ▸ encrypting payload...{" "}
                    <span className="animate-blink">█</span>
                  </p>
                )}
                {state.message && state.success && (
                  <p className="text-xs text-term-green">
                    ✓ {state.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </ScrollStage>
      </div>
    </section>
  );
}
