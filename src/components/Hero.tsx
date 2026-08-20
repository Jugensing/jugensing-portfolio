import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import { PORTRAIT_SRC } from "../data/content";

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 md:pt-40 pb-0 overflow-hidden" style={{ background: "#F5F5F3" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7 relative z-10">
            <Reveal>
              <p className="mono text-[11px] tracking-[0.22em] uppercase mb-6" style={{ color: "#737373" }}>
                WEB DEVELOPER / SEO SPECIALIST
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="display font-bold leading-[0.88] tracking-[-0.03em]" style={{ fontSize: "clamp(3.2rem, 10vw, 8rem)", color: "#000" }}>
                JUGENSING
                <br />
                TOKBI
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-8 text-lg md:text-xl font-medium" style={{ color: "#111" }}>
                Web Developer · SEO Specialist · Educator
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed" style={{ color: "#5a5a5a" }}>
                I build modern websites, improve digital visibility, and turn ideas into useful digital experiences.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button
                  variant="solid"
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  View My Work
                </Button>
                <Button
                  variant="outline"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Let's Work Together
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5 relative">
            <Reveal delay={120}>
              <div className="relative hero-img-wrap">
                <img
                  src={PORTRAIT_SRC}
                  alt="Portrait of Jugensing Tokbi, web developer and SEO specialist"
                  className="w-full h-auto object-cover hero-img"
                  style={{ display: "block", aspectRatio: "4/5" }}
                />
                <div
                  className="hidden md:flex absolute mono text-[10px] tracking-[0.2em] uppercase items-center"
                  style={{
                    right: -18,
                    top: "50%",
                    transform: "translateY(-50%) rotate(90deg)",
                    color: "#737373",
                    whiteSpace: "nowrap",
                    transformOrigin: "center",
                  }}
                >
                  BASED IN ASSAM, INDIA
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={320}>
          <div className="mono text-[11px] tracking-[0.15em] uppercase mt-14 pb-8 flex items-center gap-3" style={{ color: "#9a9a9a" }}>
            <span>01</span>
            <span style={{ width: 24, height: 1, background: "#c9c9c9", display: "inline-block" }} />
            DIGITAL / WEB / SEO
          </div>
        </Reveal>
      </div>
    </section>
  );
}
