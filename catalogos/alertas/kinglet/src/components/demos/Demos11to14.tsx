import { useEffect, useState, type CSSProperties } from "react";
import type { Severity } from "../../types";
import { IconArrowRight, SevIcon } from "../Icons";
import { RestoreSlot, StageShell, boxStyle, type DemoProps } from "./shared";

/* ------------------------------------------------------------------ */
/* 11 · Margem Serena — Editorial neutro, cor só no selo e na legenda  */
/* ------------------------------------------------------------------ */
export function Demo11({ meta, severity, variation }: DemoProps) {
  const s = meta.states[severity];
  const [dismissed, setDismissed] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDismissed(false);
    setDone(false);
  }, [severity]);

  if (dismissed) return <RestoreSlot onRestore={() => setDismissed(false)} hint="Nota retirada da margem" />;

  return (
    <StageShell max={352}>
      <article
        data-sev={severity}
        className="w-full"
        style={{
          background: "var(--paper-deep)",
          color: "var(--ink)",
          border: "1px solid var(--line)",
          ...boxStyle(variation, { pad: "16px 18px 13px", radius: "2px" }),
        }}
        aria-label={`${s.tag}: ${s.title}`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm"
            style={{ background: "var(--s-solid)", color: "var(--s-on-solid)" }}
          >
            <SevIcon sev={severity} size={17} />
          </span>
          <div>
            <p
              className="font-bold tracking-[0.18em] uppercase text-[9.5px]"
              style={{ color: "var(--s-fg)" }}
            >
              {s.tag}
            </p>
          </div>
        </div>

        <h4
          className="font-ed mt-2.5 italic leading-[1.12] tracking-[-0.015em]"
          style={{ fontSize: variation?.titleSize ?? "22px", color: "var(--ink)" }}
        >
          {done ? "Anotado, com calma." : s.title}
        </h4>
        <p className="font-ed mt-2 text-[13px] leading-[1.48]" style={{ color: "var(--ink-soft)" }}>
          {s.body}
        </p>

        <div
          className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5"
          style={{ borderColor: "var(--line-strong)" }}
        >
          <button
            type="button"
            onClick={() => setDone((d) => !d)}
            className="group inline-flex items-center gap-1.5 font-ed text-[13px] italic underline decoration-1 underline-offset-4 hover:decoration-2"
            style={{ color: "var(--ink)" }}
          >
            {done ? "Desfazer" : s.action}
            <IconArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="px-1 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em]"
            style={{ color: "var(--ink-soft)" }}
          >
            {s.secondary || "Dispensar"}
          </button>
        </div>
      </article>
    </StageShell>
  );
}

