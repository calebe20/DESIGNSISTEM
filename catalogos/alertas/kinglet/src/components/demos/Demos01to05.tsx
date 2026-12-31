import { useEffect, useRef, useState } from "react";
import type { Severity } from "../../types";
import { copyText } from "../../utils/clipboard";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconClose,
  IconPlus,
  SevIcon,
} from "../Icons";
import { RestoreSlot, StageShell, boxStyle, type DemoProps } from "./shared";

/* ------------------------------------------------------------------ */
/* 01 · Caderno Aberto — Callout Notion / Docs                         */
/* ------------------------------------------------------------------ */
const EMOJI_POOL: Record<Severity, string[]> = {
  info: ["💡", "📌", "🪴", "🧭"],
  success: ["✨", "🎉", "🌿", "🏁"],
  warning: ["🧭", "⚠️", "🪧", "🔍"],
  error: ["🧱", "🩹", "🛟", "🧩"],
};

export function Demo01({ meta, severity, variation }: DemoProps) {
  const s = meta.states[severity];
  const [emojiIdx, setEmojiIdx] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  useEffect(() => {
    setEmojiIdx(0);
    setDismissed(false);
    setDone(null);
  }, [severity]);

  if (dismissed) return <RestoreSlot onRestore={() => setDismissed(false)} hint="Callout ocultado da página" />;

  const emoji = EMOJI_POOL[severity][emojiIdx % EMOJI_POOL[severity].length] || s.emoji;

  const handlePrimary = async () => {
    if (s.action.toLowerCase().includes("copiar")) {
      await copyText("https://colecao-sinal.local/docs/caderno-aberto");
      setDone("Link copiado!");
    } else {
      setDone("Anotado ✓");
    }
  };

  return (
    <StageShell>
      <div className="mb-2 flex w-full items-center justify-between px-1">
        <span className="font-mo text-[9.5px] tracking-wider uppercase" style={{ color: "var(--muted)" }}>
          Manual de produto / Guia
        </span>
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-1 w-8 rounded-full" style={{ background: "var(--line)" }} />
          <span className="h-1 w-4 rounded-full" style={{ background: "var(--line)" }} />
        </div>
      </div>

      <div
        data-sev={severity}
        role={severity === "error" ? "alert" : "status"}
        className="w-full transition-all duration-300"
        style={{
          background: "color-mix(in srgb, var(--s-bg) 66%, var(--card))",
          color: "var(--ink)",
          ...boxStyle(variation, { pad: "14px 16px", radius: "10px" }),
        }}
      >
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => setEmojiIdx((n) => n + 1)}
            title="Clique para trocar o emoji do callout"
            aria-label={`Trocar emoji do callout (atual: ${emoji})`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[23px] transition hover:scale-105 active:scale-95"
            style={{
              background: "var(--card)",
              boxShadow: "0 1px 3px rgba(20,18,15,0.1), 0 0 0 1px var(--line)",
            }}
          >
            <span aria-hidden="true">{emoji}</span>
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p
                className="font-semibold leading-snug"
                style={{ fontSize: variation?.titleSize ?? "14px", color: "var(--ink)" }}
              >
                {s.title}
              </p>
            </div>
            <p className="mt-1 text-[12px] leading-[1.5]" style={{ color: "var(--ink-soft)" }}>
              {s.body}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handlePrimary}
                className="group inline-flex items-center gap-1 text-[12px] font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"
                style={{ color: "var(--s-fg)" }}
              >
                {done ?? s.action}
                <IconArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <div className="flex items-center gap-1">
                <span className="font-mo text-[9px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                  {s.tag}
                </span>
                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  aria-label="Dispensar callout"
                  className="ml-1 flex h-6 w-6 items-center justify-center rounded transition hover:bg-black/5 dark:hover:bg-white/10"
                  style={{ color: "var(--muted)" }}
                >
                  <IconClose size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2 flex w-full items-center justify-between px-1 text-[11px]" style={{ color: "var(--muted)" }}>
        <span>Clique no emoji para personalizar</span>
        <span className="font-mo text-[10px]">{emojiIdx % 4 + 1}/4</span>
      </div>
    </StageShell>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · Prumo 4px — IBM Carbon / GitHub Primer                         */
/* ------------------------------------------------------------------ */
export function Demo02({ meta, severity, variation }: DemoProps) {
  const s = meta.states[severity];
  const [dismissed, setDismissed] = useState(false);
  const [ack, setAck] = useState(false);

  useEffect(() => {
    setDismissed(false);
    setAck(false);
  }, [severity]);

  if (dismissed) return <RestoreSlot onRestore={() => setDismissed(false)} hint="Notificação inline fechada" />;

  return (
    <StageShell>
      <div
        data-sev={severity}
        role={severity === "error" ? "alert" : "status"}
        className="w-full"
        style={{
          background: "var(--s-bg)",
          color: "var(--s-fg)",
          borderLeft: "4px solid var(--s-bar)",
          ...boxStyle(variation, { pad: "12px 14px 12px 16px", radius: "0px" }),
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mo text-[10px] font-semibold tracking-[0.12em]" style={{ color: "var(--s-fg)" }}>
            {s.tag}
          </span>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Fechar notificação"
            className="-mr-1 flex h-7 w-7 items-center justify-center transition hover:bg-black/10 dark:hover:bg-white/10"
            style={{ color: "var(--s-fg)", borderRadius: variation?.radius ?? "0px" }}
          >
            <IconClose size={15} />
          </button>
        </div>

        <div className="mt-1 flex items-start gap-2.5">
          <span className="mt-0.5" style={{ color: "var(--s-fg)" }}>
            <SevIcon sev={severity} size={18} strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1">
            <h4
              className="font-semibold leading-tight"
              style={{ fontSize: variation?.titleSize ?? "13.5px", color: "var(--s-fg)" }}
            >
              {s.title}
            </h4>
            <p className="mt-1 text-[12px] leading-[1.45]" style={{ color: "var(--s-body)" }}>
              {ack ? `${s.action} — solicitação registrada no protocolo #40912.` : s.body}
            </p>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between pl-[28px]">
          <button
            type="button"
            onClick={() => setAck((v) => !v)}
            aria-pressed={ack}
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold underline-offset-4 hover:underline focus-visible:underline"
            style={{ color: "var(--s-fg)" }}
          >
            {ack ? "Ação registrada" : s.action}
            {ack ? <IconCheck size={13} /> : <IconArrowRight size={13} />}
          </button>
          <span className="font-mo text-[9.5px]" style={{ color: "var(--s-body)" }}>
            {ack ? "ACK" : "SYS"}
          </span>
        </div>
      </div>
      <p className="mt-2 self-start font-mo text-[9.5px] tracking-wide" style={{ color: "var(--muted)" }}>
        0px raio · barra 4px · superfície plana
      </p>
    </StageShell>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · Pilha Sonora — Sonner empilhável                               */
/* ------------------------------------------------------------------ */
interface StackItem {
  id: number;
  sev: Severity;
  title: string;
  body: string;
  action: string;
}

const ORDER: Severity[] = ["info", "success", "warning", "error"];

function makeStackItem(meta: DemoProps["meta"], sev: Severity, id: number): StackItem {
  const st = meta.states[sev];
  return { id, sev, title: st.title, body: st.body, action: st.action };
}

export function Demo03({ meta, severity, variation }: DemoProps) {
  const nextId = useRef(10);
  const [items, setItems] = useState<StackItem[]>(() => {
    const i0 = ORDER.indexOf(severity);
    const s2 = ORDER[(i0 + 1) % 4];
    return [makeStackItem(meta, severity, 1), makeStackItem(meta, s2, 2)];
  });
  const [expanded, setExpanded] = useState(false);
  const [note, setNote] = useState("Passe o mouse para abrir a pilha");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const i0 = ORDER.indexOf(severity);
    const s2 = ORDER[(i0 + 2) % 4];
    setItems([makeStackItem(meta, severity, ++nextId.current), makeStackItem(meta, s2, ++nextId.current)]);
    setExpanded(false);
    setNote("Passe o mouse para abrir a pilha");
  }, [severity, meta]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const flashExpand = () => {
    setExpanded(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setExpanded(false), 2400);
  };

  const fireToast = () => {
    const idx = (items.length + nextId.current) % 4;
    const sev = ORDER[idx];
    nextId.current += 1;
    setItems((prev) => [makeStackItem(meta, sev, nextId.current), ...prev].slice(0, 3));
    setNote(`Disparado: ${meta.states[sev].tag}`);
    flashExpand();
  };

  const dismissOne = (id: number, label: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setNote(label);
  };

  const count = items.length;
  const padY = variation?.pad ? parseInt(variation.pad, 10) || 9 : 9;
  const itemH = Math.max(62, 44 + padY * 2);
  const step = itemH + 7;
  const stageH =
    count === 0
      ? 96
      : expanded
        ? count * itemH + (count - 1) * 7 + 8
        : itemH + (Math.min(count, 3) - 1) * 11 + 16;

  return (
    <StageShell max={370}>
      <div className="mb-2 flex w-full items-center justify-between gap-2">
        <button
          type="button"
          onClick={fireToast}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold shadow-sm transition active:scale-95"
          style={{ background: "var(--ink)", color: "var(--card)" }}
        >
          <IconPlus size={13} />
          Disparar toast
        </button>
        <div className="flex items-center gap-2">
          <span className="font-mo text-[10px]" style={{ color: "var(--muted)" }}>
            {count}/3
          </span>
          {count > 0 && (
            <button
              type="button"
              onClick={() => {
                setItems([]);
                setExpanded(false);
                setNote("Pilha limpa — dispare um novo");
              }}
              className="rounded-md px-2 py-1 text-[11px] font-medium transition hover:bg-[var(--line)]"
              style={{ color: "var(--muted)" }}
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      <div
        className="relative w-full transition-[height] duration-300"
        style={{ height: stageH }}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onFocusCapture={() => setExpanded(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setExpanded(false);
        }}
      >
        {count === 0 ? (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-dashed text-center"
            style={{ borderColor: "var(--line-strong)", background: "var(--card-subtle)" }}
          >
            <p className="text-[12px] font-medium" style={{ color: "var(--ink-soft)" }}>
              Nenhum toast na pilha
            </p>
            <button
              type="button"
              onClick={fireToast}
              className="mt-1.5 text-[11.5px] font-semibold underline underline-offset-4"
              style={{ color: "var(--terra-ink)" }}
            >
              Disparar o primeiro →
            </button>
          </div>
        ) : (
          items.map((item, i) => {
            const hiddenInCollapsed = !expanded && i > 2;
            return (
              <div
                key={item.id}
                data-sev={item.sev}
                className="absolute left-0 right-0 overflow-hidden transition-all duration-300"
                style={{
                  top: expanded ? i * step : i * 11,
                  minHeight: itemH,
                  zIndex: 20 - i,
                  opacity: hiddenInCollapsed ? 0 : 1,
                  pointerEvents: hiddenInCollapsed ? "none" : "auto",
                  transform: expanded ? "scale(1)" : `scale(${1 - i * 0.04})`,
                  transformOrigin: "center top",
                  borderRadius: variation?.radius ?? "12px",
                  background: "var(--card)",
                  border: "1px solid var(--line)",
                  boxShadow:
                    i === 0
                      ? "0 14px 30px -16px rgba(10,10,10,0.32), 0 2px 6px rgba(10,10,10,0.07)"
                      : "0 6px 14px -10px rgba(10,10,10,0.25)",
                  padding: variation?.pad ?? "9px 11px",
                }}
                role="status"
              >
                <div className="flex h-[44px] items-center gap-2.5 overflow-hidden">
                  <span className="shrink-0" style={{ color: "var(--s-accent)" }}>
                    <SevIcon sev={item.sev} size={19} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className="one-line font-semibold"
                      style={{
                        fontSize: variation?.titleSize ?? "12.5px",
                        color: "var(--ink)",
                        lineHeight: 1.3,
                      }}
                    >
                      {item.title}
                    </p>
                    <p className="one-line text-[11px]" style={{ color: "var(--muted)", lineHeight: 1.35 }}>
                      {item.body}
                    </p>
                  </div>
                  {expanded && (
                    <button
                      type="button"
                      onClick={() => dismissOne(item.id, `"${item.action}" executado`)}
                      className="shrink-0 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition hover:opacity-85"
                      style={{ background: "var(--ink)", color: "var(--card)" }}
                    >
                      {item.action.split(" ")[0] === "Link" ? "Ver" : item.action}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => dismissOne(item.id, "Toast dispensado ×")}
                    aria-label={`Dispensar: ${item.title}`}
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition hover:bg-[var(--line)]"
                    style={{ color: "var(--muted)" }}
                  >
                    <IconClose size={13} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <p className="mt-1 w-full text-center text-[10.5px]" style={{ color: "var(--muted)" }} aria-live="polite">
        {note}
      </p>
    </StageShell>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · Faixa de Edifício — Material Design 3 Banner full-width        */
/* ------------------------------------------------------------------ */
export function Demo04({ meta, severity, variation }: DemoProps) {
  const s = meta.states[severity];
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDismissed(false);
    setProgress(null);
    setDone(false);
  }, [severity]);

  useEffect(() => {
    if (progress === null || done) return;
    const t = window.setInterval(() => {
      setProgress((p) => {
        if (p === null) return 0;
        if (p >= 100) {
          window.clearInterval(t);
          setDone(true);
          return 100;
        }
        return Math.min(100, p + 10);
      });
    }, 90);
    return () => window.clearInterval(t);
  }, [progress, done]);

  return (
    <div
      className="flex w-full flex-col overflow-hidden rounded-lg border shadow-sm"
      style={{
        width: "calc(100% + 12px)",
        marginLeft: -6,
        marginRight: -6,
        borderColor: "var(--line-strong)",
        background: "var(--card)",
      }}
    >
      {/* Barra de app simulada */}
      <div
        className="flex items-center justify-between border-b px-3 py-2"
        style={{ background: "var(--card-subtle)", borderColor: "var(--line)" }}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded font-mo text-[9px] font-bold" style={{ background: "var(--terra)", color: "#fff" }}>
            S
          </span>
          <span className="text-[11.5px] font-semibold" style={{ color: "var(--ink)" }}>
            Console Sinal
          </span>
          <span className="font-mo text-[9px] rounded px-1.5 py-0.5" style={{ background: "var(--paper-deep)", color: "var(--muted)" }}>
            produção
          </span>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-10 rounded-full" style={{ background: "var(--line)" }} />
          <span className="h-5 w-5 rounded-full" style={{ background: "var(--line-strong)" }} />
        </div>
      </div>

      {/* Área do banner full-bleed */}
      {dismissed ? (
        <div className="flex flex-col gap-2 px-4 py-4" style={{ background: "var(--card)" }}>
          <div className="flex items-center justify-between rounded-md border border-dashed px-3 py-2" style={{ borderColor: "var(--line-strong)" }}>
            <span className="text-[11.5px]" style={{ color: "var(--muted)" }}>
              Banner oculto · conteúdo subiu
            </span>
            <button
              type="button"
              onClick={() => {
                setDismissed(false);
                setDone(false);
              }}
              className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
              style={{ background: "var(--s-bg)", color: "var(--s-fg)" }}
            >
              Mostrar
            </button>
          </div>
          <SkeletonLines />
        </div>
      ) : (
        <div
          data-sev={severity}
          role="region"
          aria-label="Banner do produto"
          className="relative w-full overflow-hidden"
          style={{
            background: "var(--s-bg)",
            color: "var(--s-fg)",
            ...boxStyle(variation, { pad: "12px 14px", radius: "0px" }),
          }}
        >
          {progress !== null && !done && (
            <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: "var(--s-border)" }}>
              <div
                className="h-full transition-all duration-100"
                style={{ width: `${progress}%`, background: "var(--s-accent)" }}
              />
            </div>
          )}
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
              style={{ background: "color-mix(in srgb, var(--s-solid) 15%, transparent)", color: "var(--s-fg)" }}
            >
              <SevIcon sev={done ? "success" : severity} size={19} />
            </span>
            <div className="min-w-0 flex-1">
              <h4
                className="font-semibold leading-snug"
                style={{ fontSize: variation?.titleSize ?? "12.5px", color: "var(--s-fg)" }}
              >
                {done ? "Feito! Ação concluída." : s.title}
              </h4>
              <p className="mt-0.5 line-clamp-2 text-[11px] leading-[1.35]" style={{ color: "var(--s-body)" }}>
                {done ? "A faixa já pode ser dispensada." : s.body}
              </p>
            </div>
            {/* Ação à direita — estrutura clássica de banner de topo */}
            <div className="flex shrink-0 flex-col items-stretch gap-0.5">
              <button
                type="button"
                disabled={progress !== null && !done}
                onClick={() => {
                  if (done) {
                    setDismissed(true);
                  } else {
                    setProgress(10);
                  }
                }}
                className="sev-solid-btn rounded-full px-2.5 py-1.5 text-[10.5px] font-bold whitespace-nowrap disabled:opacity-75"
                style={{ borderRadius: variation?.radius ?? "999px" }}
              >
                {done ? "Concluir" : progress !== null && !done ? `${progress}%` : s.action}
              </button>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                className="rounded-full py-0.5 text-[10px] font-semibold transition hover:underline"
                style={{ color: "var(--s-fg)" }}
              >
                {s.secondary || "Ignorar"}
              </button>
            </div>
          </div>
        </div>
      )}
      {!dismissed && (
        <div className="px-4 pt-2 pb-2" style={{ background: "var(--card)" }}>
          <SkeletonLines compact />
        </div>
      )}
    </div>
  );
}

function SkeletonLines({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-1.5" aria-hidden="true">
      <div className="h-1.5 w-3/4 rounded-full" style={{ background: "var(--line)" }} />
      {!compact && <div className="h-1.5 w-1/2 rounded-full" style={{ background: "var(--line)" }} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 05 · Órbita Flutuante — Linear / Stripe / macOS                     */
/* ------------------------------------------------------------------ */
export function Demo05({ meta, severity, variation }: DemoProps) {
  const s = meta.states[severity];
  const [dismissed, setDismissed] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDismissed(false);
    setDone(false);
  }, [severity]);

  return (
    <StageShell max={360}>
      <div
        className="relative flex w-full items-center justify-center overflow-hidden rounded-xl border px-2 py-5"
        style={{
          background: "var(--card-subtle)",
          borderColor: "var(--line)",
          minHeight: "196px",
        }}
      >
        {/* Wireframe de fundo para dar sensação de flutuação */}
        <div className="pointer-events-none absolute inset-0 flex flex-col gap-2 p-3 opacity-70" aria-hidden="true">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded" style={{ background: "var(--line-strong)" }} />
            <div className="h-2 w-24 rounded-full" style={{ background: "var(--line)" }} />
          </div>
          {[0.9, 0.7, 0.8].map((w, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-md border px-2 py-2"
              style={{ borderColor: "var(--line)", background: "var(--card)" }}
            >
              <div className="h-3.5 w-3.5 rounded-full border" style={{ borderColor: "var(--line-strong)" }} />
              <div className="h-1.5 rounded-full" style={{ width: `${w * 100}%`, background: "var(--line)" }} />
            </div>
          ))}
        </div>

        {dismissed ? (
          <div className="relative z-10 w-full flex justify-center">
            <RestoreSlot onRestore={() => setDismissed(false)} hint="Card flutuante dispensado" />
          </div>
        ) : (
          <div
            data-sev={severity}
            role="status"
            className="orbit-glass relative z-10 w-full max-w-[310px] transition-transform duration-200 hover:-translate-y-0.5"
            style={boxStyle(variation, { pad: "12px 13px", radius: "14px" })}
          >
            <div className="flex items-start gap-2.5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]"
                style={{
                  background: "var(--s-solid)",
                  color: "var(--s-on-solid)",
                  boxShadow: "0 6px 18px -6px color-mix(in srgb, var(--s-accent) 65%, transparent)",
                }}
              >
                <SevIcon sev={severity} size={19} />
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className="font-semibold tracking-[-0.01em] leading-tight"
                  style={{ fontSize: variation?.titleSize ?? "13px", color: "var(--ink)" }}
                >
                  {done ? "Feito — sincronizado agora" : s.title}
                </p>
                <p className="mt-1 text-[11.5px] leading-snug" style={{ color: "var(--muted)" }}>
                  {done ? "Você pode continuar de onde parou." : s.body}
                </p>
              </div>
              <kbd
                className="font-mo shrink-0 rounded border px-1.5 py-0.5 text-[9.5px] font-medium"
                style={{ borderColor: "var(--line)", color: "var(--muted)", background: "var(--card-subtle)" }}
              >
                {s.tag}
              </kbd>
            </div>
            <div
              className="mt-2.5 flex items-center justify-between border-t pt-2"
              style={{ borderColor: "var(--line)" }}
            >
              <button
                type="button"
                onClick={() => setDone((d) => !d)}
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-85"
                style={{ background: "var(--ink)", color: "var(--card)" }}
              >
                {done ? "Desfazer" : s.action}
                {!done && <IconArrowUpRight size={11} />}
              </button>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                className="rounded-md px-2 py-1 text-[11px] font-medium transition hover:bg-[var(--line)]"
                style={{ color: "var(--muted)" }}
              >
                Ignorar
              </button>
            </div>
          </div>
        )}
      </div>
    </StageShell>
  );
}
