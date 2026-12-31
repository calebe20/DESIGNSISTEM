import { useEffect, useId, useRef, useState } from "react";
import type { Severity } from "../../types";
import { copyText } from "../../utils/clipboard";
import {
  AaaShape,
  IconArrowRight,
  IconCheck,
  IconChevron,
  IconClose,
  IconCopy,
  IconPause,
  IconPlay,
  SevIcon,
} from "../Icons";
import { ExtraTag, RestoreSlot, StageShell, boxStyle, type DemoProps } from "./shared";

/* ------------------------------------------------------------------ */
/* 06 · Linha Seca — validação inline de uma linha com input real      */
/* ------------------------------------------------------------------ */
const INITIAL_EMAIL: Record<Severity, string> = {
  info: "ana@pessoal.com",
  success: "ana@sinal.com.br",
  warning: "ana@pessoal.com",
  error: "ana@",
};

export function Demo06({ meta, severity, variation }: DemoProps) {
  const s = meta.states[severity];
  const [email, setEmail] = useState(INITIAL_EMAIL[severity]);
  const [touched, setTouched] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const uid = useId();
  const inputId = `email-${uid}`;
  const msgId = `msg-${uid}`;

  useEffect(() => {
    setEmail(INITIAL_EMAIL[severity]);
    setTouched(false);
    setDismissed(false);
  }, [severity]);

  let activeSev: Severity = severity;
  let msg = s.title;
  let actionLabel = s.action;

  if (touched) {
    const at = email.indexOf("@");
    const domain = at >= 0 ? email.slice(at + 1) : "";
    if (!email.trim() || at < 0) {
      activeSev = "error";
      msg = !email.trim() ? "Campo obrigatório." : "Falta o símbolo @.";
      actionLabel = "Corrigir";
    } else if (!domain.includes(".") || domain.length < 3) {
      activeSev = "error";
      msg = "Falta o domínio após o @.";
      actionLabel = "Corrigir";
    } else if (/gmail|hotmail|pessoal|yahoo/i.test(domain)) {
      activeSev = "warning";
      msg = "Prefira o e-mail da equipe.";
      actionLabel = "Corrigir";
    } else {
      activeSev = "success";
      msg = "E-mail verificado!";
      actionLabel = "Trocar";
    }
  }

  const handleAction = () => {
    if (activeSev === "success") {
      inputRef.current?.focus();
      inputRef.current?.select();
      setDismissed(false);
      return;
    }
    setEmail("ana@sinal.com.br");
    setTouched(true);
    setDismissed(false);
    inputRef.current?.focus();
  };

  const horizontalPad = variation?.pad ? variation.pad.split(" ").slice(-1)[0] : "9px";

  return (
    <StageShell max={350}>
      <div
        className="w-full rounded-xl border p-4 shadow-sm"
        style={{ background: "var(--card)", borderColor: "var(--line)" }}
      >
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label htmlFor={inputId} className="text-[12px] font-semibold" style={{ color: "var(--ink)" }}>
            E-mail corporativo
          </label>
          {variation?.extraTag ? (
            <ExtraTag v={variation} />
          ) : (
            <span className="font-mo text-[9.5px]" style={{ color: "var(--muted)" }}>
              Obrigatório
            </span>
          )}
        </div>

        <input
          id={inputId}
          ref={inputRef}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setTouched(true);
            if (dismissed) setDismissed(false);
          }}
          aria-invalid={activeSev === "error"}
          aria-describedby={msgId}
          className="w-full bg-transparent px-3 py-2 text-[13px] outline-none transition"
          style={{
            color: "var(--ink)",
            background: "var(--card-subtle)",
            borderRadius: variation?.radius ?? "7px",
            border: `1.5px solid ${
              activeSev === "error"
                ? "var(--error-accent)"
                : activeSev === "success"
                  ? "var(--success-accent)"
                  : "var(--line-strong)"
            }`,
            height: "36px",
          }}
          placeholder="voce@empresa.com.br"
        />

        {/* Espaço fixo reservado: nunca empurra o restante do formulário */}
        <div className="mt-1.5 flex items-center" style={{ height: "36px" }}>
          {dismissed ? (
            <button
              type="button"
              onClick={() => setDismissed(false)}
              className="px-2 text-[10.5px] font-medium underline underline-offset-2"
              style={{ color: "var(--muted)" }}
            >
              Espaço reservado vazio · restaurar aviso
            </button>
          ) : (
            <div
              id={msgId}
              data-sev={activeSev}
              role={activeSev === "error" ? "alert" : "status"}
              className="flex w-full items-center gap-1.5 overflow-hidden"
              style={{
                height: "32px",
                background: "var(--s-bg)",
                color: "var(--s-fg)",
                borderRadius: variation?.radius ?? "6px",
                paddingLeft: horizontalPad,
                paddingRight: "4px",
              }}
            >
              <span className="shrink-0" style={{ color: "var(--s-accent)" }}>
                <SevIcon sev={activeSev} size={14} strokeWidth={2.2} />
              </span>
              <span
                className="one-line min-w-0 flex-1"
                style={{ fontSize: variation?.titleSize ?? "11.5px", fontWeight: 500, color: "var(--s-fg)" }}
                title={`${msg} ${s.body}`}
              >
                {msg}
              </span>
              <button
                type="button"
                onClick={handleAction}
                className="shrink-0 whitespace-nowrap rounded px-1 text-[11px] font-bold underline underline-offset-2 hover:no-underline"
                style={{ color: "var(--s-fg)" }}
              >
                {actionLabel}
              </button>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Ocultar mensagem inline (mantém espaço)"
                className="flex h-7 w-6 shrink-0 items-center justify-center"
                style={{ color: "var(--s-fg)" }}
              >
                <IconClose size={12} />
              </button>
            </div>
          )}
        </div>
      </div>
      <p className="mt-2 text-center text-[10.5px]" style={{ color: "var(--muted)" }}>
        Digite no campo ou clique na correção — altura constante
      </p>
    </StageShell>
  );
}

