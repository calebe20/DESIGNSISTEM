import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { DesignMeta, Severity, VariationPreset, VariationValues } from "../types";
import { SEVERITIES } from "../data/designs";
import { SNIPPETS } from "../data/snippets";
import { copyText, downloadBlob } from "../utils/clipboard";
import { buildSingleDesignHtml } from "../utils/standalone";
import {
  IconArrowRight,
  IconCheck,
  IconClose,
  IconCopy,
  IconDownload,
  IconSparkles,
  SevIcon,
} from "./Icons";
import { AlertDemo } from "./demos";

export interface ModalProps {
  meta: DesignMeta;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  reducedMotion: boolean;
  returnFocusEl: HTMLElement | null;
}

type TabId = "html" | "css" | "js";

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

function generatePresets(): VariationPreset[] {
  const p1: VariationValues = {
    pad: pick(["8px 11px", "9px 13px", "8px 12px"]),
    radius: pick(["0px", "3px", "6px"]),
    titleSize: "12px",
    extraTag: pick(["Compacto", "Cabine", "32px"]),
  };
  const p2: VariationValues = {
    pad: pick(["20px 22px", "22px 24px", "18px 24px"]),
    radius: pick(["16px", "20px", "24px"]),
    titleSize: pick(["17px", "18px"]),
    extraTag: pick(["Edição", "Seleção", "Oficial"]),
  };
  const p3: VariationValues = {
    pad: pick(["12px 16px", "14px 16px"]),
    radius: "0px",
    titleSize: pick(["15px", "16px"]),
    extraTag: pick(["Sinal", "Direto", "Placa"]),
  };
  const p4: VariationValues = {
    pad: pick(["14px 20px", "16px 22px"]),
    radius: pick(["20px", "24px", "28px"]),
    titleSize: pick(["15px", "16px", "18px"]),
    extraTag: pick(["Fluxo", "Equipe", "Prioritário"]),
  };
  const summarize = (v: VariationValues) => `Pad ${v.pad} · raio ${v.radius} · título ${v.titleSize}`;

  return [
    { id: 1, name: "Densidade de Cabine", note: summarize(p1), values: p1 },
    { id: 2, name: "Respiro de Galeria", note: summarize(p2), values: p2 },
    { id: 3, name: "Placa Monolítica", note: summarize(p3), values: p3 },
    { id: 4, name: "Cápsula Arredondada", note: summarize(p4), values: p4 },
  ];
}

