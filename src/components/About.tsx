import { motion } from "framer-motion";
import portraitAlt from "../assets/portrait-alt.png";
import { fadeUp, scaleIn, staggerContainer } from "../lib/motion";
import { Atmosphere } from "./ui/Atmosphere";

const focusAreas = [
  "Product leadership",
  "React.js / Node.js",
  "Client communication",
  "Release management",
];

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black py-14 text-white sm:py-16"
    >
      <Atmosphere tone="light" />
      <div className="relative mx-auto grid max-w-[88rem] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[auto_1fr] lg:gap-12 lg:px-8">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="mx-auto h-52 w-52 overflow-hidden rounded-full border-4 border-cobalt-500 shadow-[0_20px_50px_-24px_rgba(0,160,227,0.75)] sm:h-60 sm:w-60">
            <img
              src={portraitAlt}
              alt="Portrait of Praveen Rajkumar"
              className="h-full w-full object-cover object-[center_16%]"
            />
          </div>
          <p className="mt-4 font-sans text-xs uppercase tracking-[0.2em] text-white/45">
            India · Full-stack product lead
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            variants={fadeUp}
            className="font-sans text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ember-700"
          >
            About
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white"
          >
            Interfaces with the weight of a product studio.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-2xl font-sans text-sm leading-7 text-white/70 sm:text-base"
          >
            I lead product development at Digylax — HRMS, Ticket Management
            System, and Supplys Spot. The work sits between team leadership,
            client communication, and hands-on React.js / Node.js engineering.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-2xl font-sans text-sm leading-7 text-white/70 sm:text-base"
          >
            Earlier years were spent modernizing React and React Native products
            across commerce, healthcare, and operations — always with a bias
            toward clear screens and calm releases.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-6 grid gap-2 sm:grid-cols-2"
          >
            {focusAreas.map((item, index) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="font-display text-sm text-ember-600">
                  0{index + 1}
                </p>
                <p className="mt-3 font-sans text-sm font-medium text-white">
                  {item}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