/* ------------------------------------------------------------------ */
/* 07 · Gaveta Técnica — acordeão de detalhes técnicos + retry         */
/* ------------------------------------------------------------------ */
export function Demo07({ meta, severity, variation }: DemoProps) {
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [resolved, setResolved] = useState(false);
  const retryTimer = useRef<number | null>(null);
  const uid = useId();
  const panelId = `gaveta-${uid}`;

  useEffect(() => {
    setOpen(true);
    setCopied(false);
    setRetrying(false);
    setResolved(false);
    if (retryTimer.current) window.clearTimeout(retryTimer.current);
  }, [severity]);

  useEffect(() => {
    return () => {
      if (retryTimer.current) window.clearTimeout(retryTimer.current);
    };
  }, []);

  const activeSev: Severity = resolved ? "success" : severity;
  const s = meta.states[activeSev];
  const traceText = resolved
    ? "POST /v2/charge (retry manual)\n200 OK · 312ms · idempotency-key aceita\nrecibo: rc_71c9a04 · valor debitado: confirmado"
    : s.code || "";

  const doCopy = async () => {
    const ok = await copyText(traceText);
    setCopied(ok);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const doRetry = () => {
    if (retrying) return;
    if (resolved) {
      setResolved(false);
      return;
    }
    setRetrying(true);
    retryTimer.current = window.setTimeout(() => {
      setRetrying(false);
      setResolved(true);
    }, 1100);
  };

  return (
    <StageShell max={368}>
      <div
        data-sev={activeSev}
        className="w-full overflow-hidden border"
        style={{
          background: "var(--card)",
          borderColor: "var(--s-border)",
          borderRadius: variation?.radius ?? "8px",
        }}
      >
        <div style={boxStyle(variation, { pad: "10px 12px 10px 14px", radius: "0px" })}>
          <div className="flex items-start gap-2">
            <span className="mt-0.5" style={{ color: "var(--s-accent)" }}>
              <SevIcon sev={activeSev} size={17} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <h4
                  className="font-semibold leading-tight"
                  style={{ fontSize: variation?.titleSize ?? "12.5px", color: "var(--ink)" }}
                >
                  {retrying ? "Tentando novamente…" : s.title}
                </h4>
              </div>
              <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug" style={{ color: "var(--muted)" }}>
                {s.body}
              </p>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={doRetry}
              disabled={retrying}
              className="sev-solid-btn rounded px-2.5 py-1 text-[11px] font-semibold disabled:opacity-70"
            >
              {retrying ? "Enviando…" : resolved ? "Simular falha" : "Tentar novamente"}
            </button>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls={panelId}
              className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-[11px] font-semibold underline-offset-2 hover:underline"
              style={{ color: "var(--s-fg)" }}
            >
              {open ? "Ocultar detalhes" : "Ver detalhes"}
              <span
                className="inline-flex transition-transform duration-200"
                style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
              >
                <IconChevron size={13} />
              </span>
            </button>
          </div>
        </div>

        <div
          id={panelId}
          className="grid transition-all duration-300 ease-out"
          style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <div className="px-3 pb-3">
              <div
                className="rounded-md px-2.5 py-2 text-[#dce6f2]"
                style={{ background: "#121518" }}
                role="region"
                aria-label="Detalhes técnicos do evento"
              >
                <div className="mb-1 flex items-center justify-between text-[9px] font-mono text-[#93a2b3]">
                  <span>stderr · trace</span>
                  <span className="rounded px-1 py-0.5" style={{ background: "var(--s-solid)", color: "var(--s-on-solid)" }}>
                    {resolved ? "200 OK" : s.tag}
                  </span>
                </div>
                <pre className="font-mo max-h-[78px] overflow-auto whitespace-pre-wrap break-words text-[9.8px] leading-[1.4] text-[#e4ecf5]">
                  {traceText}
                </pre>
                <div className="mt-1.5 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={doCopy}
                    className="inline-flex items-center gap-1 rounded border border-[#39424e] bg-[#1d232a] px-2 py-0.5 font-mono text-[9.5px] text-[#e4ecf5] transition hover:bg-[#2b343f]"
                  >
                    {copied ? <IconCheck size={11} /> : <IconCopy size={11} />}
                    {copied ? "Copiado!" : "Copiar trace"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StageShell>
  );
}

/* ------------------------------------------------------------------ */
/* 08 · Ampulheta — auto-dismiss pausável com anel e barra             */
/* ------------------------------------------------------------------ */
const DURATION = 8000;
const RING_C = 2 * Math.PI * 15;

export function Demo08({ meta, severity, variation, large = false, reducedMotion = false }: DemoProps) {
  const s = meta.states[severity];
  const [remaining, setRemaining] = useState(DURATION);
  const [active, setActive] = useState(large && !reducedMotion);
  const [manualPaused, setManualPaused] = useState(false);
  const [hoverPause, setHoverPause] = useState(false);
  const [expired, setExpired] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [acted, setActed] = useState(false);
  const lastTick = useRef<number>(0);

  const reset = (autoplay: boolean) => {
    setRemaining(DURATION);
    setExpired(false);
    setDismissed(false);
    setActed(false);
    setManualPaused(false);
    setActive(autoplay);
    lastTick.current = performance.now();
  };

  useEffect(() => {
    reset(large && !reducedMotion);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [severity]);

  const ticking = active && !manualPaused && !hoverPause && !expired && !dismissed && !acted;

  useEffect(() => {
    if (!ticking) {
      lastTick.current = performance.now();
      return;
    }
    lastTick.current = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = now - lastTick.current;
      lastTick.current = now;
      setRemaining((r) => {
        const next = r - dt;
        if (next <= 0) {
          setExpired(true);
          setActive(false);
          return 0;
        }
        return next;
      });
    }, 50);
    return () => window.clearInterval(id);
  }, [ticking]);

  if (dismissed) return <RestoreSlot onRestore={() => reset(false)} hint="Dispensado manualmente" />;

  if (expired) {
    return (
      <div
        className="flex w-full max-w-[320px] flex-col items-center rounded-xl border border-dashed px-4 py-5 text-center"
        style={{ borderColor: "var(--line-strong)", background: "var(--card-subtle)" }}
        role="status"
      >
        <p className="font-ed italic text-[19px]" style={{ color: "var(--ink)" }}>
          Aviso recolhido pelo tempo.
        </p>
        <p className="mt-1 text-[11.5px]" style={{ color: "var(--muted)" }}>
          O auto-dismiss terminou após 8 segundos úteis.
        </p>
        <button
          type="button"
          onClick={() => reset(true)}
          className="mt-3 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold"
          style={{ background: "var(--ink)", color: "var(--card)" }}
        >
          Reiniciar ciclo de 8s
        </button>
      </div>
    );
  }

  const frac = Math.max(0, remaining / DURATION);
  const secs = (remaining / 1000).toFixed(1).replace(".", ",");

  const statusLabel = acted
    ? "Ação feita · ciclo parado"
    : hoverPause && (active || remaining < DURATION)
      ? "Pausado no hover/foco"
      : manualPaused
        ? "Pausado manualmente"
        : active
          ? "Sumindo em…"
          : "Pronto · clique em Rodar 8s";

  return (
    <StageShell max={358}>
      <div
        data-sev={severity}
        className="w-full overflow-hidden border transition-shadow"
        style={{
          background: "var(--s-bg)",
          borderColor: "var(--s-border)",
          borderRadius: variation?.radius ?? "14px",
          boxShadow: "0 12px 28px -20px rgba(20,18,15,0.35)",
        }}
        onMouseEnter={() => setHoverPause(true)}
        onMouseLeave={() => setHoverPause(false)}
        onFocusCapture={() => setHoverPause(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setHoverPause(false);
        }}
        role="status"
      >
        <div style={boxStyle(variation, { pad: "12px 13px 11px", radius: "0px" })}>
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
                <circle cx="20" cy="20" r="15" fill="none" stroke="var(--s-border)" strokeWidth="3" />
                <circle
                  cx="20"
                  cy="20"
                  r="15"
                  fill="none"
                  stroke="var(--s-accent)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={RING_C}
                  strokeDashoffset={RING_C * (1 - frac)}
                />
              </svg>
              <span style={{ color: "var(--s-fg)" }}>
                <SevIcon sev={severity} size={16} />
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h4
                className="font-semibold leading-tight"
                style={{ fontSize: variation?.titleSize ?? "13px", color: "var(--s-fg)" }}
              >
                {s.title}
              </h4>
              <p className="font-mo mt-0.5 text-[10px]" style={{ color: "var(--s-body)" }}>
                {statusLabel} {active && !acted ? secs + "s" : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!active && remaining === DURATION) {
                  setActive(true);
                  setManualPaused(false);
                } else {
                  setManualPaused((m) => !m);
                  setActive(true);
                }
              }}
              aria-label={ticking ? "Pausar tempo restante" : "Reproduzir contagem regressiva"}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition hover:bg-black/5 dark:hover:bg-white/10"
              style={{ borderColor: "var(--s-border)", color: "var(--s-fg)" }}
            >
              {ticking ? <IconPause size={14} /> : <IconPlay size={14} />}
            </button>

            <button
              type="button"
              onClick={() => {
                setDismissed(true);
                setActive(false);
              }}
              aria-label="Fechar aviso agora"
              className="flex h-8 w-6 shrink-0 items-center justify-center"
              style={{ color: "var(--s-fg)" }}
            >
              <IconClose size={13} />
            </button>
          </div>

          <p className="mt-2 text-[11.5px] leading-snug" style={{ color: "var(--s-body)" }}>
            {s.body}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setActed(true);
                setActive(false);
              }}
              className="sev-solid-btn rounded-md px-2.5 py-1 text-[11px] font-semibold"
            >
              {acted ? "Resolvido ✓" : s.action}
            </button>
            <button
              type="button"
              onClick={() => reset(true)}
              className="text-[11px] font-semibold underline underline-offset-2"
              style={{ color: "var(--s-fg)" }}
            >
              {remaining < DURATION ? "Reiniciar 8s" : "Rodar 8s ▶"}
            </button>
          </div>
        </div>

        {/* Barra de progresso linear na base */}
        <div className="h-[4px] w-full" style={{ background: "var(--s-border)" }} aria-hidden="true">
          <div
            className="h-full"
            style={{
              width: `${frac * 100}%`,
              background: "var(--s-accent)",
            }}
          />
        </div>
      </div>
    </StageShell>
  );
}

