import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { easeOut } from "../lib/motion";

type Phase = "load" | "write" | "letters" | "exit" | "gone";

const letters = ["H", "E", "L", "L", "O"];
const RADIUS = 54;
const CIRC = 2 * Math.PI * RADIUS;
const COUNT_MS = 1500;

export function Intro() {
  const [phase, setPhase] = useState<Phase>("load");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase("gone");
      return;
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const start = performance.now();
    let frame = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      setProgress(t * 100);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    const toWrite = window.setTimeout(() => setPhase("write"), COUNT_MS + 180);
    const toLetters = window.setTimeout(() => setPhase("letters"), COUNT_MS + 180 + 1500);
    const toExit = window.setTimeout(() => setPhase("exit"), COUNT_MS + 180 + 1500 + 1100);
    const toGone = window.setTimeout(() => {
      document.body.style.overflow = previous;
      setPhase("gone");
    }, COUNT_MS + 180 + 1500 + 1100 + 700);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(toWrite);
      window.clearTimeout(toLetters);
      window.clearTimeout(toExit);
      window.clearTimeout(toGone);
      document.body.style.overflow = previous;
    };
  }, []);

  const shown = Math.round(progress);
  const offset = CIRC * (1 - progress / 100);

  return (
    <AnimatePresence>
      {phase !== "gone" && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-cream text-charcoal"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "exit" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: easeOut }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 42%, rgba(0,160,227,0.22), transparent 46%), radial-gradient(ellipse at 80% 90%, rgba(255,23,68,0.18), transparent 40%)",
            }}
          />

          <AnimatePresence mode="wait">
            {phase === "load" && (
              <motion.div
                key="loader"
                className="relative grid h-44 w-44 place-items-center"
                exit={{ scale: 0.86, opacity: 0 }}
                transition={{ duration: 0.35, ease: easeOut }}
              >
                <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                  <circle
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    fill="none"
                    stroke="#e07a52"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={CIRC}
                    strokeDashoffset={offset}
                  />
                </svg>
                <p className="font-display text-5xl font-semibold tabular-nums tracking-[-0.06em]">
                  {shown}
                </p>
              </motion.div>
            )}

            {phase === "write" && (
              <motion.div
                key="write"
                className="px-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <p
                  className="font-italic-display text-[clamp(5.5rem,18vw,9.5rem)] leading-none tracking-wide text-charcoal"
                  aria-label="HELLO"
                >
                  {letters.map((letter, index) => (
                    <motion.span
                      key={`${letter}-${index}`}
                      className="inline-block origin-bottom"
                      initial={{ opacity: 0, y: 28, rotate: -12, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.42,
                        delay: 0.05 + index * 0.16,
                        ease: easeOut,
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </p>
                <motion.span
                  className="mx-auto mt-1 block h-[2px] origin-left bg-ember-500"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.15, ease: easeOut }}
                />
              </motion.div>
            )}

            {(phase === "letters" || phase === "exit") && (
              <motion.p
                key="letters"
                className="flex gap-1 px-6 font-italic-display text-[clamp(5.5rem,18vw,9.5rem)] leading-none"
                aria-label="HELLO"
              >
                {letters.map((letter, index) => (
                  <motion.span
                    key={`${letter}-${index}`}
                    className="inline-block"
                    initial={{ rotate: 0, x: 0, opacity: 1 }}
                    animate={{
                      rotate: [0, index % 2 === 0 ? -8 : 8, 0],
                      y: [0, index % 2 === 0 ? -22 : 16, 0],
                      opacity: phase === "exit" ? 0 : 1,
                    }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.08,
                      ease: easeOut,
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
