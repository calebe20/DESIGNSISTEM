export function Odometer({ value }: { value: number }) {
  const str = String(Math.max(0, value)).padStart(2, "0");
  return (
    <span className="font-mo inline-flex items-center gap-1.5" aria-label={`${value} designs`}>
      <span className="odo-window" aria-hidden="true">
        {str.split("").map((ch, idx) => {
          const d = Number(ch);
          return (
            <span key={idx} className="inline-block" style={{ width: "0.72em" }}>
              <span className="odo-col" style={{ transform: `translateY(-${d * 1.2}em)` }}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
      <span className="text-[11px] font-medium tracking-tight" style={{ color: "var(--muted)" }}>
        {value === 1 ? "design" : "designs"}
      </span>
    </span>
  );
}