/* ------------------------------------------------------------------ */
/* 09 · Grito de Tinta — Neo-brutalista                                */
/* ------------------------------------------------------------------ */
const BRUTAL_BG: Record<Severity, string> = {
  info: "#8FD8F8",
  success: "#7CE8A8",
  warning: "#FFD338",
  error: "#FF6B4A",
};

const STAMPS: Record<Severity, string> = {
  info: "VISTO!",
  success: "APROVADO!",
  warning: "LIDO E VISTO",
  error: "RESOLVIDO!",
};

export function Demo09({ meta, severity, variation }: DemoProps) {
  const s = meta.states[severity];
  const [dismissed, setDismissed] = useState(false);
  const [stamped, setStamped] = useState(false);
  const bg = BRUTAL_BG[severity];

  useEffect(() => {
    setDismissed(false);
    setStamped(false);
  }, [severity]);

  if (dismissed) return <RestoreSlot onRestore={() => setDismissed(false)} hint="Cartaz retirado do mural" />;

  return (
    <StageShell max={352}>
      <div
        className="w-full brutal-shadow relative flex overflow-hidden border-[3px] border-[#151310]"
        style={{
          background: bg,
          color: "#151310",
          borderRadius: variation?.radius ?? "0px",
          marginRight: "8px",
          marginBottom: "8px",
        }}
        role={severity === "error" || severity === "warning" ? "alert" : "status"}
      >
        {/* Faixa lateral industrial */}
        <div
          className="w-7 shrink-0 border-r-[3px] border-[#151310]"
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg, #151310 0 7px, ${bg} 7px 14px)`,
          }}
          aria-hidden="true"
        />

        <div className="relative min-w-0 flex-1" style={{ padding: variation?.pad ?? "12px 13px" }}>
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mo inline-block border-2 border-[#151310] px-2 py-0.5 text-[10px] font-black tracking-widest uppercase"
              style={{ background: "#151310", color: bg, transform: "rotate(-3deg)" }}
            >
              {s.tag}
            </span>
            <span className="text-[#151310]">
              <SevIcon sev={severity} size={22} strokeWidth={2.6} />
            </span>
          </div>

          <h4
            className="mt-1.5 font-black uppercase leading-[0.95] tracking-[-0.04em]"
            style={{ fontSize: variation?.titleSize ?? "27px", color: "#151310" }}
          >
            {s.title}
          </h4>
          <p className="mt-1.5 text-[12px] font-bold leading-[1.35]" style={{ color: "#151310" }}>
            {stamped ? "Carimbado! Pode seguir — nada passou batido por aqui." : s.body}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setStamped((v) => !v)}
              className="brutal-btn px-3 py-1.5 text-[12px] font-black uppercase tracking-wide"
              style={{ background: "#151310", color: "#ffffff", borderRadius: variation?.radius ?? "0px" }}
            >
              {stamped ? "Tirar carimbo" : s.action}
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dispensar cartaz brutalista"
              className="brutal-btn flex h-8 w-8 items-center justify-center"
              style={{ background: "#ffffff", color: "#151310", borderRadius: variation?.radius ?? "0px" }}
            >
              <IconClose size={15} />
            </button>
          </div>

          {stamped && (
            <div
              className="stamp-in pointer-events-none absolute right-2 top-9 border-[4px] border-double px-2 py-1 font-black uppercase tracking-wider"
              style={{
                borderColor: "#151310",
                color: "#151310",
                background: "rgba(255,255,255,0.86)",
                fontSize: "16px",
              }}
              aria-hidden="true"
            >
              {STAMPS[severity]}
            </div>
          )}
        </div>
      </div>
    </StageShell>
  );
}

