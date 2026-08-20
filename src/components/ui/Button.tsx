import type { MouseEventHandler, ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "solid" | "invert" | "outline";
  href?: string;
  onClick?: MouseEventHandler;
  className?: string;
};

export default function Button({ children, variant = "solid", href, onClick, className = "" }: Props) {
  const base =
    "group inline-flex items-center gap-2 px-7 py-4 text-sm tracking-wide font-medium transition-all duration-300 ease-out";
  const styles =
    variant === "solid"
      ? { background: "#000", color: "#fff", border: "1px solid #000" }
      : variant === "invert"
      ? { background: "#fff", color: "#000", border: "1px solid #fff" }
      : { background: "transparent", color: "inherit", border: "1px solid #737373" };

  const Comp = href ? "a" : "button";

  return (
    <Comp href={href} onClick={onClick} className={`${base} ${className} hover-btn`} style={styles}>
      {children}
      <span className="btn-arrow" style={{ display: "inline-block", transition: "transform 0.3s ease" }}>
        →
      </span>
    </Comp>
  );
}
