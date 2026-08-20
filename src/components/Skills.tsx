import Reveal from "./ui/Reveal";
import Eyebrow from "./ui/Eyebrow";
import { SKILLS } from "../data/content";

export default function Skills() {
  return (
    <section className="py-28 md:py-32" style={{ background: "#FFFFFF" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <Eyebrow>05 — Toolkit</Eyebrow>
          <h2 className="display font-bold leading-[0.95] tracking-[-0.02em] mb-12 md:mb-14" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", color: "#000" }}>
            TOOLS &amp; SKILLS
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex flex-wrap gap-3">
            {SKILLS.map((s) => (
              <span key={s} className="mono text-[12px] tracking-[0.05em] uppercase px-4 py-2 skill-tag" style={{ border: "1px solid #d6d6d2", color: "#222" }}>
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
