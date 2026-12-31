import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Severity } from "../types";
import { IconArrowRight, IconPause, IconPlay, IconPlus, IconRefresh, SevIcon } from "./Icons";

interface Props {
  reducedMotion: boolean;
  onFireLive: (sev: Severity) => void;
  onExploreWall: () => void;
  onGoRules: () => void;
}

interface Piece {
  kind: "banner" | "toast" | "note" | "brutal" | "inline";
  sev: Severity;
  title: string;
  sub: string;
  rot: number;
  stamp: number;
}

const ROTS = [-1.6, 1.8, -1.1, 2.1, 0.8, -2.2, 1.4];

function makePiece(kind: Piece["kind"], sev: Severity, n: number): Piece {
  const titles: Record<Piece["kind"], Record<Severity, [string, string]>> = {
    banner: {
      info: ["Modo claro ou escuro à sua escolha", "Preferência guardada neste dispositivo"],
      success: ["Todos os sistemas operando", "Última verificação há 12 segundos"],
      warning: ["Pico de tráfego detectado", "Cache automático absorvendo a demanda"],
      error: ["Pagamento não confirmado", "Tente outro cartão ou fale com o banco"],
    },
    toast: {
      info: ["Link copiado", "Pronto para compartilhar"],
      success: ["Projeto salvo", "Sincronizado na nuvem"],
      warning: ["Bateria em 14%", "Modo economia sugerido"],
      error: ["Falha ao exportar", "Tentar novamente"],
    },
    note: {
      info: ["Dica de tipografia", "Use contraste, não tamanho."],
      success: ["Edição fechada!", "Pronto para ir à prensa."],
      warning: ["Olhe a margem", "Faltam 8px de respiro."],
      error: ["Arquivo corrompido", "Recupere a versão 12."],
    },
    brutal: {
      info: ["OLHA LÁ!", "Nova feature na área."],
      success: ["DEU BOM.", "Sem erros na build."],
      warning: ["CALMA AÍ.", "Confere antes de apagar."],
      error: ["DEU RUIM.", "Sem pânico: retry!"],
    },
    inline: {
      info: ["Use seu e-mail corporativo.", "info@"],
      success: ["Domínio confirmado.", "OK 200"],
      warning: ["Limite de 2,5 MB por anexo.", "2,4MB"],
      error: ["Senha muito curta.", "ERR 8+"],
    },
  };
  const [title, sub] = titles[kind][sev];
  return { kind, sev, title, sub, rot: ROTS[n % ROTS.length], stamp: Date.now() + n };
}

function initialPieces(): (Piece | null)[] {
  return [
    makePiece("banner", "info", 0),
    makePiece("toast", "success", 1),
    makePiece("note", "info", 2),
    makePiece("brutal", "warning", 3),
    makePiece("inline", "error", 4),
  ];
}

const NEXT_KIND: Record<number, Piece["kind"][]> = {
  0: ["banner", "banner"],
  1: ["toast", "inline", "toast"],
  2: ["note", "inline", "toast"],
  3: ["brutal", "toast", "brutal"],
  4: ["inline", "note", "toast"],
};
const NEXT_SEV: Severity[] = ["info", "success", "warning", "error"];