/* ------------------------------------------------------------------ */
/* 12 · Pacto Duplo — confirmar / ignorar com confirmação imediata     */
/* ------------------------------------------------------------------ */
export function Demo12({ meta, severity, variation }: DemoProps) {
  const s = meta.states[severity];
  const [outcome, setOutcome] = useState<"pending" | "yes" | "no">("pending");
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    setOutcome("pending");
    setSecs(0);
  }, [severity]);

  useEffect(() => {
    if (outcome === "pending") return;
    const id = window.setInterval(() => setSecs((n) => n + 1), 1000);
    return () => window.clearInterval(id);
  }, [outcome]);

  if (outcome !== "pending") {
    const yes = outcome === "yes";
    return (
      <StageShell max={352}>
        <div
          data-sev={yes ? "success" : undefined}
          className="w-full transition-all duration-200"
          style={{
            background: yes ? "var(--s-bg)" : "var(--card-subtle)",
            color: yes ? "var(--s-fg)" : "var(--ink)",
            border: yes ? "1.5px solid var(--s-border)" : "1.5px dashed var(--line-strong)",
            ...boxStyle(variation, { pad: "14px 16px", radius: "12px" }),
          }}
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-3">
            {yes ? (
              <svg width="36" height="36" viewBox="0 0 40 40" className="shrink-0" aria-hidden="true">
                <circle cx="20" cy="20" r="18" fill="var(--s-solid)" />
                <path
                  d="M12 20.5l5.5 5.5L28.5 15"
                  fill="none"
                  stroke="var(--s-on-solid)"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="draw-check"
                />
              </svg>
            ) : (
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border"
                style={{ borderColor: "var(--line-strong)", color: "var(--muted)" }}
              >
                —
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[13.5px]" style={{ color: yes ? "var(--s-fg)" : "var(--ink)" }}>
                {yes ? `Feito: ${s.action}` : "Ignorado. Nada mudou."}
              </p>
              <p className="text-[11.5px]" style={{ color: yes ? "var(--s-body)" : "var(--ink-soft)" }}>
                {yes ? `Confirmado há ${secs}s nesta mesma faixa.` : `Arquivado há ${secs}s sem interromper você.`}
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setOutcome("pending");
                setSecs(0);
              }}
              className="rounded-lg px-3 py-1.5 text-[12px] font-semibold underline underline-offset-4"
              style={{
                color: yes ? "var(--s-fg)" : "var(--ink)",
                border: `1px solid ${yes ? "var(--s-border)" : "var(--line-strong)"}`,
              }}
            >
              {yes ? "Desfazer" : "Reabrir decisão"}
            </button>
            <span className="font-mo text-[10px]" style={{ color: yes ? "var(--s-body)" : "var(--muted)" }}>
              {yes ? "OK · 200" : "SKIP"}
            </span>
          </div>
        </div>
      </StageShell>
    );
  }

  return (
    <StageShell max={356}>
      <div
        data-sev={severity}
        className="w-full overflow-hidden"
        style={{
          border: "1.5px solid var(--s-border)",
          borderRadius: variation?.radius ?? "12px",
          background: "var(--card)",
        }}
        role="group"
        aria-label={s.title}
      >
        <div style={{ background: "var(--s-bg)", padding: variation?.pad ?? "11px 14px" }}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h4
                className="font-semibold leading-snug"
                style={{ fontSize: variation?.titleSize ?? "13.5px", color: "var(--s-fg)" }}
              >
                {s.title}
              </h4>
              <p className="mt-1 text-[11.5px] leading-snug" style={{ color: "var(--s-body)" }}>
                {s.body}
              </p>
            </div>
            <span
              className="shrink-0 rounded px-1.5 py-0.5 font-mo text-[9px] font-bold uppercase"
              style={{ background: "var(--s-solid)", color: "var(--s-on-solid)" }}
            >
              {s.tag}
            </span>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-end gap-2 border-t px-3 py-2"
          style={{ borderColor: "var(--s-border)", background: "var(--card)" }}
        >
          <button
            type="button"
            onClick={() => {
              setOutcome("no");
              setSecs(0);
            }}
            className="rounded-lg px-3 py-1.5 text-[12px] font-semibold transition hover:bg-[var(--card-subtle)]"
            style={{
              color: "var(--ink)",
              border: "1.5px solid var(--line-strong)",
              borderRadius: variation?.radius ?? "8px",
            }}
          >
            {s.secondary || "Ignorar"}
          </button>
          <button
            type="button"
            onClick={() => {
              setOutcome("yes");
              setSecs(0);
            }}
            className="sev-solid-btn px-3.5 py-1.5 text-[12px] font-semibold"
            style={{ borderRadius: variation?.radius ?? "8px" }}
          >
            {s.action}
          </button>
        </div>
      </div>
    </StageShell>
  );
}

/* ------------------------------------------------------------------ */
/* 13 · Pulso Ambiente — sem retângulo, radial, órbita e halo          */
/* ------------------------------------------------------------------ */
const ORBIT_ORDER: Severity[] = ["info", "success", "warning", "error"];
const SAT_POS: Record<Severity, { left: string; top: string }> = {
  info: { left: "64px", top: "8px" },
  success: { left: "120px", top: "64px" },
  warning: { left: "64px", top: "120px" },
  error: { left: "8px", top: "64px" },
};
const ORBIT_LABEL: Record<Severity, string> = {
  info: "Informação",
  success: "Sucesso",
  warning: "Atenção",
  error: "Erro",
};

