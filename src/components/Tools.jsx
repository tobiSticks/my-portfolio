import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { toolGroups, usesOf } from "../data/portfolio";
import { Heading } from "./Reveal";
import { SWEEP } from "../easing";

export default function Tools() {
  const [tool, setTool] = useState("TypeScript");
  const panel = useRef(null);
  const uses = usesOf(tool);

  const pick = (t) => {
    setTool(t);
    // On small screens the result sits below the buttons, so bring it into view.
    if (!window.matchMedia("(min-width: 1024px)").matches) panel.current?.scrollIntoView({ block: "start" });
  };

  return (
    <section id="tools" className="bg-ash">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <Heading intro="Pick one to see where I have used it.">Tools I work with</Heading>
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="space-y-7">
            {toolGroups.map((group) => (
              <div key={group.name} role="group" aria-label={group.name}>
                <h3 className="mb-3 text-smoke">{group.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.tools.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={t === tool}
                      onClick={() => pick(t)}
                      className={`relative isolate min-h-11 cursor-pointer overflow-hidden rounded-[2px] bg-white px-4 font-semibold transition-colors duration-300 ${t === tool ? "text-white" : "hover:text-crimson"}`}
                    >
                      <span
                        aria-hidden
                        className="absolute inset-y-0 -inset-x-[30%] -z-10 bg-crimson transition-transform duration-400 ease-sweep"
                        style={{ transform: `translateX(${t === tool ? "0" : "-120%"}) skewX(-22deg)` }}
                      />
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div ref={panel} className="bg-ink p-6 text-white sm:p-8 lg:min-h-[34rem]" aria-live="polite">
            <p className="display text-2xl sm:text-3xl">{tool}</p>
            <p className="mt-1 text-silver">Used in {uses.length === 1 ? "one place" : `${uses.length} places`}</p>
            <ul className="on-dark mt-5">
              <AnimatePresence mode="popLayout" initial={false}>
                {uses.map((u) => (
                  <motion.li
                    key={u.id}
                    layout
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: SWEEP }}
                    className="border-t border-white/20 py-2.5"
                  >
                    {u.href ? (
                      <a href={u.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold">
                        <span className="wipe">{u.title}</span>
                        <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    ) : (
                      <span className="font-semibold">{u.title}</span>
                    )}
                    <span className="block text-[0.9375rem] text-silver">{u.note}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
