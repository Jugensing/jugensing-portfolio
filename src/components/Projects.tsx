import Reveal from "./ui/Reveal";
import Eyebrow from "./ui/Eyebrow";
import { PROJECTS } from "../data/content";

export default function Projects() {
  return (
    <section id="work" className="py-28 md:py-36" style={{ background: "#F5F5F3" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <Eyebrow>06 — Selected Work</Eyebrow>
          <h2 className="display font-bold leading-[0.95] tracking-[-0.02em] mb-16 md:mb-20" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", color: "#000" }}>
            SELECTED WORK
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) =>
            p.live ? (
              <Reveal key={p.title} delay={i * 80} className="md:col-span-2">
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="project-card block p-10 md:p-14" style={{ background: "#000", color: "#fff" }}>
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                    <div>
                      <p className="mono text-[11px] tracking-[0.15em] uppercase mb-4" style={{ color: "#C7B299" }}>
                        {p.category}
                      </p>
                      <h3 className="display font-bold tracking-[-0.02em]" style={{ fontSize: "clamp(2rem,4vw,3.4rem)" }}>
                        {p.title}
                      </h3>
                      <p className="mt-5 max-w-lg text-[14px] leading-relaxed" style={{ color: "#b3b3b3" }}>
                        {p.desc}
                      </p>
                    </div>
                    <span className="mono text-[13px] tracking-[0.1em] uppercase flex items-center gap-2 shrink-0 project-link">
                      Visit Project <span aria-hidden>→</span>
                    </span>
                  </div>
                </a>
              </Reveal>
            ) : (
              <Reveal key={i} delay={(i + 1) * 80}>
                <div className="p-10 md:p-14 h-full flex items-center justify-center text-center" style={{ border: "1px dashed #c9c9c5", minHeight: 200 }}>
                  <p className="mono text-[12px] tracking-[0.12em] uppercase" style={{ color: "#a3a39d" }}>
                    More projects
                    <br />
                    coming soon
                  </p>
                </div>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}
