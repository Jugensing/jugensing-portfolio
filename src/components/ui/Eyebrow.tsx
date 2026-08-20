import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  dark?: boolean;
};

export default function Eyebrow({ children, dark = false }: Props) {
  return (
    <div
      className="mono text-[11px] tracking-[0.22em] uppercase mb-4 inline-flex items-center gap-3"
      style={{ color: dark ? "#B8B8B8" : "#737373" }}
    >
      <span
        style={{
          width: 24,
          height: 1,
          background: dark ? "#B8B8B8" : "#737373",
          display: "inline-block",
        }}
      />
      {children}
    </div>
  );
}