function MiniPiece({ piece, onDismiss }: { piece: Piece; onDismiss: () => void }) {
  const { sev, kind, title, sub, rot } = piece;

  if (kind === "brutal") {
    const bg = sev === "info" ? "#8FD8F8" : sev === "success" ? "#7CE8A8" : sev === "warning" ? "#FFD338" : "#FF6B4A";
    return (
      <div
        className="flex h-full w-full items-center justify-between border-2 border-[#151310] px-3 py-2"
        style={{
          background: bg,
          color: "#151310",
          transform: `rotate(${rot}deg)`,
          boxShadow: "3px 3px 0 #151310",
        }}
      >
        <div>
          <p className="text-[15px] font-black uppercase leading-none tracking-tight">{title}</p>
          <p className="mt-1 text-[10.5px] font-bold">{sub}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={`Dispensar ${title}`}
          className="flex h-6 w-6 items-center justify-center border-2 border-[#151310] bg-white text-xs font-black text-[#151310]"
        >
          ×
        </button>
      </div>
    );
  }

  if (kind === "banner") {
    return (
      <div
        data-sev={sev}
        className="flex h-full w-full items-center gap-3 px-3.5 py-2 shadow-sm"
        style={{
          background: "var(--s-bg)",
          color: "var(--s-fg)",
          borderLeft: "4px solid var(--s-accent)",
          transform: `rotate(${rot * 0.35}deg)`,
        }}
      >
        <SevIcon sev={sev} size={19} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12.5px] font-semibold">{title}</p>
          <p className="truncate text-[11px]" style={{ color: "var(--s-body)" }}>
            {sub}
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={`Fechar banner ${title}`}
          className="rounded px-2 py-1 text-[11px] font-bold underline underline-offset-2"
          style={{ color: "var(--s-fg)" }}
        >
          Ocultar
        </button>
      </div>
    );
  }

  if (kind === "note") {
    const em = sev === "info" ? "🪴" : sev === "success" ? "🎉" : sev === "warning" ? "🧭" : "🧱";
    return (
      <div
        className="flex h-full w-full items-start gap-2.5 rounded-xl px-3 py-2.5 shadow-sm"
        style={{
          background: "var(--card)",
          border: "1px solid var(--line)",
          transform: `rotate(${rot}deg)`,
        }}
        data-sev={sev}
      >
        <span className="text-xl" aria-hidden="true">
          {em}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-ed text-[14px] italic leading-tight" style={{ color: "var(--ink)" }}>
            {title}
          </p>
          <p className="font-ed mt-0.5 text-[12px]" style={{ color: "var(--ink-soft)" }}>
            {sub}
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={`Dispensar nota ${title}`}
          className="text-xs font-bold"
          style={{ color: "var(--muted)" }}
        >
          ×
        </button>
      </div>
    );
  }

  if (kind === "inline") {
    return (
      <div
        data-sev={sev}
        className="flex h-full w-full items-center gap-2 rounded-md px-2.5 py-2"
        style={{
          background: "var(--s-bg)",
          color: "var(--s-fg)",
          border: "1px solid var(--s-border)",
          transform: `rotate(${rot * 0.5}deg)`,
        }}
      >
        <SevIcon sev={sev} size={14} />
        <span className="one-line flex-1 text-[11.5px] font-medium">{title}</span>
        <span className="font-mo text-[9px] font-bold">{sub}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={`Fechar aviso ${title}`}
          className="px-1 text-xs"
          style={{ color: "var(--s-fg)" }}
        >
          ×
        </button>
      </div>
    );
  }

  return (
    <div
      data-sev={sev}
      className="flex h-full w-full items-center gap-2.5 rounded-xl px-3 py-2.5"
      style={{
        background: "var(--card)",
        color: "var(--ink)",
        border: "1px solid var(--line)",
        transform: `rotate(${rot * 0.8}deg)`,
        boxShadow: "0 14px 26px -18px rgba(20,18,15,0.4)",
      }}
    >
      <span style={{ color: "var(--s-accent)" }}>
        <SevIcon sev={sev} size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12.5px] font-semibold">{title}</p>
        <p className="truncate text-[10.5px]" style={{ color: "var(--muted)" }}>
          {sub}
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={`Dispensar toast ${title}`}
        className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[var(--line)]"
        style={{ color: "var(--muted)" }}
      >
        ×
      </button>
    </div>
  );
}