export function FichaModal({ meta, onClose, onPrev, onNext, reducedMotion, returnFocusEl }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const [sev, setSev] = useState<Severity>(meta.defaultSeverity);
  const [presets, setPresets] = useState<VariationPreset[]>([]);
  const [activePresetId, setActivePresetId] = useState<number | null>(null);
  const [tab, setTab] = useState<TabId>("html");
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  // Ao trocar de design, mostra sua forma original mas mantém os 4 presets visíveis para comparação
  useEffect(() => {
    setSev(meta.defaultSeverity);
    setActivePresetId(null);
    setCopied(false);
  }, [meta.id, meta.defaultSeverity]);

  // Callbacks sempre frescos sem re-registrar listeners nem mexer no foco
  const cbRef = useRef({ onClose, onPrev, onNext });
  cbRef.current = { onClose, onPrev, onNext };
  const sevResetRef = useRef(setSev);
  sevResetRef.current = setSev;

  // Montagem uma única vez por sessão de ficha: foco, scroll lock e devolução de foco
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      if (returnFocusEl && document.contains(returnFocusEl)) {
        requestAnimationFrame(() => returnFocusEl.focus());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        cbRef.current.onClose();
        return;
      }
      const target = e.target as HTMLElement | null;
      const inField =
        target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);

      if (!inField && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          cbRef.current.onNext();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          cbRef.current.onPrev();
        } else if (["1", "2", "3", "4"].includes(e.key)) {
          const map: Record<string, Severity> = { "1": "info", "2": "success", "3": "warning", "4": "error" };
          sevResetRef.current(map[e.key]);
        }
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.getClientRects().length > 0);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleCreateVariations = () => {
    const next = generatePresets();
    setPresets(next);
    setActivePresetId(next[0].id);
  };

  const activePreset = presets.find((p) => p.id === activePresetId) ?? null;
  const codeSet = SNIPPETS[meta.id];
  const currentCode = codeSet[tab];

  const handleCopy = async () => {
    const ok = await copyText(currentCode);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownloadDesign = () => {
    downloadBlob(buildSingleDesignHtml(meta), `${meta.num}-${meta.id}-offline.html`, "text/html;charset=utf-8");
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  const modalNode = (
    <div
      data-portal-transient
      className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-5 lg:p-8"
      style={{ background: "var(--scrim)", backdropFilter: "blur(4px)" }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`ficha-title-${meta.id}`}
        className="relative flex h-[100dvh] w-full max-w-[1180px] flex-col overflow-hidden border sm:h-auto sm:max-h-[93dvh] sm:rounded-2xl"
        style={{
          background: "var(--paper)",
          borderColor: "var(--line-strong)",
          boxShadow: "0 40px 100px -30px rgba(0,0,0,0.65)",
        }}
      >
        {/* Barra superior */}
        <div
          className="flex shrink-0 items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
          style={{ borderColor: "var(--line)", background: "var(--paper)" }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="font-mo shrink-0 rounded px-2 py-1 text-[11px] font-bold whitespace-nowrap"
              style={{ background: "var(--terra)", color: "var(--on-terra)" }}
            >
              {meta.num} / 14
            </span>
            <span className="truncate text-xs font-medium" style={{ color: "var(--ink-soft)" }}>
              {meta.categoryLabel} · {meta.refFull}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition hover:bg-[var(--line)]"
              style={{ borderColor: "var(--line)", color: "var(--ink)" }}
              title="Design anterior (←)"
              aria-label="Design anterior"
            >
              ← <span className="hidden md:inline">Anterior</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition hover:bg-[var(--line)]"
              style={{ borderColor: "var(--line)", color: "var(--ink)" }}
              title="Próximo design (→)"
              aria-label="Próximo design"
            >
              <span className="hidden md:inline">Próximo</span> →
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition hover:opacity-90"
              style={{ background: "var(--ink)", color: "var(--card)" }}
              aria-label="Fechar ficha (Esc)"
            >
              <IconClose size={14} />
              <span className="hidden sm:inline">Esc</span>
            </button>
          </div>
        </div>

        {/* Corpo rolável */}
        <div className="thin-scroll flex-1 overflow-y-auto">
          <div className="px-4 pt-6 pb-8 sm:px-8 lg:px-10">
            <div className="mb-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mo text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--terra-ink)" }}>
                  Ficha técnica de projeto
                </span>
                <span className="text-xs" style={{ color: "var(--muted)" }}>
                  · Teclas 1–4 trocam estado · ← → navegam
                </span>
              </div>
              <h2
                id={`ficha-title-${meta.id}`}
                tabIndex={-1}
                className="font-ed mt-1 text-4xl font-normal tracking-[-0.03em] outline-none sm:text-5xl"
                style={{ color: "var(--ink)" }}
              >
                {meta.name}
              </h2>
              <p className="font-ed mt-2 max-w-3xl text-lg italic leading-snug sm:text-xl" style={{ color: "var(--ink-soft)" }}>
                {meta.shine}
              </p>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
              {/* Esquerda */}
              <div className="min-w-0">
                <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                  <span className="font-mo text-[10.5px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                    Prévia quadrada · 1:1 · interativa
                  </span>
                  {activePreset && (
                    <button
                      type="button"
                      onClick={() => setActivePresetId(null)}
                      className="font-semibold underline underline-offset-2"
                      style={{ color: "var(--terra-ink)" }}
                    >
                      Voltar ao original ×
                    </button>
                  )}
                </div>

                <div
                  data-sev={sev}
                  className="preview-mat relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border p-3 sm:p-6"
                  style={{
                    borderColor: activePreset ? "var(--terra)" : "var(--line-strong)",
                    borderWidth: activePreset ? "2px" : "1px",
                  }}
                >
                  <div className="flex w-full items-center justify-center">
                    <AlertDemo
                      meta={meta}
                      severity={sev}
                      onSeverityChange={setSev}
                      large
                      variation={activePreset?.values ?? null}
                      reducedMotion={reducedMotion}
                    />
                  </div>
                  {activePreset && (
                    <span
                      className="font-mo absolute bottom-2.5 left-3 rounded px-2 py-0.5 text-[10px] font-bold"
                      style={{ background: "var(--terra)", color: "var(--on-terra)" }}
                    >
                      Variação {activePreset.id} · {activePreset.name}
                    </span>
                  )}
                </div>

                {/* 4 estados */}
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Escolher estado da demonstração">
                  {SEVERITIES.map((s) => {
                    const active = sev === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        data-sev={s.id}
                        onClick={() => setSev(s.id)}
                        aria-pressed={active}
                        className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-semibold transition"
                        style={{
                          background: active ? "var(--s-solid)" : "var(--card)",
                          color: active ? "var(--s-on-solid)" : "var(--ink)",
                          borderColor: active ? "var(--s-solid)" : "var(--line-strong)",
                        }}
                      >
                        <SevIcon sev={s.id} size={15} />
                        <span>{s.label}</span>
                        <kbd
                          className="font-mo hidden rounded px-1 text-[9px] sm:inline"
                          style={{ border: `1px solid ${active ? "currentColor" : "var(--line-strong)"}`, opacity: 0.85 }}
                        >
                          {s.key}
                        </kbd>
                      </button>
                    );
                  })}
                </div>

                {/* Criar variações */}
                <div
                  data-sev={sev}
                  className="mt-7 rounded-xl border p-4 sm:p-5"
                  style={{ borderColor: "var(--line)", background: "var(--card)" }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-ed text-xl font-bold" style={{ color: "var(--ink)" }}>
                        Criar variações
                      </h3>
                      <p className="mt-0.5 text-xs" style={{ color: "var(--ink-soft)" }}>
                        Combina densidade, geometria e peso tipográfico ao vivo na prévia acima.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCreateVariations}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition hover:brightness-105 active:scale-95"
                      style={{ background: "var(--terra)", color: "var(--on-terra)" }}
                    >
                      <IconSparkles size={15} />
                      {presets.length ? "Gerar novas 4" : "Criar variações"}
                    </button>
                  </div>

                  {presets.length > 0 && (
                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {presets.map((p) => {
                        const selected = activePresetId === p.id;
                        const padPx = parseInt(p.values.pad || "12", 10) || 12;
                        const miniPad = Math.max(3, Math.round(padPx * 0.2));
                        const maxRadius = Math.min(parseInt(p.values.radius || "0", 10) || 0, 10);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setActivePresetId(p.id)}
                            aria-pressed={selected}
                            className="flex items-center gap-3 rounded-lg border p-2.5 text-left transition"
                            style={{
                              borderColor: selected ? "var(--terra)" : "var(--line)",
                              borderWidth: selected ? "2px" : "1px",
                              background: selected ? "var(--terra-soft)" : "var(--card-subtle)",
                            }}
                          >
                            <span
                              className="flex h-12 w-14 shrink-0 flex-col justify-center gap-1 border"
                              style={{
                                background: "var(--s-bg)",
                                color: "var(--s-fg)",
                                borderColor: "var(--s-border)",
                                borderRadius: `${maxRadius}px`,
                                padding: `${miniPad}px ${Math.round(miniPad * 1.4)}px`,
                              }}
                              aria-hidden="true"
                            >
                              <span className="block h-1.5 rounded-sm bg-current" style={{ width: "80%" }} />
                              <span className="block h-1 rounded-sm bg-current" style={{ width: "100%", opacity: 0.45 }} />
                              <span className="block h-1 rounded-sm bg-current" style={{ width: "55%", opacity: 0.45 }} />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-xs font-bold" style={{ color: "var(--ink)" }}>
                                {p.id}. {p.name}
                              </span>
                              <span className="mt-0.5 block text-[10px] leading-tight" style={{ color: "var(--ink-soft)" }}>
                                {p.note}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Direita */}
              <div className="min-w-0 space-y-6">
                <section className="rounded-xl border p-5" style={{ borderColor: "var(--line)", background: "var(--card)" }}>
                  <dl className="space-y-3.5 text-sm">
                    {[
                      ["Onde esse design brilha", meta.shine],
                      ["Onde evitar", meta.avoid],
                      ["Anatomia", meta.anatomy],
                      ["Movimento", meta.motionNote],
                      ["Acessibilidade", meta.a11yNote],
                    ].map(([label, value], i) => (
                      <div key={label} className={i > 0 ? "border-t pt-3" : ""} style={{ borderColor: "var(--line)" }}>
                        <dt className="font-mo text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: i === 0 ? "var(--terra-ink)" : "var(--muted)" }}>
                          {label}
                        </dt>
                        <dd className="mt-1 text-[13px] leading-relaxed" style={{ color: "var(--ink)" }}>
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {meta.tags.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="font-mo rounded-full px-2 py-0.5 text-[10px]"
                        style={{ background: "var(--card-subtle)", color: "var(--ink-soft)", border: "1px solid var(--line)" }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Código */}
                <section className="overflow-hidden rounded-xl border" style={{ borderColor: "var(--line-strong)" }} aria-labelledby={`code-h-${meta.id}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-3 pb-2" style={{ background: "var(--card)" }}>
                    <h3 id={`code-h-${meta.id}`} className="font-ed text-lg font-bold" style={{ color: "var(--ink)" }}>
                      Código de referência
                    </h3>
                    <button
                      type="button"
                      onClick={handleDownloadDesign}
                      className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition hover:bg-[var(--line)]"
                      style={{ color: "var(--terra-ink)" }}
                      title="Baixar este design isolado como um único arquivo .html offline"
                    >
                      {downloaded ? <IconCheck size={13} /> : <IconDownload size={13} />}
                      {downloaded ? "Arquivo .html baixado!" : "Baixar este design (.html)"}
                    </button>
                  </div>

                  <div className="flex items-center justify-between border-t" style={{ borderColor: "var(--line)", background: "var(--card)" }}>
                    <div className="flex px-2 pt-2" role="tablist" aria-label="Linguagem do código">
                      {(
                        [
                          ["html", "HTML"],
                          ["css", "CSS"],
                          ["js", "JS"],
                        ] as [TabId, string][]
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          role="tab"
                          id={`tab-${id}-${meta.id}`}
                          aria-selected={tab === id}
                          aria-controls={`panel-code-${meta.id}`}
                          onClick={() => {
                            setTab(id);
                            setCopied(false);
                          }}
                          className="font-mo rounded-t-md px-4 py-2 text-xs font-bold transition"
                          style={{
                            background: tab === id ? "#121518" : "transparent",
                            color: tab === id ? "#f4efe5" : "var(--ink-soft)",
                          }}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <span className="font-mo pr-3 text-[10px]" style={{ color: "var(--muted)" }}>
                      {(currentCode.length / 1000).toFixed(1).replace(".", ",")}k caracteres
                    </span>
                  </div>

                  <div
                    id={`panel-code-${meta.id}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${tab}-${meta.id}`}
                    style={{ background: "#121518" }}
                  >
                    <div className="flex items-center justify-between border-b border-[#262d35] px-4 py-2">
                      <span className="font-mono text-[10px] text-[#9aa7b5]">
                        {tab === "html" ? "Estrutura semântica" : tab === "css" ? "Tokens de cor e geometria" : "Interação em JS puro"} · offline
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition"
                        style={{ background: copied ? "#237148" : "#26303b", color: "#f4efe5" }}
                      >
                        {copied ? <IconCheck size={12} /> : <IconCopy size={12} />}
                        {copied ? "Copiado!" : `Copiar ${tab.toUpperCase()}`}
                      </button>
                    </div>
                    <pre className="thin-scroll max-h-[340px] overflow-auto p-4 font-mo text-[11.5px] leading-[1.6] text-[#e4ecf5]">
                      <code>{currentCode}</code>
                    </pre>
                  </div>
                </section>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5" style={{ borderColor: "var(--line)" }}>
              <button type="button" onClick={onPrev} className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--ink)" }}>
                ← Anterior na parede
              </button>
              <span className="font-ed text-sm italic" style={{ color: "var(--muted)" }}>
                {meta.refFull}
              </span>
              <button type="button" onClick={onNext} className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--terra-ink)" }}>
                Próximo estudo
                <IconArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalNode, document.body);
}