export function Demo13({ meta, severity, onSeverityChange, variation, reducedMotion = false }: DemoProps) {
  const [localSev, setLocalSev] = useState<Severity>(severity);
  const [peek, setPeek] = useState(false);

  useEffect(() => {
    setLocalSev(severity);
    setPeek(false);
  }, [severity]);

  const s = meta.states[localSev];

  const choose = (next: Severity) => {
    setLocalSev(next);
    setPeek(false);
    onSeverityChange?.(next);
  };

  return (
    <StageShell max={372}>
      <div
        data-sev={localSev}
        className="flex w-full items-center gap-1"
        style={{ padding: variation?.pad ? `0 ${variation.pad.split(" ").slice(-1)[0]}` : undefined, borderRadius: variation?.radius }}
      >
        <div className="relative h-[156px] w-[156px] shrink-0" role="group" aria-label="Seletor radial de estado">
          {/* Aura */}
          <div
            className={`absolute inset-3 rounded-full ${reducedMotion ? "" : "aura-breathe"}`}
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--s-accent) 48%, transparent) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />
          {/* Anéis */}
          <svg viewBox="0 0 156 156" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="78" cy="78" r="72" fill="none" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="2 4" />
            <circle cx="78" cy="78" r="48" fill="none" stroke="var(--s-border)" strokeWidth="1.5" />
            {!reducedMotion && (
              <>
                <circle
                  cx="78"
                  cy="78"
                  r="46"
                  fill="none"
                  stroke="var(--s-accent)"
                  strokeWidth="1.4"
                  className="aura-wave"
                  style={{ transformOrigin: "78px 78px" }}
                />
                <circle
                  cx="78"
                  cy="78"
                  r="46"
                  fill="none"
                  stroke="var(--s-accent)"
                  strokeWidth="1.4"
                  className="aura-wave aura-wave-2"
                  style={{ transformOrigin: "78px 78px" }}
                />
              </>
            )}
          </svg>

          {/* Orbe central */}
          <button
            type="button"
            onClick={() => choose(ORBIT_ORDER[(ORBIT_ORDER.indexOf(localSev) + 1) % 4])}
            aria-label={`Sinal atual: ${ORBIT_LABEL[localSev]}. Clique para alternar.`}
            className="absolute flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 active:scale-95"
            style={{
              left: "46px",
              top: "46px",
              background: "var(--s-solid)",
              color: "var(--s-on-solid)",
              boxShadow: "inset 0 2px 5px rgba(255,255,255,0.32), 0 10px 26px -8px var(--s-accent)",
            }}
          >
            <SevIcon sev={localSev} size={28} strokeWidth={2.1} />
          </button>

          {/* 4 satélites */}
          {ORBIT_ORDER.map((orb) => {
            const active = orb === localSev;
            return (
              <button
                key={orb}
                type="button"
                data-sev={orb}
                onClick={() => choose(orb)}
                aria-pressed={active}
                aria-label={`Estado ${ORBIT_LABEL[orb]}`}
                title={ORBIT_LABEL[orb]}
                className="absolute flex h-7 w-7 items-center justify-center rounded-full transition-transform hover:scale-110"
                style={{
                  ...SAT_POS[orb],
                  background: active ? "var(--s-solid)" : "var(--card)",
                  color: active ? "var(--s-on-solid)" : "var(--s-fg)",
                  border: `2px solid ${active ? "var(--s-solid)" : "var(--s-border)"}`,
                  boxShadow: "0 3px 8px rgba(0,0,0,0.12)",
                }}
              >
                <SevIcon sev={orb} size={13} strokeWidth={2.4} />
              </button>
            );
          })}
        </div>

        <div className="min-w-0 flex-1 pl-2">
          <p className="font-mo text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--s-fg)" }}>
            {s.tag}
          </p>
          <h4
            className="font-ed mt-1 leading-[1.08] tracking-tight"
            style={{ fontSize: variation?.titleSize ?? "22px", color: "var(--ink)" }}
          >
            {s.title}
          </h4>
          <p className="mt-1.5 text-[11.5px] leading-snug" style={{ color: "var(--ink-soft)" }}>
            {s.body}
          </p>
          <button
            type="button"
            onClick={() => setPeek((p) => !p)}
            className="mt-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition hover:brightness-95"
            style={{
              background: "var(--s-bg)",
              color: "var(--s-fg)",
              border: "1px solid var(--s-border)",
              borderRadius: variation?.radius ?? "999px",
            }}
          >
            {s.action}
          </button>
          {peek && (
            <p className="font-mo mt-1.5 text-[9.5px]" style={{ color: "var(--s-fg)" }} role="status">
              → telemetria: {localSev === "success" ? "42/42 ok" : localSev === "warning" ? "3 lentos" : localSev === "error" ? "failover on" : "gravando"}
            </p>
          )}
        </div>
      </div>
      <p className="mt-1 text-center text-[10px]" style={{ color: "var(--muted)" }}>
        Toque nos satélites para mudar a frequência
      </p>
    </StageShell>
  );
}