/* ------------------------------------------------------------------ */
/* 10 · Farol AAA — 21:1 contraste, silhuetas distintas e foco real    */
/* ------------------------------------------------------------------ */
export function Demo10({ meta, severity, variation }: DemoProps) {
  const s = meta.states[severity];
  const primaryRef = useRef<HTMLButtonElement>(null);
  const [focusDemo, setFocusDemo] = useState(false);
  const [ack, setAck] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setFocusDemo(false);
    setAck(false);
  }, [severity]);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const runFocusDemo = () => {
    setFocusDemo(true);
    primaryRef.current?.focus();
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFocusDemo(false), 3000);
  };

  return (
    <StageShell max={356}>
      <div
        data-sev={severity}
        className="aaa-surface w-full"
        style={boxStyle(variation, { pad: "12px 14px", radius: "0px" })}
        role={severity === "error" ? "alert" : "region"}
        aria-label={`${s.tag}: ${s.title}`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AaaShape sev={severity} size={32} />
            <span
              className="font-mo px-2 py-1 text-[10px] font-bold tracking-[0.12em]"
              style={{
                background: "var(--aaa-fg)",
                color: "var(--aaa-bg)",
                borderRadius: variation?.radius ?? "2px",
              }}
            >
              {s.tag}
            </span>
          </div>
          <span className="font-mo border-2 px-1.5 py-0.5 text-[9.5px] font-bold">21:1 AAA</span>
        </div>

        <h4
          className="mt-2 font-extrabold leading-[1.2]"
          style={{ fontSize: variation?.titleSize ?? "14.5px", color: "var(--aaa-fg)" }}
        >
          {ack ? "Confirmado. Registro gravado com protocolo." : s.title}
        </h4>
        <p className="mt-1 text-[12px] font-medium leading-[1.4]" style={{ color: "var(--aaa-fg)" }}>
          {s.body}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            ref={primaryRef}
            type="button"
            onClick={() => setAck((a) => !a)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-[12px] font-bold ${focusDemo ? "aaa-focus-demo" : ""}`}
            style={{
              background: "var(--aaa-fg)",
              color: "var(--aaa-bg)",
              borderRadius: variation?.radius ?? "3px",
              minHeight: "40px",
            }}
          >
            {ack ? <IconCheck size={14} /> : <IconArrowRight size={14} />}
            {ack ? "Confirmado" : s.action}
          </button>
          <button
            type="button"
            onClick={runFocusDemo}
            className="px-2.5 py-2 text-[12px] font-bold underline underline-offset-4"
            style={{
              color: "var(--aaa-fg)",
              border: "2px solid currentColor",
              borderRadius: variation?.radius ?? "3px",
              minHeight: "40px",
            }}
          >
            Testar foco
          </button>
        </div>
      </div>
      <p className="mt-1.5 text-center font-mo text-[9.5px]" style={{ color: "var(--muted)" }} aria-live="polite">
        {focusDemo ? "Anel de foco de 4px visível agora" : "Círculo · escudo · triângulo · octógono"}
      </p>
    </StageShell>
  );
}
