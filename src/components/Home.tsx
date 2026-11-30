import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import portrait from "../assets/portrait.png";
import { easeOut, fadeUp, staggerContainer } from "../lib/motion";
import { Atmosphere } from "./ui/Atmosphere";

const heroStats = [
  { value: "06+", label: "Years" },
  { value: "03", label: "Products" },
  { value: "Lead", label: "Engineer" },
];

export function Home() {
  const stage = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  return (
    <section
      ref={stage}
      id="home"
      className="relative overflow-hidden bg-cream text-charcoal"
    >
      <Atmosphere />

      <div className="relative z-10 mx-auto grid max-w-[88rem] items-center gap-8 px-4 pb-10 pt-24 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:pb-14 lg:pt-28">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={fadeUp} className="eyebrow">
            Lead Software Engineer
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-4 font-display text-[clamp(3.4rem,7vw,6.4rem)] font-semibold leading-[0.88] tracking-[-0.055em] text-charcoal"
          >
            {"Praveen".split("").map((letter, index) => (
              <motion.span
                key={`p-${index}`}
                className="inline-block"
                initial={{ y: "40%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.08 + index * 0.035, ease: easeOut }}
              >
                {letter}
              </motion.span>
            ))}
            <span className="block text-charcoal/80">
              {"Rajkumar".split("").map((letter, index) => (
                <motion.span
                  key={`r-${index}`}
                  className="inline-block"
                  initial={{ y: "40%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.28 + index * 0.035, ease: easeOut }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl font-sans text-base font-light leading-7 text-charcoal/60"
          >
            Product development across HRMS, ticket systems, and supply
            platforms. Full-stack with React.js and Node.js — cinematic
            interfaces, reliable releases.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="btn-primary">
              Selected work
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-ghost">
              Start a conversation
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-cobalt-200 pt-5"
          >
            {heroStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.35 + index * 0.07,
                  ease: easeOut,
                }}
              >
                <p className="font-display text-3xl font-semibold tracking-display text-charcoal">
                  {stat.value}
                </p>
                <p className="mt-1 font-sans text-xs uppercase tracking-[0.18em] text-charcoal/45">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: easeOut }}
          className="relative mx-auto w-full max-w-sm"
        >
          <motion.div
            className="absolute -inset-5 rounded-full border border-cobalt-400/40"
            animate={{ rotate: -360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            aria-hidden="true"
          />
          <motion.div
            className="absolute -inset-3 rounded-full border border-dashed border-ember-400/80"
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            aria-hidden="true"
          />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto aspect-square w-[min(100%,22rem)] overflow-hidden rounded-full border-4 border-white shadow-[0_30px_80px_-30px_rgba(238,141,98,0.45)]"
          >
            <img
              src={portrait}
              alt="Praveen Rajkumar"
              className="h-full w-full object-cover object-[center_18%]"
              loading="eager"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: [10, 0, -4, 0] }}
            transition={{ delay: 0.45, duration: 1.1, ease: easeOut }}
            className="absolute -bottom-4 left-1/2 w-max max-w-[16rem] -translate-x-1/2 rounded-2xl bg-ember-600 px-4 py-2 text-center text-charcoal shadow-[0_16px_40px_-18px_rgba(255,23,68,0.9)]"
          >
            <p className="font-sans text-[0.68rem] uppercase tracking-[0.16em]">
              Digylax · Product Development
            </p>
            <p className="mt-1 font-display text-sm font-semibold">
              Available for leadership roles
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
