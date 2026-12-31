import { useEffect, useState } from "react";
import type { Severity } from "../types";
import { SEVERITIES } from "../data/designs";
import { contrastRatio, formatRatio } from "../utils/color";
import { copyText, downloadOfflineGallery } from "../utils/clipboard";
import { AaaShape, IconCheck, IconClose, IconDownload, IconPlay, SevIcon } from "./Icons";

interface Props {
  theme: "light" | "dark";
  reducedMotion: boolean;
  osReduced: boolean;
  onToggleReducedMotion: () => void;
}

const STATE_GUIDE: Record<Severity, { use: string; role: string }> = {
  info: { use: "Contexto neutro, orientação, mudança de formato ou aviso informativo.", role: 'role="status" · polite' },
  success: { use: "Prova de que uma ação do usuário foi concluída como esperado.", role: 'role="status" · polite' },
  warning: { use: "Risco potencial ainda reversível: revisar antes de seguir.", role: 'role="status" · polite' },
  error: { use: "Falha que bloqueia progresso ou exige correção objetiva agora.", role: 'role="alert" · assertive' },
};

const MOVES = [
  { id: "paper", label: "Papel macio", dur: 380, ease: "cubic-bezier(0.22, 1, 0.36, 1)", desc: "380ms · chegada editorial" },
  { id: "carbon", label: "Prumo Carbon", dur: 120, ease: "linear", desc: "120ms · resposta técnica seca" },
  { id: "lift", label: "Órbita Linear", dur: 220, ease: "cubic-bezier(0.16, 1, 0.3, 1)", desc: "220ms · microgesto preciso" },
];

