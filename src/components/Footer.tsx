export default function Footer() {
  const toTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#000", color: "#8a8a8a" }} className="py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <p className="display font-bold text-sm tracking-[0.02em]" style={{ color: "#fff" }}>
            JUGENSING TOKBI
          </p>
          <p className="mono text-[11px] tracking-[0.08em] uppercase mt-2">Web Developer · SEO Specialist · Educator</p>
        </div>
        <div className="flex items-center gap-8">
          <p className="mono text-[11px] tracking-[0.05em]">© 2026 Jugensing Tokbi</p>
          <a href="#top" onClick={toTop} className="mono text-[11px] tracking-[0.08em] uppercase" style={{ color: "#fff" }}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
