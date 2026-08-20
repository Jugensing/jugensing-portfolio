import Reveal from "./ui/Reveal";
import Eyebrow from "./ui/Eyebrow";
import { EXPERIENCE } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="py-28 md:py-36" style={{ background: "#000000" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <Eyebrow dark>04 — Career</Eyebrow>
          <h2 className="display font-bold leading-[0.95] tracking-[-0.02em] mb-16 md:mb-20" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", color: "#fff" }}>
            EXPERIENCE
          </h2>
        </Reveal>

        <div className="relative">
          <div className="hidden md:block absolute" style={{ left: 148, top: 0, bottom: 0, width: 1, background: "rgba(255,255,255,0.15)" }} />
          {EXPERIENCE.map((e, i) => (
            <Reveal key={e.role} delay={i * 90}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-9" style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}>
                <div className="md:col-span-3 flex items-center gap-4">
                  <span className="hidden md:block relative z-10" style={{ width: 9, height: 9, borderRadius: "50%", background: "#C7B299", marginLeft: 143 }} />
                  <p className="mono text-[12px] tracking-[0.1em] uppercase" style={{ color: "#9a9a9a" }}>
                    {e.period}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="display text-xl md:text-2xl font-bold" style={{ color: "#fff" }}>
                    {e.role}
                  </h3>
                  <p className="mono text-[12px] tracking-[0.05em] uppercase mt-2" style={{ color: "#C7B299" }}>
                    {e.org}
                  </p>
                  <p className="mt-3 text-[14px] max-w-lg leading-relaxed" style={{ color: "#b3b3b3" }}>
                    {e.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }} />
        </div>
      </div>
    </section>
  );
}