export function Hero({ reducedMotion, onFireLive, onExploreWall, onGoRules }: Props) {
  const [mounted, setMounted] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [pieces, setPieces] = useState<(Piece | null)[]>(initialPieces);
  const [flowPaused, setFlowPaused] = useState(reducedMotion);
  const [liveCount, setLiveCount] = useState(0);
  const cursor = useRef(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (reducedMotion) setFlowPaused(true);
  }, [reducedMotion]);

  useEffect(() => {
    if (flowPaused) return;
    const id = window.setInterval(() => {
      const slot = cursor.current % 5;
      cursor.current += 1;
      setPieces((prev) => {
        const next = [...prev];
        const kinds = NEXT_KIND[slot];
        const kind = slot === 0 ? "banner" : kinds[(cursor.current + slot) % kinds.length];
        const sev = NEXT_SEV[(cursor.current + slot * 2) % 4];
        next[slot] = makePiece(kind, sev, cursor.current * 3 + slot);
        return next;
      });
    }, 2700);
    return () => window.clearInterval(id);
  }, [flowPaused]);

  const fireLive = () => {
    setLiveCount((n) => n + 1);
    const sev = NEXT_SEV[liveCount % 4];
    onFireLive(sev);
    setPieces((prev) => {
      const next = [...prev];
      const slot = liveCount % 4 + 1;
      next[slot] = makePiece(slot === 3 ? "brutal" : "toast", sev, liveCount + 7);
      return next;
    });
  };

  const sliceDefs = [
    { clip: "inset(0% 0 75% 0)", sx: "-110px", sr: "-3deg" },
    { clip: "inset(25% 0 50% 0)", sx: "135px", sr: "2.4deg" },
    { clip: "inset(50% 0 25% 0)", sx: "-95px", sr: "-2deg" },
    { clip: "inset(75% 0 0% 0)", sx: "115px", sr: "2.6deg" },
  ];

  const linesMarkup = (
    <>
      <span className="block">Sinais,</span>
      <span className="block italic">não ruído.</span>
    </>
  );

  return (
    <section className="proof-bg relative overflow-hidden border-b" style={{ borderColor: "var(--line)" }} aria-labelledby="hero-title">
      <div className="mx-auto max-w-[1480px] px-5 pt-10 pb-14 sm:px-8 lg:pt-14 lg:pb-20">
        {/* Linha editorial de registro */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3" style={{ borderColor: "var(--line-strong)" }}>
          <p className="font-mo text-[10.5px] font-semibold uppercase tracking-[0.22em]" style={{ color: "var(--ink-soft)" }}>
            Prova de impressão Nº 01 · Alertas, banners, callouts &amp; toasts
          </p>
          <p className="font-mo text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--terra-ink)" }}>
            Papel · Tinta · Ardósia · 100% offline
          </p>
        </div>

        <div className="mt-8 grid items-center gap-12 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Coluna da manchete fatiada */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold"
                style={{ background: "var(--terra-soft)", color: "var(--terra-ink)" }}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: "var(--terra)" }} />
                Coleção autoral · 14 designs
              </span>
              <button
                type="button"
                onClick={() => {
                  setReplayKey((k) => k + 1);
                  setMounted(true);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-medium underline-offset-4 hover:underline"
                style={{ color: "var(--muted)" }}
              >
                <IconRefresh size={12} />
                {reducedMotion ? "Movimento reduzido ativo" : "Remontar manchete"}
              </button>
            </div>

            {reducedMotion ? (
              <h1
                id="hero-title"
                className="font-ed font-normal tracking-[-0.04em]"
                style={{ fontSize: "clamp(3.6rem, 7.2vw, 7.4rem)", lineHeight: 0.95, color: "var(--terra)" }}
              >
                {linesMarkup}
              </h1>
            ) : (
              <h1
                id="hero-title"
                aria-label="Sinais, não ruído."
                className={`slice-stage font-ed tracking-[-0.04em] ${mounted ? "slice-ready" : ""}`}
                style={{ fontSize: "clamp(3.6rem, 7.2vw, 7.4rem)", lineHeight: 0.95, color: "var(--terra)" }}
                key={replayKey}
              >
                <span className="block" style={{ visibility: "hidden" }} aria-hidden="true">
                  {linesMarkup}
                </span>
                {sliceDefs.map((s, i) => (
                  <span
                    key={i}
                    className="slice-layer font-ed"
                    aria-hidden="true"
                    style={
                      {
                        clipPath: s.clip,
                        WebkitClipPath: s.clip,
                        "--sx": s.sx,
                        "--sr": s.sr,
                      } as CSSProperties
                    }
                  >
                    {linesMarkup}
                  </span>
                ))}
              </h1>
            )}

            <p className="mt-6 max-w-xl text-[16px] leading-[1.65] sm:text-[17px]" style={{ color: "var(--ink-soft)" }}>
              Quatorze arquiteturas visuais radicalmente diferentes para comunicar{" "}
              <strong style={{ color: "var(--ink)" }}>informação, sucesso, atenção e erro</strong> — cada uma com
              anatomia, ritmo e gesto próprios, testáveis aqui mesmo, sem tocar em rede nenhuma.
            </p>

            {/* Os quatro estados inequívocos */}
            <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Os quatro estados comunicados">
              {(
                [
                  ["info", "Informação", "Neutralidade clara"],
                  ["success", "Sucesso", "Tarefa cumprida"],
                  ["warning", "Atenção", "Risco reversível"],
                  ["error", "Erro", "Falha que importa"],
                ] as [Severity, string, string][]
              ).map(([sv, label]) => (
                <span
                  key={sv}
                  data-sev={sv}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold"
                  style={{
                    background: "var(--s-bg)",
                    color: "var(--s-fg)",
                    border: "1px solid var(--s-border)",
                  }}
                >
                  <SevIcon sev={sv} size={14} />
                  {label}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={fireLive}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold shadow-md transition hover:-translate-y-0.5 active:translate-y-0"
                style={{ background: "var(--terra)", color: "var(--on-terra)" }}
              >
                <IconPlus size={17} />
                Disparar ao vivo
              </button>
              <button
                type="button"
                onClick={onExploreWall}
                className="inline-flex items-center gap-2 rounded-full border-2 px-5 py-3 text-[14px] font-semibold transition hover:bg-[var(--line)]"
                style={{ borderColor: "var(--ink)", color: "var(--ink)" }}
              >
                Explorar os 14 cartazes
                <IconArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={onGoRules}
                className="px-2 py-2 text-[13px] font-semibold underline underline-offset-4"
                style={{ color: "var(--terra-ink)" }}
              >
                Ler o livro de regras →
              </button>
            </div>
            {liveCount > 0 && (
              <p className="mt-3 font-mo text-[11px]" style={{ color: "var(--terra-ink)" }} aria-live="polite">
                ✦ Você já disparou {liveCount} {liveCount === 1 ? "notificação real" : "notificações reais"} na pilha do canto inferior.
              </p>
            )}
          </div>

          {/* Mosaico vivo */}
          <div className="lg:col-span-5">
            <div
              className="relative rounded-2xl border p-4 shadow-lg sm:p-5"
              style={{ background: "var(--paper-deep)", borderColor: "var(--line-strong)" }}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      background: flowPaused || reducedMotion ? "var(--muted)" : "var(--success-accent, #237148)",
                    }}
                    aria-hidden="true"
                  />
                  <span className="font-mo text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: "var(--ink)" }}>
                    Mosaico vivo
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setFlowPaused((p) => !p)}
                  aria-pressed={!flowPaused}
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold"
                  style={{ borderColor: "var(--line-strong)", background: "var(--card)", color: "var(--ink)" }}
                >
                  {flowPaused ? <IconPlay size={11} /> : <IconPause size={11} />}
                  {flowPaused ? "Deixar chegar" : "Pausar fluxo"}
                </button>
              </div>

              {/* aria-live="off": o mosaico automático não interrompe leitores de tela */}
              <div className="grid grid-cols-2 gap-3" aria-live="off">
                <div className="col-span-2 h-[74px]">
                  {pieces[0] && (
                    <div key={`s0-${pieces[0].stamp}`} className="h-full w-full paper-enter">
                      <MiniPiece piece={pieces[0]} onDismiss={() => setPieces((p) => [null, p[1], p[2], p[3], p[4]])} />
                    </div>
                  )}
                </div>
                {[1, 2, 3, 4].map((idx) => (
                  <div key={idx} className="h-[112px]">
                    {pieces[idx] ? (
                      <div key={`s${idx}-${pieces[idx]!.stamp}`} className="h-full w-full paper-enter">
                        <MiniPiece
                          piece={pieces[idx]!}
                          onDismiss={() => setPieces((p) => p.map((it, i) => (i === idx ? null : it)))}
                        />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          const kind = idx === 1 ? "toast" : idx === 2 ? "note" : idx === 3 ? "brutal" : "inline";
                          const sev = NEXT_SEV[idx % 4];
                          setPieces((p) => p.map((it, i) => (i === idx ? makePiece(kind, sev, idx + Date.now()) : it)));
                        }}
                        className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-dashed text-[11px] font-medium transition hover:bg-[var(--card)]"
                        style={{ borderColor: "var(--line-strong)", color: "var(--muted)" }}
                      >
                        <span className="text-base">＋</span>
                        Invocar peça
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-3 text-[11px] leading-snug" style={{ color: "var(--ink-soft)" }}>
                {flowPaused
                  ? "Fluxo pausado — clique em “Deixar chegar” para receber avisos sozinhos."
                  : "Chegam sozinhos e vão embora sozinhos. Você também pode dispensar qualquer peça."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
