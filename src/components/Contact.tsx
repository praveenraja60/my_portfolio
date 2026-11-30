import { motion } from "framer-motion";
import { ArrowUpRight, Linkedin, Mail, Phone } from "lucide-react";
import { easeOut } from "../lib/motion";
import { Atmosphere } from "./ui/Atmosphere";

const links = [
  {
    label: "Email",
    value: "praveenraja60@gmail.com",
    href: "mailto:praveenraja60@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 95665 02092",
    href: "tel:+919566502092",
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "praveen-rajkumar",
    href: "https://www.linkedin.com/in/praveen-rajkumar-59163416b/",
    icon: Linkedin,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ember-100 py-14 text-charcoal sm:py-16"
    >
      <Atmosphere tone="wine" />
      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-10">
        <div className="frame relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,rgba(183,212,234,0.85),transparent_46%),radial-gradient(ellipse_at_bottom_right,rgba(244,162,122,0.55),transparent_42%),#f7f4fb]">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-10 lg:p-10">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="mt-3 max-w-xl font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
                Let’s build the next product.
              </h2>
              <p className="mt-4 max-w-md font-sans text-sm font-light leading-6 text-charcoal/60">
                Product leadership, React / Node platforms, and team-driven delivery.
              </p>
              <a href="mailto:praveenraja60@gmail.com" className="btn-primary mt-6">
                Email Praveen
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              {links.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.label === "LinkedIn" ? "_blank" : undefined}
                    rel={link.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: index * 0.07, ease: easeOut }}
                    whileHover={{ x: 4 }}
                    className="group flex items-center gap-3 rounded-2xl border border-cobalt-200 bg-white/70 px-3.5 py-3 transition duration-300 hover:border-ember-300 hover:bg-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-charcoal/80 transition duration-300 group-hover:border-white/30 group-hover:bg-ember-500 group-hover:text-charcoal">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-sans text-[0.62rem] uppercase tracking-[0.18em] text-charcoal/45">
                        {link.label}
                      </span>
                      <span className="mt-0.5 block truncate font-sans text-sm text-charcoal">
                        {link.value}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-charcoal/35 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-charcoal" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