/* ------------------------------------------------------------------ */
/* 14 · Recibo de Oficina — papel térmico, serrilha, impressão e fenda */
/* ------------------------------------------------------------------ */
const LINES: Record<Severity, [string, string][]> = {
  info: [
    ["ORIGEM", "NAVEGADOR"],
    ["SESSÃO", "14:32:08"],
    ["ITENS", "000042"],
  ],
  success: [
    ["SUBTOTAL", "R$ 120,00"],
    ["DESCONTO", "R$ 0,00"],
    ["TOTAL", "R$ 120,00"],
  ],
  warning: [
    ["EM ESTOQUE", "3 UN"],
    ["MÍNIMO", "10 UN"],
    ["PRIORIDADE", "ALTA"],
  ],
  error: [
    ["TENTATIVAS", "2 DE 3"],
    ["COBRADO", "R$ 0,00"],
    ["MOTIVO", "SEM SALDO"],
  ],
};

const BARS = [
  2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 1, 3, 2, 2, 1, 4, 1, 1, 3, 1, 2, 3, 1, 2, 1, 4, 2, 1, 3, 1, 1, 2, 3, 2, 1, 2,
];

export function Demo14({ meta, severity, variation, reducedMotion = false }: DemoProps) {
  const s = meta.states[severity];
  const [archived, setArchived] = useState(false);
  const [printKey, setPrintKey] = useState(0);

  useEffect(() => {
    setArchived(false);
    setPrintKey((k) => k + 1);
  }, [severity]);

  const paperStyle: CSSProperties = {
    background: "#FDFBF3",
    color: "#211F1B",
    borderRadius: variation?.radius ?? "0px",
  };

  return (
    <div
      className="flex flex-col items-center rounded-xl px-2 pt-1 pb-1"
      style={{ background: "var(--paper-deep)", boxShadow: "inset 0 1px 4px rgba(25,20,12,0.07)" }}
    >
      {/* Fenda da impressora térmica */}
      <div
        className="relative z-20 flex w-[232px] flex-col items-center rounded-t-lg px-4 pt-1.5 pb-1 shadow-md"
        style={{ background: "#2B2925" }}
      >
        <div className="h-1.5 w-44 rounded-full bg-black shadow-inner" />
        {archived && (
          <button
            type="button"
            onClick={() => setArchived(false)}
            className="mt-1 rounded bg-[#FDFBF3] px-2.5 py-0.5 font-mo text-[9.5px] font-bold text-[#211F1B] transition hover:bg-white"
          >
            ↓ Ejetar recibo
          </button>
        )}
      </div>

      <div className="relative w-[232px] overflow-visible" style={{ minHeight: archived ? "16px" : "auto" }}>
        {!archived ? (
          <div
            className="relative z-10"
            style={{
              transform: archived ? "translateY(-140px)" : "translateY(0)",
              transition: reducedMotion ? "none" : "transform 380ms cubic-bezier(.2,.8,.2,1)",
            }}
          >
            <div style={paperStyle}>
              <div
                key={printKey}
                style={{ padding: variation?.pad ?? "9px 12px 12px" }}
                className="font-mo"
                aria-live="polite"
              >
                <div className="text-center text-[10.5px] font-bold tracking-widest">OFICINA SINAL</div>
                <div className="text-center text-[8px] opacity-80">AV. DAS LETRAS, 14 · RECIBO Nº 004891</div>

                <div className="my-1.5 border-t border-dashed border-[#8b8478]" />

                <p
                  className="text-center font-bold uppercase leading-tight"
                  style={{ fontSize: variation?.titleSize ?? "11.5px", color: "#211F1B" }}
                >
                  {s.title}
                </p>

                <div className="my-1.5 flex justify-center">
                  <span
                    className="inline-block border-2 px-2 py-0.5 text-[10px] font-black tracking-[0.2em]"
                    style={{
                      borderColor: "#211F1B",
                      color: "#211F1B",
                      transform: "rotate(-2deg)",
                    }}
                  >
                    {s.tag}
                  </span>
                </div>

                <p className="text-center text-[9.5px] leading-snug text-[#211F1B]">{s.body}</p>

                <div className="my-1.5 border-t border-dashed border-[#8b8478]" />

                {LINES[severity].map(([k, val], idx) => (
                  <div
                    key={k}
                    className="flex items-center justify-between text-[9.5px] text-[#211F1B]"
                    style={
                      reducedMotion
                        ? undefined
                        : { animation: `rcLine 180ms ease-out ${idx * 60}ms both` }
                    }
                  >
                    <span>{k}</span>
                    <span className="font-bold">{val}</span>
                  </div>
                ))}

                {/* Código de barras inline */}
                <div className="mt-2 flex flex-col items-center" aria-hidden="true">
                  <div className="flex h-[22px] items-stretch gap-0" style={{ color: "#211F1B" }}>
                    {BARS.map((w, i) => (
                      <span
                        key={i}
                        style={{
                          width: `${w * 1.25}px`,
                          marginRight: `${i % 2 === 0 ? 1 : 1.8}px`,
                          background: i % 3 === 2 && i !== BARS.length - 1 ? "transparent" : "#211F1B",
                        }}
                      />
                    ))}
                  </div>
                  <span className="mt-0.5 text-[8px] tracking-[0.24em] text-[#211F1B]">889048912026</span>
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-dashed border-[#8b8478] pt-1.5 text-[9.5px] font-bold">
                  <button
                    type="button"
                    onClick={() => setPrintKey((k) => k + 1)}
                    className="underline underline-offset-2 hover:no-underline"
                  >
                    {s.action}
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchived(true)}
                    className="underline underline-offset-2 hover:no-underline"
                  >
                    {s.secondary || "Arquivar"} ↓
                  </button>
                </div>
              </div>
            </div>
            {/* Serrilha inferior */}
            <div
              style={{
                height: "8px",
                width: "100%",
                backgroundImage:
                  "linear-gradient(135deg, #FDFBF3 50%, transparent 50%), linear-gradient(45deg, #FDFBF3 50%, transparent 50%)",
                backgroundSize: "10px 10px",
                backgroundPosition: "0 0",
              }}
              aria-hidden="true"
            />
          </div>
        ) : (
          <div className="h-5 w-full" aria-live="polite">
            <span className="sr-only">Recibo arquivado na gaveta da impressora.</span>
          </div>
        )}
      </div>

      <style>{`@keyframes rcLine { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}
