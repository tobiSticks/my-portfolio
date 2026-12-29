import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { credentials, roles } from "../data/portfolio";
import { Heading } from "./Reveal";
import { Row } from "./Work";

export default function Experience() {
  const [open, setOpen] = useState(roles[0].id);
  return (
    <section id="experience" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
      <Heading intro="Shipping production software since 2022, for companies and for my own clients.">Experience</Heading>
      <div className="mt-10 border-t border-line">
        {roles.map((r) => (
          <Row
            key={r.id}
            id={r.id}
            title={
              <>
                {r.org}
                <span className="block text-base font-normal text-ink">{r.role}</span>
              </>
            }
            note={r.date}
            open={open === r.id}
            onToggle={() => setOpen(open === r.id ? null : r.id)}
          >
            <ul className="list-disc space-y-2 pl-5 marker:text-crimson">
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Row>
        ))}
      </div>
      <div className="mt-16 grid gap-10 md:grid-cols-3">
        {credentials.map((c) => (
          <div key={c.title}>
            <h3 className="text-xl font-semibold">{c.title}</h3>
            <p className="mt-2 leading-relaxed">{c.body}</p>
            {c.link && (
              <a href={c.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1 font-semibold text-crimson">
                <span className="wipe">{c.linkLabel}</span>
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
