import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { easeOut } from "../lib/motion";
import { Atmosphere } from "./ui/Atmosphere";

const projects = [
  {
    index: "01",
    title: "Ticket Management System",
    type: "Digylax",
    summary:
      "Full-stack tickets — status, employee time, hours spent, and conversation history.",
    stack: ["React.js", "Node.js", "Time tracking"],
    cover: "from-[#f7f4fb] via-[#b7d4ea] to-[#f4a27a]",
  },
  {
    index: "02",
    title: "Supplys Spot",
    type: "Digylax",
    summary: "Front-end, back-end, and integrations for a supply product.",
    stack: ["React.js", "Node.js", "Integrations"],
    cover: "from-[#e4f1f8] via-[#9ec6e2] to-[#f7f4fb]",
  },
  {
    index: "03",
    title: "HRMS",
    type: "Digylax",
    summary: "Ongoing development of the Human Resource Management System.",
    stack: ["React.js", "Node.js", "HR workflows"],
    cover: "from-[#ffe4d4] via-[#f4a27a] to-[#f7f4fb]",
  },
  {
    index: "04",
    title: "Grozerbeez",
    type: "Commerce",
    summary: "React Native grocery flows with alerts, delivery, and Razorpay.",
    stack: ["React Native", "Razorpay"],
    cover: "from-[#d3e7f4] via-[#7eb4d6] to-[#fbf9fd]",
  },
  {
    index: "05",
    title: "EasyDaily",
    type: "Operations",
    summary: "Responsive ordering flows and admin-facing service tools.",
    stack: ["React.js", "Admin panel"],
    cover: "from-[#f8b892] via-[#ee8d62] to-[#f7f4fb]",
  },
  {
    index: "06",
    title: "AnythingKovai",
    type: "Local platform",
    summary:
      "Usability, speed, and cleaner interactions for a local service product.",
    stack: ["React.js", "Tailwind CSS"],
    cover: "from-[#f7f4fb] via-[#b7d4ea] to-[#ffe4d4]",
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-cobalt-100 py-14 text-charcoal sm:py-16"
    >
      <Atmosphere />
      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Projects</p>
            <h2 className="section-title mt-3">Selected work</h2>
          </div>
          <p className="max-w-sm font-sans text-sm font-light leading-6 text-charcoal/50">
            Cinematic covers for now. Screenshots can replace them later.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -4 }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.05,
                ease: easeOut,
              }}
              className="group frame flex flex-col bg-white/[0.02]"
            >
              <div
                className={`relative h-16 overflow-hidden bg-gradient-to-r ${project.cover}`}
              >
                <div
                  className="absolute inset-0 opacity-40 transition duration-500 group-hover:opacity-70"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px)",
                    backgroundSize: "18px 100%",
                  }}
                  aria-hidden="true"
                />
                <span className="card-shine" aria-hidden="true" />
                <div className="absolute inset-0 flex items-center justify-between px-4 text-charcoal/80">
                  <span className="font-sans text-[0.65rem] uppercase tracking-[0.18em]">
                    {project.index} · {project.type}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-charcoal" />
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2 px-4 py-3.5">
                <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-charcoal">
                  {project.title}
                </h3>
                <p className="font-sans text-[0.8rem] font-light leading-5 text-charcoal/55">
                  {project.summary}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((item) => (
                    <span key={item} className="tag-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
