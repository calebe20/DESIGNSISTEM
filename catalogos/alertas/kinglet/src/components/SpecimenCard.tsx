import { useState } from "react";
import type { DesignMeta, Severity } from "../types";
import { SEVERITIES } from "../data/designs";
import { IconArrowUpRight, SevIcon } from "./Icons";
import { AlertDemo } from "./demos";

interface Props {
  meta: DesignMeta;
  visibleIndex: number;
  reducedMotion: boolean;
  onOpen: (id: string, trigger: HTMLElement | null) => void;
  slotRef: (id: string, el: HTMLDivElement | null) => void;
}

export function SpecimenCard({ meta, visibleIndex, reducedMotion, onOpen, slotRef }: Props) {
  const [sev, setSev] = useState<Severity>(meta.defaultSeverity);

  return (
    <div className={`wall-item off-${visibleIndex % 3}`} ref={(el) => slotRef(meta.id, el)}>
      <article
        className="poster-card"
        aria-label={`Design ${meta.num}: ${meta.name}`}
      >
        {/* Cabeçalho editorial do cartaz */}
        <div className="border-b px-3.5 pt-2.5 pb-2" style={{ borderColor: "var(--line)" }}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-baseline gap-2">
              <span className="font-mo text-[11px] font-bold" style={{ color: "var(--terra-ink)" }}>
                {meta.num}
              </span>
              <h3 className="font-ed truncate text-[18px] font-bold leading-tight tracking-[-0.01em]" style={{ color: "var(--ink)" }}>
                {meta.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={(e) => onOpen(meta.id, e.currentTarget)}
              className="inline-flex shrink-0 items-center gap-0.5 rounded-md px-2 py-1 text-[11px] font-semibold transition hover:bg-[var(--terra-soft)]"
              style={{ color: "var(--terra-ink)" }}
              aria-label={`Abrir ficha técnica de ${meta.name}`}
            >
              Ficha
              <IconArrowUpRight size={12} />
            </button>
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-2">
            <span
              className="inline-flex min-w-0 items-center truncate rounded-full border px-2 py-0.5 text-[10px] font-medium"
              style={{
                borderColor: "var(--line)",
                background: "var(--card-subtle)",
                color: "var(--ink-soft)",
              }}
            >
              {meta.refTag}
            </span>

            <div className="flex shrink-0 items-center gap-0.5" role="group" aria-label={`Alternar estado de ${meta.name}`}>
              {SEVERITIES.map((s) => {
                const active = sev === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    data-sev={s.id}
                    onClick={() => setSev(s.id)}
                    aria-pressed={active}
                    aria-label={`${s.label} em ${meta.name}`}
                    title={`Estado: ${s.label}`}
                    className="flex h-7 w-7 items-center justify-center rounded-full transition-all"
                    style={{
                      background: active ? "var(--s-solid)" : "transparent",
                      color: active ? "var(--s-on-solid)" : "var(--s-accent)",
                    }}
                  >
                    <SevIcon sev={s.id} size={13} strokeWidth={2.2} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Palco da demonstração real */}
        <div className="poster-stage">
          <AlertDemo
            meta={meta}
            severity={sev}
            onSeverityChange={setSev}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Frase de uso ideal */}
        <div className="mt-auto border-t px-3.5 pt-2 pb-2.5" style={{ borderColor: "var(--line)", background: "var(--card-subtle)" }}>
          <p className="line-clamp-2 text-[11px] leading-[1.38]" style={{ color: "var(--ink-soft)" }} title={meta.shine}>
            {meta.shine}
          </p>
        </div>
      </article>
    </div>
  );
}
