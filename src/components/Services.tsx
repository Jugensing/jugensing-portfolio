import Reveal from "./ui/Reveal";
import Eyebrow from "./ui/Eyebrow";
import { SERVICES } from "../data/content";

export default function Services() {
  return (
    <section id="services" className="py-28 md:py-36" style={{ background: "#F5F5F3" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <Eyebrow>03 — Services</Eyebrow>
          <h2 className="display font-bold leading-[0.95] tracking-[-0.02em] mb-16 md:mb-20" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", color: "#000" }}>
            WHAT I DO
          </h2>
        </Reveal>

        <div>
          {SERVICES.map((s, i) => (
            <Reveal key={s.num} delay={i * 70}>
              <div className="service-card grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-10 md:py-12" style={{ borderTop: "1px solid #d9d9d6" }}>
                <div className="md:col-span-2">
                  <span className="mono font-medium" style={{ fontSize: "clamp(2.2rem,4vw,3.2rem)", color: "#c9c4bb" }}>
                    {s.num}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="display text-2xl md:text-3xl font-bold tracking-[-0.01em]" style={{ color: "#000" }}>
                    {s.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed max-w-sm" style={{ color: "#5a5a5a" }}>
                    {s.desc}
                  </p>
                </div>
                <div className="md:col-span-6">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                    {s.items.map((it) => (
                      <li key={it} className="text-[14px] flex items-start gap-2" style={{ color: "#333" }}>
                        <span style={{ color: "#C7B299" }}>—</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
          <div style={{ borderTop: "1px solid #d9d9d6" }} />
        </div>
      </div>
    </section>
  );
}
