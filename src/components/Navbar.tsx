import { useEffect, useState } from "react";
import { NAV_LINKS } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(245,245,243,0.78)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.08)" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <a href="#top" onClick={handleNav("#top")} className="display text-[15px] tracking-[0.02em] font-bold" style={{ color: "#000" }}>
          JUGENSING TOKBI
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={handleNav(l.href)}
              className="mono text-[12px] tracking-[0.1em] uppercase nav-link"
              style={{ color: "#111" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleNav("#contact")}
            className="mono text-[12px] tracking-[0.1em] uppercase font-medium flex items-center gap-1"
            style={{ color: "#000" }}
          >
            Let's Talk <span aria-hidden>→</span>
          </a>
        </nav>

        <button
          className="md:hidden flex flex-col justify-center items-end gap-[5px] w-8 h-8"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            style={{
              width: 24,
              height: 2,
              background: "#000",
              transition: "transform .3s ease, width .3s ease",
              transform: open ? "translateY(6px) rotate(45deg)" : "none",
            }}
          />
          <span style={{ width: 24, height: 2, background: "#000", opacity: open ? 0 : 1, transition: "opacity .2s ease" }} />
          <span
            style={{
              width: 24,
              height: 2,
              background: "#000",
              transition: "transform .3s ease, width .3s ease",
              transform: open ? "translateY(-6px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </div>

      <div
        className="md:hidden overflow-hidden"
        style={{
          maxHeight: open ? 360 : 0,
          transition: "max-height .4s cubic-bezier(.19,1,.22,1)",
          background: "#F5F5F3",
          borderBottom: open ? "1px solid rgba(0,0,0,0.08)" : "none",
        }}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={handleNav(l.href)} className="mono text-[13px] tracking-[0.1em] uppercase" style={{ color: "#111" }}>
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={handleNav("#contact")} className="mono text-[13px] tracking-[0.1em] uppercase font-medium" style={{ color: "#000" }}>
            Let's Talk →
          </a>
        </div>
      </div>
    </header>
  );
}
