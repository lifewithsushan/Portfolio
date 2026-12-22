type Props = {
  items: { name: string; icon: React.ReactNode; color?: string }[];
  speed?: number;
};

export function Marquee({ items, speed = 30 }: Props) {
  return (
    <div
      className="marquee-wrap relative overflow-hidden w-full"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        className="marquee-track flex gap-6 w-max py-1"
        style={{ "--marquee-duration": `${speed}s` } as React.CSSProperties}
      >
        {items.map((item, i) => (
          <span
            key={`a-${i}`}
            className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-5 py-3 transition-colors hover:border-[var(--primary)]/30"
          >
            <span style={{ color: item.color }} className="inline-flex">
              {item.icon}
            </span>
            <span className="text-sm font-medium text-[var(--muted)] whitespace-nowrap">
              {item.name}
            </span>
          </span>
        ))}
        {items.map((item, i) => (
          <span
            key={`b-${i}`}
            aria-hidden="true"
            className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-5 py-3 transition-colors hover:border-[var(--primary)]/30"
          >
            <span style={{ color: item.color }} className="inline-flex">
              {item.icon}
            </span>
            <span className="text-sm font-medium text-[var(--muted)] whitespace-nowrap">
              {item.name}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
