import Reveal from "./ui/Reveal";
import Eyebrow from "./ui/Eyebrow";

export default function About() {
  return (
    <section id="about" className="py-28 md:py-36" style={{ background: "#FFFFFF" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-4">
            <Reveal>
              <Eyebrow>02 — About</Eyebrow>
              <h2 className="display font-bold leading-[0.95] tracking-[-0.02em]" style={{ fontSize: "clamp(2.2rem, 4.2vw, 3.4rem)", color: "#000" }}>
                I BUILD WITH
                <br />
                PURPOSE.
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <Reveal delay={100}>
              <div className="space-y-5 text-[16px] md:text-[17px] leading-relaxed max-w-2xl" style={{ color: "#2b2b2b" }}>
                <p>
                  Hi, I'm Jugensing Tokbi — a web developer and SEO specialist with a background in Computer Technology and Information Security.
                </p>
                <p>
                  I enjoy building websites, solving digital problems, improving online visibility and turning ideas into practical digital products.
                </p>
                <p>Alongside technology, I also work as an educator, where I teach students computer and technology-related subjects.</p>
                <p>My approach is simple: build useful things, keep them fast, make them easy to use, and create measurable impact.</p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-10" style={{ borderTop: "1px solid #E5E5E5" }}>
                <div>
                  <p className="mono text-[10px] tracking-[0.18em] uppercase mb-3" style={{ color: "#737373" }}>
                    Education
                  </p>
                  <p className="text-[14px] leading-relaxed" style={{ color: "#111" }}>
                    BCA — Computer Technology and Information Security
                    <br />
                    Assam Downtown University
                  </p>
                </div>
                <div>
                  <p className="mono text-[10px] tracking-[0.18em] uppercase mb-3" style={{ color: "#737373" }}>
                    Based in
                  </p>
                  <p className="text-[14px] leading-relaxed" style={{ color: "#111" }}>
                    Bibia Kro, Rongmongve,
                    <br />
                    Karbi Anglong, Assam
                  </p>
                </div>
                <div>
                  <p className="mono text-[10px] tracking-[0.18em] uppercase mb-3" style={{ color: "#737373" }}>
                    Focus
                  </p>
                  <p className="text-[14px] leading-relaxed" style={{ color: "#111" }}>
                    Web Development / SEO / Digital Products / Education
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