export function Rulebook({ theme, reducedMotion, osReduced, onToggleReducedMotion }: Props) {
  const [hexes, setHexes] = useState<Record<string, string>>({});
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [moveIdx, setMoveIdx] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    const names: string[] = [];
    (["info", "success", "warning", "error"] as Severity[]).forEach((s) => {
      ["bg", "fg", "body", "accent", "solid"].forEach((part) => names.push(`${s}-${part}`));
    });
    names.push("paper", "ink", "terra");
    const out: Record<string, string> = {};
    names.forEach((n) => {
      out[n] = cs.getPropertyValue(`--${n}`).trim();
    });
    setHexes(out);
  }, [theme]);

  const copyHex = async (name: string) => {
    const hex = hexes[name];
    if (!hex) return;
    const ok = await copyText(hex.toUpperCase());
    if (ok) {
      setCopiedHex(name);
      window.setTimeout(() => setCopiedHex(null), 1500);
    }
  };

  const currentMove = MOVES[moveIdx];

  const handleDownloadAll = () => {
    downloadOfflineGallery();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <section id="regras" aria-labelledby="regras-title" className="relative">
      {/* Corte diagonal terracota */}
      <div
        className="slash-top px-5 pt-28 pb-16 sm:px-8 md:pt-44 md:pb-24"
        style={{ background: "var(--terra)", color: "var(--on-terra)" }}
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mo text-[11px] font-bold uppercase tracking-[0.24em] opacity-90">
              Caderno II · Manual de uso
            </span>
            <span className="font-mo text-[11px] uppercase tracking-[0.2em] opacity-85">Páginas 14–17</span>
          </div>
          <h2
            id="regras-title"
            className="font-ed mt-4 text-5xl leading-[0.98] tracking-[-0.03em] sm:text-7xl"
          >
            Livro de <span className="italic">regras</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: "var(--on-terra)", opacity: 0.95 }}>
            Catorze personalidades diferentes, uma mesma ética: estado claro sem depender só de cor, contraste que
            sobrevive ao mundo real e movimento que explica de onde a mensagem veio.
          </p>
        </div>
      </div>

      {/* Folhas abertas do livro */}
      <div className="mx-auto max-w-[1320px] space-y-10 px-5 pb-20 sm:px-8 lg:pt-4">
        {/* Página 14 — Os 4 estados */}
        <section
          className="rounded-2xl border p-5 sm:p-8"
          style={{ background: "var(--card)", borderColor: "var(--line)", boxShadow: "var(--shadow-paper)" }}
          aria-labelledby="rb-estados"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-4" style={{ borderColor: "var(--line)" }}>
            <div>
              <p className="font-mo text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--terra-ink)" }}>
                Pág. 14 · Fundamentos
              </p>
              <h3 id="rb-estados" className="font-ed mt-1 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ink)" }}>
                Quatro estados, zero confusão
              </h3>
            </div>
            <span className="font-mo text-xs" style={{ color: "var(--muted)" }}>
              Tema atual: {theme === "light" ? "Claro (papel)" : "Escuro (tinta)"} · hex reais abaixo
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {SEVERITIES.map((item) => {
              const s = item.id;
              const bg = hexes[`${s}-bg`] || "";
              const fg = hexes[`${s}-fg`] || "";
              const ratioText = bg && fg ? formatRatio(fg, bg) : "…";
              const ratioVal = bg && fg ? contrastRatio(fg, bg) : 0;
              const guide = STATE_GUIDE[s];

              return (
                <article
                  key={s}
                  data-sev={s}
                  className="flex flex-col overflow-hidden rounded-xl border"
                  style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
                >
                  {/* Amostra real da combinação fundo + texto */}
                  <div className="p-4" style={{ background: "var(--s-bg)", color: "var(--s-fg)" }}>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-full"
                        style={{ background: "var(--s-solid)", color: "var(--s-on-solid)" }}
                      >
                        <SevIcon sev={s} size={20} />
                      </span>
                      <span
                        className="font-mo rounded px-2 py-1 text-[10px] font-bold"
                        style={{ background: "var(--s-solid)", color: "var(--s-on-solid)" }}
                      >
                        {ratioVal ? ratioText : ""}
                      </span>
                    </div>
                    <p className="mt-3 text-[15px] font-bold">{item.label}</p>
                    <p className="mt-1 text-[12px] leading-snug" style={{ color: "var(--s-body)" }}>
                      {s === "info" && "Leitura tranquila, sem cobrar ação."}
                      {s === "success" && "Tarefa concluída e verificada."}
                      {s === "warning" && "Confira antes de avançar."}
                      {s === "error" && "Ação necessária para continuar."}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="text-xs leading-relaxed" style={{ color: "var(--ink)" }}>
                        {guide.use}
                      </p>
                      <p className="font-mo mt-2 text-[10px] font-semibold" style={{ color: "var(--muted)" }}>
                        {guide.role}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold" style={{ color: "var(--terra-ink)" }}>
                        {ratioVal >= 7 ? "Passa WCAG AAA (≥7:1)" : ratioVal >= 4.5 ? "Passa WCAG AA" : "Par gráfico"}
                      </p>
                    </div>

                    {/* Hex clicáveis */}
                    <div className="mt-3 space-y-1.5">
                      {(
                        [
                          ["bg", `-${"bg"}`, "Fundo"],
                          ["fg", "-fg", "Tinta"],
                          ["accent", "-accent", "Acento"],
                        ] as const
                      ).map(([key, suffix, label]) => {
                        const token = `${s}${suffix}`;
                        const val = (hexes[token] || "").toUpperCase();
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => copyHex(token)}
                            className="flex w-full items-center justify-between rounded-md border px-2 py-1.5 text-left transition hover:bg-[var(--line)]"
                            style={{ borderColor: "var(--line)", background: "var(--card-subtle)" }}
                            title={`Copiar ${label.toLowerCase()}`}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className="h-3.5 w-3.5 rounded-sm border"
                                style={{ background: val, borderColor: "var(--line-strong)" }}
                                aria-hidden="true"
                              />
                              <span className="text-[11px] font-medium" style={{ color: "var(--ink)" }}>
                                {label}
                              </span>
                            </span>
                            <span className="font-mo text-[10.5px] font-bold" style={{ color: copiedHex === token ? "var(--terra-ink)" : "var(--ink-soft)" }}>
                              {copiedHex === token ? "Copiado!" : val || "…"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Silhuetas distintas para nunca depender só da cor */}
          <div
            className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4"
            style={{ borderColor: "var(--line)", background: "var(--card-subtle)" }}
          >
            <p className="max-w-md text-xs leading-relaxed" style={{ color: "var(--ink)" }}>
              <strong>Regra nº 1 — a cor nunca vai sozinha:</strong> como no cartaz Farol AAA, dê silhueta própria ao
              ícone e sempre escreva a natureza do aviso.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {SEVERITIES.map((item) => (
                <div key={item.id} className="aaa-surface flex items-center gap-2 rounded px-2.5 py-1.5" style={{ borderWidth: "1.5px" }}>
                  <AaaShape sev={item.id} size={22} />
                  <span className="font-mo text-[10px] font-bold">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Página 15 — Tipografia e escala */}
        <div className="grid gap-8 lg:grid-cols-12">
          <section
            className="rounded-2xl border p-5 sm:p-7 lg:col-span-7"
            style={{ background: "var(--card)", borderColor: "var(--line)", boxShadow: "var(--shadow-paper)" }}
            aria-labelledby="rb-tipo"
          >
            <p className="font-mo text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--terra-ink)" }}>
              Pág. 15 · Voz &amp; hierarquia
            </p>
            <h3 id="rb-tipo" className="font-ed mt-1 text-3xl font-bold" style={{ color: "var(--ink)" }}>
              Tipografia de sistema, peso editorial
            </h3>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>
              Nenhuma fonte baixada da internet. Serifa de livro para editorial, sans nativa para interface e monoespaçada para prova técnica.
            </p>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl border p-4" style={{ borderColor: "var(--line)", background: "var(--card-subtle)" }}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-ed italic text-3xl leading-none" style={{ color: "var(--ink)" }}>
                    “Uma nota sobre esta edição.”
                  </p>
                  <span className="font-mo text-[10px]" style={{ color: "var(--muted)" }}>
                    Georgia / Iowan · itálica 22–48px
                  </span>
                </div>
              </div>
              <div className="rounded-xl border p-4" style={{ borderColor: "var(--line)", background: "var(--card-subtle)" }}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[17px] font-semibold tracking-tight" style={{ color: "var(--ink)" }}>
                    Arquivo exportado com sucesso — corpo 12–14px
                  </p>
                  <span className="font-mo text-[10px]" style={{ color: "var(--muted)" }}>
                    system-ui · line-height 1.45
                  </span>
                </div>
              </div>
              <div className="rounded-xl border p-4" style={{ borderColor: "var(--line)", background: "var(--card-subtle)" }}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mo text-[13px] font-semibold" style={{ color: "var(--ink)" }}>
                    HTTP 504 · 5002ms · req_9f2c71
                  </p>
                  <span className="font-mo text-[10px]" style={{ color: "var(--muted)" }}>
                    ui-monospace · códigos &amp; timers
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section
            className="rounded-2xl border p-5 sm:p-7 lg:col-span-5"
            style={{ background: "var(--card)", borderColor: "var(--line)", boxShadow: "var(--shadow-paper)" }}
            aria-labelledby="rb-dens"
          >
            <p className="font-mo text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--terra-ink)" }}>
              Ritmo vertical
            </p>
            <h3 id="rb-dens" className="font-ed mt-1 text-2xl font-bold" style={{ color: "var(--ink)" }}>
              Três densidades que funcionam
            </h3>
            <div className="mt-5 space-y-3">
              {[
                { h: "32px", name: "Linha seca", where: "Sob inputs e dentro de modais" },
                { h: "56px", name: "Toast Sonner", where: "Fluxo temporário sobre o app" },
                { h: "92px", name: "Callout / Banner", where: "Leitura com respiro e contexto" },
              ].map((r) => (
                <div key={r.name} className="flex items-center gap-3">
                  <span
                    className="flex shrink-0 items-center justify-center rounded-md font-mo text-[10px] font-bold"
                    style={{
                      height: r.h === "32px" ? "32px" : r.h === "56px" ? "56px" : "72px",
                      width: "58px",
                      background: "var(--terra-soft)",
                      color: "var(--terra-ink)",
                    }}
                  >
                    {r.h}
                  </span>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                      {r.name}
                    </p>
                    <p className="text-xs" style={{ color: "var(--ink-soft)" }}>
                      {r.where}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 border-t pt-3 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
              Reserve espaço fixo sob formulários: mensagem de erro que empurra botões debaixo do mouse gera cliques errados.
            </p>
          </section>
        </div>

        {/* Página 16 — Movimento */}
        <section
          className="rounded-2xl border p-5 sm:p-8"
          style={{ background: "var(--card)", borderColor: "var(--line)", boxShadow: "var(--shadow-paper)" }}
          aria-labelledby="rb-mov"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5" style={{ borderColor: "var(--line)" }}>
            <div>
              <p className="font-mo text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--terra-ink)" }}>
                Pág. 16 · Tempo &amp; gesto
              </p>
              <h3 id="rb-mov" className="font-ed mt-1 text-3xl font-bold" style={{ color: "var(--ink)" }}>
                Movimento explica, não enfeita
              </h3>
            </div>

            {/* Controle de movimento reduzido */}
            <div className="flex flex-col items-start gap-1 sm:items-end">
              <button
                type="button"
                role="switch"
                aria-checked={reducedMotion}
                onClick={onToggleReducedMotion}
                className="inline-flex items-center gap-3 rounded-full border px-3 py-2 text-xs font-semibold"
                style={{ borderColor: "var(--line-strong)", background: "var(--card-subtle)", color: "var(--ink)" }}
              >
                <span
                  className="relative inline-block h-5 w-9 rounded-full transition-colors"
                  style={{ background: reducedMotion ? "var(--terra)" : "var(--line-strong)" }}
                >
                  <span
                    className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white transition-transform"
                    style={{ transform: reducedMotion ? "translateX(16px)" : "translateX(0)" }}
                  />
                </span>
                Movimento reduzido: {reducedMotion ? "ligado" : "desligado"}
              </button>
              <span className="text-[11px]" style={{ color: "var(--muted)" }}>
                Sistema operacional: {osReduced ? "prefers-reduced-motion ativo" : "animações permitidas"}
              </span>
            </div>
          </div>

          <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-2.5">
              {MOVES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMoveIdx(idx);
                    setAtEnd((v) => !v);
                  }}
                  aria-pressed={moveIdx === idx}
                  className="flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition"
                  style={{
                    borderColor: moveIdx === idx ? "var(--terra)" : "var(--line)",
                    borderWidth: moveIdx === idx ? "2px" : "1px",
                    background: moveIdx === idx ? "var(--terra-soft)" : "var(--card-subtle)",
                  }}
                >
                  <span>
                    <span className="block text-sm font-bold" style={{ color: "var(--ink)" }}>
                      {m.label}
                    </span>
                    <span className="block text-xs" style={{ color: "var(--ink-soft)" }}>
                      {m.desc}
                    </span>
                  </span>
                  <IconPlay size={15} />
                </button>
              ))}
            </div>

            <div className="lg:col-span-7">
              <div
                className="relative flex h-20 items-center rounded-xl border px-3 overflow-hidden"
                style={{ borderColor: "var(--line-strong)", background: "var(--card-subtle)" }}
              >
                <div
                  className="flex items-center gap-2 rounded-lg px-3 py-2 shadow-sm"
                  style={{
                    position: "absolute",
                    left: atEnd ? "calc(100% - 164px)" : "12px",
                    background: "var(--card)",
                    color: "var(--ink)",
                    border: "1px solid var(--line-strong)",
                    transition: reducedMotion
                      ? "none"
                      : `left ${currentMove.dur}ms ${currentMove.ease}`,
                  }}
                >
                  <SevIcon sev="success" size={16} className="sev-accent" />
                  <span className="whitespace-nowrap text-xs font-semibold">Salvo na nuvem</span>
                </div>
              </div>
              <p className="font-mo mt-2 text-[10px]" style={{ color: "var(--muted)" }}>
                {reducedMotion
                  ? "Movimento reduzido ativo: o elemento muda de posição instantaneamente, sem deslocamento animado."
                  : `transition: left ${currentMove.dur}ms ${currentMove.ease}`}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border p-3 text-xs leading-relaxed" style={{ borderColor: "var(--line)", color: "var(--ink)" }}>
                  <strong>Auto-dismiss justo:</strong> mínimo de 8s, pausado no hover e no foco, com botão Pausar. Erro crítico nunca some sozinho.
                </div>
                <div className="rounded-lg border p-3 text-xs leading-relaxed" style={{ borderColor: "var(--line)", color: "var(--ink)" }}>
                  <strong>Origem clara:</strong> elementos flutuantes entram perto de onde a ação aconteceu — não teletransporte no meio da tela.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Página 17 — Regras claras + offline */}
        <div className="grid gap-8 lg:grid-cols-12">
          <section
            className="rounded-2xl border p-5 sm:p-7 lg:col-span-8"
            style={{ background: "var(--card)", borderColor: "var(--line)", boxShadow: "var(--shadow-paper)" }}
            aria-labelledby="rb-regras"
          >
            <p className="font-mo text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--terra-ink)" }}>
              Pág. 17 · Compromissos
            </p>
            <h3 id="rb-regras" className="font-ed mt-1 text-3xl font-bold" style={{ color: "var(--ink)" }}>
              O que separa sinal de ruído
            </h3>

            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-sm font-bold" style={{ color: "var(--success-fg, #144229)" }}>
                  Sempre fazer
                </p>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed" style={{ color: "var(--ink)" }}>
                  {[
                    "Escreva o estado por extenso quando houver risco (ex.: “Erro: CPF incompleto”).",
                    "Use role=\"status\" para progresso/sucesso e role=\"alert\" só para falhas urgentes.",
                    "Pause contadores no hover, no foco e quando o usuário pedir.",
                    "Traga um botão “Desfazer” sempre que a ação for reversível.",
                    "Garanta foco visível de pelo menos 2px (ou 4px em alto contraste).",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold" style={{ color: "var(--terra-ink)" }}>
                        <IconCheck size={14} />
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-sm font-bold" style={{ color: "var(--terra-ink)" }}>
                  Nunca fazer
                </p>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed" style={{ color: "var(--ink)" }}>
                  {[
                    "Confiar apenas na diferença entre vermelho e verde para distinguir estados.",
                    "Fazer um toast de erro sumir antes de o usuário conseguir ler.",
                    "Roubar o foco do teclado a cada mensagem temporária recebida.",
                    "Empilhar 5 banners no topo — vire o aviso principal e silencie o resto.",
                    "Trocar apenas a cor e chamar de um novo design.",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="mt-0.5 font-bold" style={{ color: "var(--terra-ink)" }}>
                        <IconClose size={14} />
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Mapa de teclado */}
            <div className="mt-6 border-t pt-4" style={{ borderColor: "var(--line)" }}>
              <p className="text-xs font-bold" style={{ color: "var(--ink)" }}>
                Atalhos desta galeria
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 text-xs" style={{ color: "var(--ink-soft)" }}>
                <span>
                  <kbd className="font-mo rounded border px-1.5 py-0.5 text-[11px]" style={{ borderColor: "var(--line-strong)" }}>/</kbd> Buscar no mural
                </span>
                <span>
                  <kbd className="font-mo rounded border px-1.5 py-0.5 text-[11px]" style={{ borderColor: "var(--line-strong)" }}>Esc</kbd> Fechar ficha
                </span>
                <span>
                  <kbd className="font-mo rounded border px-1.5 py-0.5 text-[11px]" style={{ borderColor: "var(--line-strong)" }}>1–4</kbd> Estado (na ficha)
                </span>
                <span>
                  <kbd className="font-mo rounded border px-1.5 py-0.5 text-[11px]" style={{ borderColor: "var(--line-strong)" }}>← →</kbd> Anterior / próximo
                </span>
              </div>
            </div>
          </section>

          {/* Cartão para levar offline */}
          <aside
            className="flex flex-col justify-between rounded-2xl border p-6 lg:col-span-4"
            style={{ background: "var(--terra)", color: "var(--on-terra)", borderColor: "var(--terra)" }}
          >
            <div>
              <p className="font-mo text-[10px] font-bold uppercase tracking-[0.2em]">Entrega · Um único arquivo</p>
              <h3 className="font-ed mt-2 text-3xl leading-tight">Leve a coleção inteira para abrir sem internet.</h3>
              <p className="mt-3 text-xs leading-relaxed opacity-95">
                Esta galeria já é compilada como um único <code>.html</code> com CSS, JavaScript e todos os SVGs
                embutidos. Baixe abaixo, salve na área de trabalho e abra direto no navegador — inclusive via{" "}
                <code>file://</code>.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadAll}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold shadow transition hover:brightness-95 active:scale-95"
              style={{ background: "var(--paper)", color: "var(--ink)" }}
            >
              {downloaded ? <IconCheck size={17} /> : <IconDownload size={17} />}
              {downloaded ? "Download iniciado ✓" : "Baixar galeria .html offline"}
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
