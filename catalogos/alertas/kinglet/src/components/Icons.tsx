import type { Severity } from "../types";

interface IconProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
}

function Svg({
  size = 18,
  className,
  children,
  viewBox = "0 0 24 24",
  fill = "none",
}: IconProps & { children: React.ReactNode; viewBox?: string; fill?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill={fill}
      className={className}
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0 }}
    >
      {children}
    </svg>
  );
}

export function SevIcon({
  sev,
  size = 20,
  className,
  strokeWidth = 2,
}: {
  sev: Severity;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  const sw = strokeWidth;
  if (sev === "info") {
    return (
      <Svg size={size} className={className}>
        <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth={sw} />
        <path d="M12 11v5.2" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" />
        <circle cx="12" cy="7.6" r="1.2" fill="currentColor" />
      </Svg>
    );
  }
  if (sev === "success") {
    return (
      <Svg size={size} className={className}>
        <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth={sw} />
        <path
          d="M8 12.3l2.7 2.7L16.3 9.4"
          stroke="currentColor"
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }
  if (sev === "warning") {
    return (
      <Svg size={size} className={className}>
        <path
          d="M12 3.2L21.4 20H2.6L12 3.2z"
          stroke="currentColor"
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <path d="M12 9.4v4.8" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" />
        <circle cx="12" cy="17.1" r="1.05" fill="currentColor" />
      </Svg>
    );
  }
  return (
    <Svg size={size} className={className}>
      <path
        d="M8.2 2.8h7.6l5.4 5.4v7.6l-5.4 5.4H8.2l-5.4-5.4V8.2l5.4-5.4z"
        stroke="currentColor"
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path
        d="M9 9l6 6M15 9l-6 6"
        stroke="currentColor"
        strokeWidth={sw}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Silhuetas preenchidas totalmente diferentes: círculo, escudo, triângulo, octógono. */
export function AaaShape({ sev, size = 34 }: { sev: Severity; size?: number }) {
  const cut = "var(--aaa-bg)";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false" style={{ flexShrink: 0 }}>
      {sev === "info" && (
        <>
          <circle cx="20" cy="20" r="19" fill="currentColor" />
          <rect x="17.8" y="17" width="4.4" height="12" rx="2.2" style={{ fill: cut }} />
          <circle cx="20" cy="11.2" r="2.8" style={{ fill: cut }} />
        </>
      )}
      {sev === "success" && (
        <>
          <path d="M20 1.8L37 8.5v10.8c0 9.5-6.6 15.6-17 19.2C9.6 34.9 3 28.8 3 19.3V8.5L20 1.8z" fill="currentColor" />
          <path
            d="M12.5 20.5l5.2 5.2 10-10.6"
            fill="none"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: cut }}
          />
        </>
      )}
      {sev === "warning" && (
        <>
          <path d="M20 1.8L39.4 37H0.6L20 1.8z" fill="currentColor" strokeLinejoin="round" />
          <rect x="17.8" y="14" width="4.4" height="12" rx="2.2" style={{ fill: cut }} />
          <circle cx="20" cy="30.6" r="2.6" style={{ fill: cut }} />
        </>
      )}
      {sev === "error" && (
        <>
          <path d="M13 1.5h14L38.5 13v14L27 38.5H13L1.5 27V13L13 1.5z" fill="currentColor" />
          <path
            d="M14 14l12 12M26 14L14 26"
            fill="none"
            strokeWidth="4.4"
            strokeLinecap="round"
            style={{ stroke: cut }}
          />
        </>
      )}
    </svg>
  );
}

export function IconClose({ size = 16, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

export function IconSearch({ size = 16, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2" />
      <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

export function IconSun({ size = 16, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M4.8 4.8l1.7 1.7M17.5 17.5l1.7 1.7M19.2 4.8l-1.7 1.7M6.5 17.5l-1.7 1.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconMoon({ size = 16, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path
        d="M20.2 14.2A8.4 8.4 0 019.8 3.8a8.4 8.4 0 1010.4 10.4z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconArrowRight({ size = 15, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function IconArrowUpRight({ size = 14, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M6 18L18 6M8 6h10v10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function IconChevron({ size = 16, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function IconCopy({ size = 15, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 15H4.5A1.5 1.5 0 013 13.5v-9A1.5 1.5 0 014.5 3h9A1.5 1.5 0 0115 4.5V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

export function IconDownload({ size = 16, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M12 3v12M7 10l5 5 5-5M4 20h16" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function IconSparkles({ size = 16, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M19 3v4M17 5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}

export function IconRefresh({ size = 15, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M20 11a8 8 0 10-2.3 5.7M20 4.5V11h-6.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function IconPause({ size = 14, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <rect x="6.5" y="5" width="3.4" height="14" rx="1" fill="currentColor" />
      <rect x="14.1" y="5" width="3.4" height="14" rx="1" fill="currentColor" />
    </Svg>
  );
}

export function IconPlay({ size = 14, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M7 4.8l12 7.2-12 7.2V4.8z" fill="currentColor" />
    </Svg>
  );
}

export function IconPlus({ size = 15, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

export function IconCheck({ size = 15, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M4.5 12.5l5 5L19.5 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
