import { useState } from "react";
import { motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { profile } from "../data/portfolio";
import { Line } from "./Reveal";
import { SWEEP } from "../easing";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <motion.section
      id="contact"
      className="on-dark relative overflow-hidden bg-crimson text-white"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
    >
      {[
        ["w-[9%] bg-wine", "68%", 0],
        ["w-[1.4%] bg-silver", "80%", 0.08],
        ["w-[3.5%] bg-wine", "84%", 0.16],
      ].map(([look, left, delay]) => (
        <motion.div
          key={left}
          aria-hidden
          className={`absolute -inset-y-4 hidden lg:block ${look}`}
          style={{ left, skewX: -11 }}
          variants={{ hidden: { y: "-110%" }, shown: { y: "0%" } }}
          transition={{ duration: 0.9, delay, ease: SWEEP }}
        />
      ))}
      <div className="relative mx-auto max-w-[1240px] px-5 pt-20 pb-10 sm:px-8 lg:pt-28">
        <div className="max-w-2xl">
          <h2 className="display text-[clamp(2.5rem,7vw,5rem)]">
            <Line onView>Hiring? Let’s talk.</Line>
          </h2>
          <p className="mt-5 max-w-xl text-lg">
            I am looking for a full-time frontend or full-stack role, remote or in Abuja, and I take on contracts too.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn bg-white text-wine" style={{ "--fill": "var(--color-wine)", "--hover-ink": "#fff" }}>
              {profile.email}
            </a>
            <button type="button" onClick={copy} className="btn cursor-pointer border border-white/70" style={{ "--fill": "#fff", "--hover-ink": "var(--color-wine)" }}>
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
            </button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-1 font-semibold">
            {[
              [profile.linkedin, "LinkedIn"],
              [profile.github, "GitHub"],
              [profile.cv, "View CV"],
              [`tel:${profile.phone.replace(/\s/g, "")}`, profile.phone],
            ].map(([href, label]) => (
              <a key={label} href={href} {...(href.startsWith("tel") ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="inline-flex min-h-11 items-center">
                <span className="wipe">{label}</span>
              </a>
            ))}
          </div>
        </div>
        <p className="mt-20">© {new Date().getFullYear()} Oluwatobi Adeniji</p>
      </div>
    </motion.section>
  );
}
