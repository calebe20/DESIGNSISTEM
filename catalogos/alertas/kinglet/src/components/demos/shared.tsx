import type { CSSProperties, ReactNode } from "react";
import type { DesignMeta, Severity, VariationValues } from "../../types";
import { IconRefresh } from "../Icons";

export interface DemoProps {
  meta: DesignMeta;
  severity: Severity;
  onSeverityChange?: (s: Severity) => void;
  large?: boolean;
  variation?: VariationValues | null;
  reducedMotion?: boolean;
}

export function boxStyle(v?: VariationValues | null, defaults?: { pad: string; radius: string }): CSSProperties {
  return {
    padding: v?.pad ?? defaults?.pad,
    borderRadius: v?.radius ?? defaults?.radius,
  };
}

export function ExtraTag({ v, solid = false }: { v?: VariationValues | null; solid?: boolean }) {
  if (!v?.extraTag) return null;
  return (
    <span
      className="font-mo inline-flex items-center rounded px-1.5 py-0.5 text-[9.5px] font-bold tracking-wide uppercase"
      style={{
        background: solid ? "rgba(21,19,16,0.92)" : "var(--s-solid)",
        color: solid ? "#ffffff" : "var(--s-on-solid)",
      }}
    >
      {v.extraTag}
    </span>
  );
}

export function RestoreSlot({
  onRestore,
  hint = "Amostra dispensada",
}: {
  onRestore: () => void;
  hint?: string;
}) {
  return (
    <div
      className="flex w-full max-w-[320px] flex-col items-center justify-center rounded-lg border border-dashed px-4 py-5 text-center"
      style={{ borderColor: "var(--line-strong)", background: "var(--card-subtle)" }}
      role="status"
    >
      <p className="font-mo text-[10px] tracking-widest uppercase" style={{ color: "var(--muted)" }}>
        {hint}
      </p>
      <button
        type="button"
        onClick={onRestore}
        className="mt-2 inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition hover:bg-[var(--line)]"
        style={{ borderColor: "var(--line-strong)", color: "var(--ink)", background: "var(--card)" }}
      >
        <IconRefresh size={13} />
        Trazer de volta
      </button>
    </div>
  );
}

export function StageShell({ children, max = 360 }: { children: ReactNode; max?: number }) {
  return (
    <div className="w-full flex flex-col items-center justify-center" style={{ maxWidth: max }}>
      {children}
    </div>
  );
}
