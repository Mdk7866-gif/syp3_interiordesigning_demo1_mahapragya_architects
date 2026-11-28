type LogoProps = {
  tone?: "dark" | "light";
  compact?: boolean;
};

export function Logo({ tone = "dark", compact = false }: LogoProps) {
  const ink = tone === "light" ? "#f4f0ea" : "#1c1916";
  const accent = tone === "light" ? "#d7b89a" : "#6e4b34";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        viewBox="0 0 48 48"
        className={compact ? "h-9 w-9 shrink-0" : "h-11 w-11 shrink-0"}
        aria-hidden="true"
      >
        <rect x="1.25" y="1.25" width="45.5" height="45.5" fill="none" stroke={ink} strokeWidth="1.5" />
        <path
          d="M13 33.5V15.5L24 26.5L35 15.5V33.5"
          fill="none"
          stroke={ink}
          strokeWidth="1.75"
          strokeLinejoin="miter"
        />
        <path d="M16 37.5h16" stroke={accent} strokeWidth="1.75" />
      </svg>
      <span className="leading-none">
        <span
          className={`block font-serif tracking-tight ${compact ? "text-2xl" : "text-[1.65rem]"}`}
          style={{ color: ink }}
        >
          Mahapragya
        </span>
        <span
          className="mt-1 block text-[0.68rem] tracking-[0.22em] uppercase"
          style={{ color: tone === "light" ? "#cbbfb2" : "#6f675f" }}
        >
          Architects
        </span>
      </span>
    </span>
  );
}
