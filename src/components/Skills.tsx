import { motion } from "framer-motion";
import {
  BarChart3,
  BrainCircuit,
  Code2,
  GitBranch,
  LayoutDashboard,
  Server,
  Smartphone,
  Users,
} from "lucide-react";
import { easeOut } from "../lib/motion";
import { Atmosphere } from "./ui/Atmosphere";
import { SectionHeader } from "./ui/SectionHeader";

type SkillTone = {
  card: string;
  icon: string;
  bar: string;
  tag: string;
  title: string;
};

const skillGroups: {
  title: string;
  icon: typeof Code2;
  summary: string;
  skills: string[];
  tone: SkillTone;
}[] = [
  {
    title: "Core Frontend",
    icon: Code2,
    summary: "Modern UI delivery with React, JavaScript, and TypeScript.",
    skills: ["React.js", "JavaScript", "TypeScript", "HTML5 / CSS3"],
    tone: {
      card: "border-white/15 bg-white",
      icon: "bg-ember-600 text-charcoal",
      bar: "bg-ember-500",
      tag: "bg-white/10 text-charcoal",
      title: "text-charcoal",
    },
  },
  {
    title: "UI Frameworks",
    icon: LayoutDashboard,
    summary: "Responsive interfaces, dashboards, and reusable visual systems.",
    skills: ["Tailwind CSS", "Material UI", "Bootstrap", "Reactstrap"],
    tone: {
      card: "border-white/40 bg-white",
      icon: "bg-ember-700 text-charcoal",
      bar: "bg-ember-700",
      tag: "bg-ember-50 text-ember-800",
      title: "text-black",
    },
  },
  {
    title: "Mobile",
    icon: Smartphone,
    summary: "Cross-platform delivery with payments and notifications.",
    skills: ["React Native", "Android / iOS", "Push Notifications", "Razorpay"],
    tone: {
      card: "border-ember-300 bg-ember-50",
      icon: "bg-white text-charcoal",
      bar: "bg-white",
      tag: "bg-ember-100 text-ember-800",
      title: "text-ember-900",
    },
  },
  {
    title: "Backend & Data",
    icon: Server,
    summary: "Full-stack range for APIs, services, and product integrations.",
    skills: ["Node.js", "Express.js", "Supabase", "MySQL / PostgreSQL"],
    tone: {
      card: "border-white/10 bg-ember-900",
      icon: "bg-white text-ember-800",
      bar: "bg-white",
      tag: "bg-white/10 text-charcoal",
      title: "text-charcoal",
    },
  },
  {
    title: "Analysis",
    icon: BarChart3,
    summary:
      "Freshworks workflows, ticket analysis, QA feedback, and delivery insights.",
    skills: [
      "Freshworks",
      "Ticket Analysis",
      "Manual Testing",
      "Release Notes",
      "Requirement Analysis",
    ],
    tone: {
      card: "border-black/10 bg-white",
      icon: "bg-ember-600 text-charcoal",
      bar: "bg-ember-600",
      tag: "bg-white text-charcoal",
      title: "text-black",
    },
  },
  {
    title: "Leadership",
    icon: Users,
    summary: "Team coordination, client updates, and release ownership.",
    skills: [
      "Team Leadership",
      "Client Communication",
      "Release Management",
      "Project Coordination",
    ],
    tone: {
      card: "border-white/20 bg-white",
      icon: "bg-ember-500 text-charcoal",
      bar: "bg-ember-400",
      tag: "bg-ember-900 text-ember-100",
      title: "text-charcoal",
    },
  },
  {
    title: "AI Tooling",
    icon: BrainCircuit,
    summary: "Practical AI workflows for faster builds and prototypes.",
    skills: ["Cursor", "Amazon Q", "Bolt", "Gemini"],
    tone: {
      card: "border-ember-200 bg-white",
      icon: "bg-ember-800 text-charcoal",
      bar: "bg-ember-800",
      tag: "bg-ember-50 text-ember-800",
      title: "text-ember-900",
    },
  },
  {
    title: "Workflow",
    icon: GitBranch,
    summary: "Version control, API validation, QA, and deployment habits.",
    skills: ["Git", "Postman", "Swagger", "VS Code", "Freshworks"],
    tone: {
      card: "border-white/15 bg-ember-700",
      icon: "bg-white text-ember-800",
      bar: "bg-white",
      tag: "bg-white/30 text-charcoal",
      title: "text-charcoal",
    },
  },
];

const highlightSkills = [
  { name: "React.js", color: "bg-white text-charcoal border-black" },
  { name: "Node.js", color: "bg-white text-ember-800 border-white" },
  { name: "TypeScript", color: "bg-ember-900 text-charcoal border-ember-700" },
  { name: "React Native", color: "bg-white text-black border-white" },
  { name: "Freshworks", color: "bg-ember-600 text-charcoal border-ember-500" },
  { name: "Analysis", color: "bg-white text-charcoal border-black" },
  { name: "Release Management", color: "bg-white text-ember-900 border-white" },
  { name: "Team Leadership", color: "bg-ember-700 text-charcoal border-ember-600" },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-cobalt-50 py-14 text-charcoal sm:py-16"
    >
      <Atmosphere tone="wine" />

      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          eyebrow="Skills"
          title="Technical skillset"
          description="A practical stack spanning frontend, mobile, backend, analysis, leadership, and AI tooling."
          align="split"
          light={false}
        />

        <div className="mt-6 flex flex-wrap gap-2">
          {highlightSkills.map((skill, index) => (
            <motion.span
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -3 }}
              className={`rounded-full border px-3 py-1.5 font-sans text-xs font-semibold ${skill.color}`}
            >
              {skill.name}
            </motion.span>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.04, ease: easeOut }}
                whileHover={{ y: -6 }}
                className={`group rounded-2xl border p-4 ${group.tone.card}`}
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ rotate: 8 }}
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${group.tone.icon}`}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.div>
                  <h3 className={`font-display text-lg font-bold ${group.tone.title}`}>
                    {group.title}
                  </h3>
                </div>
                <p className={`mt-3 font-sans text-xs leading-5 opacity-75 ${group.tone.title}`}>
                  {group.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex rounded-full px-2.5 py-1 font-sans text-[0.65rem] font-semibold ${group.tone.tag}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
