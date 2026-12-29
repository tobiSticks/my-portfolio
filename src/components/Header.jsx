import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/portfolio";
import { SWEEP } from "../easing";

const links = [
  ["work", "Work"],
  ["tools", "Tools"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["top", ...links.map(([id]) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, []);

  return (
    <header className="on-dark sticky top-0 z-50 bg-wine text-white">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-lg font-bold" style={{ fontStretch: "118%" }}>
          Tobi Adeniji
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} className="relative py-2">
              {label}
              {active === id && (
                <motion.span
                  layoutId="nav-mark"
                  className="absolute inset-x-0 bottom-0.5 h-[3px] -skew-x-[22deg] bg-white"
                  transition={{ duration: 0.4, ease: SWEEP }}
                />
              )}
            </a>
          ))}
          <a
            href={profile.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="btn !min-h-10 bg-white text-wine"
            style={{ "--fill": "var(--color-crimson)", "--hover-ink": "#fff" }}
          >
            View CV
          </a>
        </div>
        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full overflow-hidden bg-wine-deep md:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.4, ease: SWEEP }}
          >
            <div className="flex flex-col px-5 py-4 text-2xl font-semibold">
              {links.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="py-3" onClick={() => setOpen(false)}>
                  {label}
                </a>
              ))}
              <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="py-3">
                View CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-crimson" style={{ scaleX: progress }} />
    </header>
  );
}
