import Reveal from "./ui/Reveal";
import Eyebrow from "./ui/Eyebrow";
import Button from "./ui/Button";

export default function Contact() {
  return (
    <section id="contact" className="py-28 md:py-40" style={{ background: "#FFFFFF" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <Eyebrow>07 — Contact</Eyebrow>
          <h2 className="display font-bold leading-[0.92] tracking-[-0.02em]" style={{ fontSize: "clamp(2.4rem, 6.5vw, 5.2rem)", color: "#000" }}>
            HAVE AN IDEA?
            <br />
            LET'S BUILD IT.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <p className="mt-8 max-w-md text-[16px] leading-relaxed" style={{ color: "#5a5a5a" }}>
            Whether you need a website, SEO support or a digital solution, let's talk.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-8">
            <Button variant="solid" href="mailto:jugensing11@gmail.com">
              Start a Conversation
            </Button>
            <a href="mailto:jugensing11@gmail.com" className="text-[15px] mono tracking-wide" style={{ color: "#111" }}>
              jugensing11@gmail.com
            </a>
          </div>
        </Reveal>

        <Reveal delay={260}>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-8 mt-20 pt-10 max-w-md" style={{ borderTop: "1px solid #E5E5E5" }}>
            <div>
              <p className="mono text-[10px] tracking-[0.18em] uppercase mb-3" style={{ color: "#737373" }}>
                Email
              </p>
              <p className="text-[14px]" style={{ color: "#111" }}>
                jugensing11@gmail.com
              </p>
            </div>
            <div>
              <p className="mono text-[10px] tracking-[0.18em] uppercase mb-3" style={{ color: "#737373" }}>
                Location
              </p>
              <p className="text-[14px]" style={{ color: "#111" }}>
                Assam, India
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
