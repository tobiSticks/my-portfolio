import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { featured, more } from "../data/portfolio";
import { Heading } from "./Reveal";
import { SWEEP } from "../easing";

function Shot({ project, eager }) {
  return (
    <img
      src={project.image}
      alt={project.alt}
      width="1400"
      height="875"
      loading={eager ? "eager" : "lazy"}
      className="aspect-[8/5] w-full bg-ash object-cover object-top"
    />
  );
}

function Project({ project, index, onActive }) {
  const ref = useRef(null);
  const centred = useInView(ref, { margin: "-48% 0px -48% 0px" });
  useEffect(() => {
    if (centred) onActive(index);
  }, [centred, index, onActive]);

  return (
    <article ref={ref} className="border-t border-line py-10 first:border-t-0 lg:flex lg:min-h-[68vh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-0">
      <div className="mb-6 overflow-hidden border border-line lg:hidden">
        <Shot project={project} />
      </div>
      <p className="text-smoke">
        {project.kind}, <span className="font-semibold text-crimson">{project.status.toLowerCase().replace("google play", "Google Play")}</span>
      </p>
      <h3 className="display mt-2 text-[clamp(1.75rem,3.4vw,2.75rem)]">{project.title}</h3>
      <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed">{project.body}</p>
      <p className="mt-4 max-w-[34rem] text-smoke">{project.tools.join(", ")}</p>
      <div className="mt-6 flex flex-wrap gap-x-7">
        {[
          [project.link, project.linkLabel],
          [project.secondLink, project.secondLinkLabel],
        ]
          .filter(([href]) => href)
          .map(([href, label]) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-crimson">
              <span className="wipe">{label}</span>
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          ))}
      </div>
    </article>
  );
}

function Stage({ active }) {
  const project = featured[active];
  return (
    <div aria-hidden className="sticky top-16 hidden h-[calc(100svh-4rem)] items-center lg:flex">
      <div className="relative aspect-[8/5] w-full overflow-hidden border border-line bg-ash">
        <AnimatePresence initial={false}>
          <motion.div
            key={project.id}
            className="absolute inset-0"
            initial={{ clipPath: "polygon(0% 0%, 0% 0%, -25% 100%, -25% 100%)", zIndex: 1 }}
            animate={{ clipPath: "polygon(0% 0%, 125% 0%, 100% 100%, -25% 100%)", zIndex: 1 }}
            exit={{ zIndex: 0, transition: { duration: 0.75 } }}
            transition={{ duration: 0.75, ease: SWEEP }}
          >
            <Shot project={project} eager />
          </motion.div>
          <motion.div
            key={`${project.id}-stripe`}
            className="absolute inset-y-0 z-10 w-[7%] -skew-x-[21.5deg] bg-crimson"
            initial={{ left: "-22%" }}
            animate={{ left: "118%" }}
            exit={{ opacity: 0, transition: { duration: 0 } }}
            transition={{ duration: 0.75, ease: SWEEP }}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Row({ title, note, open, onToggle, id, children }) {
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="group flex min-h-16 w-full cursor-pointer items-center gap-4 py-4 text-left"
        >
          <span className="flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
            <span className="block text-xl font-semibold transition-colors group-hover:text-crimson">{title}</span>
            <span className="block shrink-0 text-smoke">{note}</span>
          </span>
          <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.35, ease: SWEEP }} className="text-crimson">
            <Plus aria-hidden />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            className="overflow-hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.4, ease: SWEEP }}
          >
            <div className="max-w-[42rem] pr-10 pb-7 leading-relaxed">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);

  return (
    <section id="work" className="mx-auto max-w-[1240px] px-5 pt-20 pb-20 sm:px-8 lg:pt-28">
      <Heading intro="Six products you can open right now.">Selected work</Heading>
      <div className="mt-6 lg:mt-0 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          {featured.map((project, i) => (
            <Project key={project.id} project={project} index={i} onActive={setActive} />
          ))}
        </div>
        <div>
          <Stage active={active} />
        </div>
      </div>

      <div className="mt-10 lg:mt-16">
        <h3 className="display text-2xl sm:text-3xl">Also built</h3>
        <div className="mt-4 border-t border-line">
          {more.map((p) => (
            <Row key={p.id} id={p.id} title={p.title} note={p.status} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)}>
              <p>{p.body}</p>
              <p className="mt-3 text-smoke">{p.tools.join(", ")}</p>
            </Row>
          ))}
        </div>
      </div>
    </section>
  );
}
