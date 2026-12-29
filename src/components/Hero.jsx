import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { profile } from "../data/portfolio";
import { Line } from "./Reveal";
import { SWEEP } from "../easing";

/* The photo edge and both stripes share one slope and one sweep, so they move as a single piece of cloth. */
const slab = (top, bottom, width, shift = 0) =>
  `polygon(${top + shift}% 0%, ${top + width + shift}% 0%, ${bottom + width + shift}% 100%, ${bottom + shift}% 100%)`;

function Slab({ top, bottom, width, className, children }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={`absolute inset-0 ${className}`}
      initial={reduced ? false : { clipPath: slab(top, bottom, width, 100) }}
      animate={{ clipPath: slab(top, bottom, width) }}
      transition={{ duration: 1.3, delay: 0.15, ease: SWEEP }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-7%"]);

  return (
    <section id="top" ref={ref} className="on-dark relative overflow-hidden bg-wine text-white">
      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-center pt-14 pb-10 lg:min-h-[min(calc(100svh-4rem),50rem)] lg:w-[56%] lg:py-16">
          <h1 className="display text-[clamp(3rem,7.4vw,6.4rem)]">
            {profile.name.map((part, i) => (
              <Line key={part} delay={0.25 + i * 0.1}>
                {part}
              </Line>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.95 }}>
            <p className="mt-6 text-xl font-semibold sm:text-2xl">{profile.role}</p>
            <p className="mt-3 max-w-[34rem] text-lg text-silver">{profile.pitch}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn bg-white text-wine" style={{ "--fill": "var(--color-crimson)", "--hover-ink": "#fff" }}>
                See my work <ArrowDown className="size-4" aria-hidden />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="btn border border-white/50"
                style={{ "--fill": "#fff", "--hover-ink": "var(--color-wine)" }}
              >
                Email me
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-12 place-items-center">
                <Linkedin className="size-5" />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-12 place-items-center">
                <Github className="size-5" />
              </a>
            </div>
            <p className="mt-6 text-silver">In Abuja, Nigeria (UTC+1). Open to remote roles.</p>
          </motion.div>
        </div>
      </div>

      <div className="relative h-[105vw] max-h-[36rem] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:max-h-none lg:w-1/2">
        <Slab top={20.5} bottom={0.5} width={0.9} className="bg-silver" />
        <Slab top={23} bottom={3} width={3.6} className="bg-crimson" />
        <Slab top={28.2} bottom={8.2} width={92} className="bg-ink">
          <motion.img
            src="./assets/tobi.webp"
            alt="Oluwatobi Adeniji in a dark suit and striped tie"
            width="1000"
            height="1250"
            fetchPriority="high"
            className="absolute top-0 right-0 h-[108%] w-[92%] object-cover object-[50%_12%]"
            style={{ y: drift }}
          />
        </Slab>
      </div>
    </section>
  );
}
