import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      const sections = ["home", "about", "skills", "experience", "projects", "contact"];
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom >= 140;
      });
      if (current) setActive(`#${current}`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav className="mx-auto flex h-14 max-w-[88rem] items-center justify-between rounded-full border border-cobalt-200 bg-cream/80 px-3 pl-5 shadow-[0_20px_60px_-30px_rgba(60,52,82,0.25)] backdrop-blur-xl">
        <a href="#home" onClick={closeMenu} className="font-display text-lg font-semibold tracking-display text-charcoal">
          Praveen<span className="text-ember-500">.</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative rounded-full px-3.5 py-2 font-sans text-[0.78rem] transition ${
                active === item.href ? "text-charcoal" : "text-charcoal/65 hover:text-charcoal"
              }`}
            >
              {active === item.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-ember-300"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          ))}
        </div>

        <a
          href="/Assets/Praveen Resume.pdf"
          download="Praveen_Rajkumar_Resume.pdf"
          className="hidden rounded-full bg-cobalt-300 px-4 py-2 font-sans text-xs font-semibold text-charcoal transition hover:bg-ember-400 md:inline-flex"
        >
          Resume
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-full text-charcoal md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mx-auto mt-2 max-w-[88rem] rounded-3xl border border-cobalt-200 bg-cream/95 p-4 text-charcoal backdrop-blur-xl md:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="block rounded-2xl px-3 py-3 font-sans text-base"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/Assets/Praveen Resume.pdf"
            download="Praveen_Rajkumar_Resume.pdf"
            className="mt-2 flex justify-center rounded-full bg-white py-3 font-sans text-sm font-semibold text-charcoal"
          >
          Resume
        </a>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}
