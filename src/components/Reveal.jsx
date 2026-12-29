import { motion } from "motion/react";
import { SWEEP } from "../easing";


/** A line of display type that rises out of its own baseline. */
export function Line({ children, delay = 0, onView = false }) {
  const shown = { y: "0%" };
  return (
    <motion.span
      className="block overflow-hidden pb-[0.18em] -mb-[0.18em]"
      initial="hidden"
      {...(onView ? { whileInView: "shown", viewport: { once: true, amount: 0.6 } } : { animate: "shown" })}
    >
      <motion.span
        className="block"
        variants={{ hidden: { y: "120%" }, shown }}
        transition={{ duration: 0.8, delay, ease: SWEEP }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

export function Heading({ children, intro }) {
  return (
    <div className="max-w-3xl">
      <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">
        <Line onView>{children}</Line>
      </h2>
      {intro && <p className="mt-4 text-lg text-smoke">{intro}</p>}
    </div>
  );
}
