import Reveal from "./ui/Reveal";
import { BRAND_SRC } from "../data/content";

export default function BrandStatement() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden" style={{ background: "#000" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <Reveal>
          <h2 className="display font-bold leading-[0.92] tracking-[-0.03em] text-center" style={{ fontSize: "clamp(2.6rem, 9vw, 7.5rem)", color: "#fff" }}>
            MEETS IDEAS
            <br />
            TO CREATE
            <br />
            <span style={{ color: "#C7B299" }}>IMPACT.</span>
          </h2>
        </Reveal>
      </div>
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `url(${BRAND_SRC})`,
          backgroundSize: "cover",
          backgroundPosition: "center 20%",
          filter: "grayscale(1)",
        }}
      />
    </section>
  );
}
