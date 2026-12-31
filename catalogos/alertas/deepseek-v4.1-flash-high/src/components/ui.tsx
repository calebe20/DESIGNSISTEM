import type { ReactNode } from "react";

/* ─────────────────────────────────────────────────────────────────────────
   Tipos e rótulos compartilhados
   ───────────────────────────────────────────────────────────────────────── */
export type Tone = "info" | "ok" | "warn" | "danger";
export const ALL_TONES: Tone[] = ["info", "ok", "warn", "danger"];
export const TONE_NAME: Record<Tone, string> = {
  info: "Info",
  ok: "Sucesso",
  warn: "Atenção",
  danger: "Erro",
};

/* ─────────────────────────────────────────────────────────────────────────
   Ícones (SVG inline, traço atual — nenhum arquivo externo)
   ───────────────────────────────────────────────────────────────────────── */
const P: Record<string, ReactNode> = {
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11.2v5.4" />
      <path d="M12 7.8h.01" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m7.8 12.4 2.9 2.9 5.5-6.2" />
    </>
  ),
  warn: (
    <>
      <path d="M12 4.4 21 19.4H3z" />
      <path d="M12 9.6v4.2" />
      <path d="M12 16.7h.01" />
    </>
  ),
  error: (
    <>
      <path d="M8.4 3.4h7.2l5 5v7.2l-5 5H8.4l-5-5V8.4z" />
      <path d="m9.4 9.4 5.2 5.2M14.6 9.4l-5.2 5.2" />
    </>
  ),
  close: <path d="M6.6 6.6l10.8 10.8M17.4 6.6 6.6 17.4" />,
  chevron: <path d="m6.6 9.6 5.4 5.4 5.4-5.4" />,
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2.2" />
      <path d="M15 6.6A2.6 2.6 0 0 0 12.4 4H6.6A2.6 2.6 0 0 0 4 6.6v5.8A2.6 2.6 0 0 0 6.6 15" />
    </>
  ),
  undo: (
    <>
      <path d="M5 9.6h8.6a5.4 5.4 0 0 1 0 10.8H8.9" />
      <path d="m8.6 5.4-3.8 4.2 3.8 4.2" />
    </>
  ),
  bell: (
    <>
      <path d="M6.6 10.4a5.4 5.4 0 0 1 10.8 0c0 4 1.5 5.4 1.5 5.4H5.1s1.5-1.4 1.5-5.4z" />
      <path d="M10 18.8a2.2 2.2 0 0 0 4 0" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.4V12l3.1 2" />
    </>
  ),
  bolt: <path d="M13.4 2.8 5.2 13.6h5.3l-.9 7.6 8.2-11h-5.4z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.8V5M12 19v2.2M2.8 12H5M19 12h2.2M5.5 5.5l1.6 1.6M16.9 16.9l1.6 1.6M18.5 5.5l-1.6 1.6M7.1 16.9l-1.6 1.6" />
    </>
  ),
  moon: <path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.6 8.6 0 1 0 10.4 10.4z" />,
  play: <path d="M8.4 5.6v12.8L19.2 12z" />,
  pause: <path d="M9 5.4v13.2M15 5.4v13.2" />,
  mail: (
    <>
      <rect x="3" y="5.6" width="18" height="12.8" rx="2.6" />
      <path d="m4.4 8.2 7.6 5.2 7.6-5.2" />
    </>
  ),
  shield: <path d="M12 3.2 19.6 6v6.2c0 4.2-3 7.4-7.6 8.8-4.6-1.4-7.6-4.6-7.6-8.8V6z" />,
  spark: <path d="M12 3.2l1.9 5.3 5.3 1.9-5.3 1.9L12 17.6l-1.9-5.3L4.8 10.4l5.3-1.9z" />,
  refresh: (
    <>
      <path d="M19.4 12a7.4 7.4 0 1 1-2.3-5.3" />
      <path d="M19.6 4.4v4.4h-4.4" />
    </>
  ),
  send: <path d="M20.4 3.6 3.6 10.8l6.4 2.6 2.6 6.4z" />,
};

export type IconName = keyof typeof P;

export function Icon({
  name,
  size = 16,
  stroke = 1.8,
  className,
}: {
  name: IconName;
  size?: number;
  stroke?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {P[name]}
    </svg>
  );
}

/** Cada severidade tem uma SILHUETA diferente: círculo, triângulo e octógono. */
export function SeverityIcon({ tone, size = 16 }: { tone: Tone; size?: number }) {
  const base = {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: "false" as const,
  };

  if (tone === "ok") {
    return (
      <svg {...base}>
        <circle cx="12" cy="12" r="9" />
        <path d="m7.6 12.4 3 3 5.8-6.4" />
      </svg>
    );
  }
  if (tone === "warn") {
    return (
      <svg {...base}>
        <path d="M12 3.6 21.3 20H2.7z" />
        <path d="M12 9.2v4.6" />
        <path d="M12 16.5h.01" />
      </svg>
    );
  }
  if (tone === "danger") {
    return (
      <svg {...base}>
        <path d="M8.2 2.8h7.6l5.4 5.4v7.6l-5.4 5.4H8.2L2.8 15.8V8.2z" />
        <path d="m9 9 6 6M15 9l-6 6" />
      </svg>
    );
  }
  return (
    <svg {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11.2v5.4" />
      <path d="M12 7.8h.01" />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   Harness de estado — controle da demonstração, fora da anatomia do design
   ───────────────────────────────────────────────────────────────────────── */
export function ToneTabs({
  value,
  onChange,
  tones = ALL_TONES,
  label = "Estado",
  names,
  namesByTone,
}: {
  value: Tone;
  onChange: (t: Tone) => void;
  tones?: Tone[];
  label?: string;
  names?: [string, string, string, string] | Partial<Record<Tone, string>>;
  namesByTone?: Partial<Record<Tone, string>>;
}) {
  const resolve = (t: Tone) => {
    if (namesByTone && namesByTone[t]) return namesByTone[t] as string;
    if (names) {
      const idx = ALL_TONES.indexOf(t);
      if (Array.isArray(names)) return names[idx] ?? TONE_NAME[t];
      const v = (names as Partial<Record<Tone, string>>)[t];
      if (v) return v;
    }
    return TONE_NAME[t];
  };
  return (
    <div className="harness">
      <span className="harness-label">{label}</span>
      <div className="harness-opts" role="group" aria-label={`${label} da demonstração`}>
        {tones.map((t) => (
          <button
            key={t}
            type="button"
            className="hbtn"
            aria-pressed={value === t}
            onClick={() => onChange(t)}
          >
            {resolve(t)}
          </button>
        ))}
      </div>
    </div>
  );
}

/* texto auxiliar para leitores de tela em mudanças de estado */
export function Live({
  children,
  assertive = false,
}: {
  children: ReactNode;
  assertive?: boolean;
}) {
  return (
    <span className="sr-only" role="status" aria-live={assertive ? "assertive" : "polite"}>
      {children}
    </span>
  );
}
