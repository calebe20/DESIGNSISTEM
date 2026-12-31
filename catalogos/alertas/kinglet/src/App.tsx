import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { CategoryId, LiveToastItem, Severity } from "./types";
import { CATEGORIES, DESIGNS } from "./data/designs";
import { downloadOfflineGallery } from "./utils/clipboard";
import { Hero } from "./components/Hero";
import { SpecimenCard } from "./components/SpecimenCard";
import { FichaModal } from "./components/FichaModal";
import { Rulebook } from "./components/Rulebook";
import { Odometer } from "./components/Odometer";
import {
  IconClose,
  IconDownload,
  IconMoon,
  IconSearch,
  IconSun,
  SevIcon,
} from "./components/Icons";

function norm(str: string) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

const LIVE_COPY: Record<Severity, { title: string; body: string; designId: string }> = {
  info: {
    title: "Mensagem de informação recebida",
    body: "Contexto neutro chegou em tempo real. Abra a ficha para ver onde brilha.",
    designId: "caderno-aberto",
  },
  success: {
    title: "Operação confirmada com sucesso",
    body: "Exemplo ao vivo disparado direto da manchete. Você pode dispensar ou ver a ficha.",
    designId: "pilha-sonora",
  },
  warning: {
    title: "Atenção: experimente pausar no foco",
    body: "Este aviso demonstra severidade de atenção com contraste real nos dois temas.",
    designId: "ampulheta",
  },
  error: {
    title: "Erro simulado disparado ao vivo",
    body: "O ícone de octógono e o rótulo textual garantem que a falha nunca passe como info.",
    designId: "prumo-4px",
  },
};

const SEV_LABEL: Record<Severity, string> = {
  info: "Informação",
  success: "Sucesso",
  warning: "Atenção",
  error: "Erro",
};

function LiveToastCard({
  item,
  onClose,
  onOpenFicha,
  reducedMotion,
}: {
  item: LiveToastItem;
  onClose: (uid: number) => void;
  onOpenFicha: (designId: string) => void;
  reducedMotion: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const leftRef = useRef(11000);
  const startedRef = useRef(performance.now());

  useEffect(() => {
    if (reducedMotion) return;
    if (hovered) {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      leftRef.current = Math.max(1200, leftRef.current - (performance.now() - startedRef.current));
      return;
    }
    startedRef.current = performance.now();
    timeoutRef.current = window.setTimeout(() => onClose(item.uid), leftRef.current);
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [hovered, reducedMotion, item.uid, onClose]);

  return (
    <div
      data-sev={item.severity}
      className="pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-2xl"
      style={{
        background: "var(--card)",
        borderColor: "var(--line-strong)",
        color: "var(--ink)",
        boxShadow: "0 24px 50px -20px rgba(0,0,0,0.45)",
      }}
      role="status"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
        style={{ background: "var(--s-solid)", color: "var(--s-on-solid)" }}
      >
        <SevIcon sev={item.severity} size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-mo text-[9.5px] font-bold uppercase tracking-wider" style={{ color: "var(--s-accent)" }}>
          {SEV_LABEL[item.severity]} · ao vivo
        </p>
        <p className="mt-0.5 text-[13px] font-bold leading-snug">{item.title}</p>
        <p className="mt-1 text-[11.5px] leading-snug" style={{ color: "var(--ink-soft)" }}>
          {item.body}
        </p>
        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onOpenFicha(LIVE_COPY[item.severity].designId);
              onClose(item.uid);
            }}
            className="rounded-md px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-90"
            style={{ background: "var(--ink)", color: "var(--card)" }}
          >
            Abrir na ficha →
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onClose(item.uid)}
        aria-label={`Dispensar notificação ${item.title}`}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition hover:bg-[var(--line)]"
        style={{ color: "var(--muted)" }}
      >
        <IconClose size={14} />
      </button>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  });
  const [osReduced, setOsReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [reducedOverride, setReducedOverride] = useState<boolean | null>(null);
  const reducedMotion = reducedOverride !== null ? reducedOverride : osReduced;

  const [category, setCategory] = useState<"todos" | CategoryId>("todos");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [liveToasts, setLiveToasts] = useState<LiveToastItem[]>([]);
  const liveSeq = useRef(1);
  const searchRef = useRef<HTMLInputElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // FLIP refs
  const slotEls = useRef<Map<string, HTMLDivElement>>(new Map());
  const prevRects = useRef<Map<string, DOMRect>>(new Map());

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    return DESIGNS.filter((d) => {
      const catOk = category === "todos" || d.category === category;
      if (!catOk) return false;
      if (!q) return true;
      const haystack = norm(
        [d.name, d.refTag, d.refFull, d.categoryLabel, d.shine, d.anatomy, ...d.tags].join(" ")
      );
      return q.split(/\s+/).every((token) => haystack.includes(token));
    });
  }, [category, query]);

  // Tema e movimento no elemento raiz (cobre também portais)
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("sinal-theme", theme);
    } catch {
      // modo privado / file:// restrito — segue funcionando em memória
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#131211" : "#F4F0E6");
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-motion", reducedMotion ? "reduced" : "full");
  }, [reducedMotion]);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => {
      setOsReduced(e.matches);
      setReducedOverride(null);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Sincronização com hash (back/forward e abertura direta)
  useEffect(() => {
    const readHash = () => {
      const h = window.location.hash || "";
      if (h.startsWith("#ficha/")) {
        const slug = h.slice("#ficha/".length);
        const found = DESIGNS.find((d) => d.id === slug || d.num === slug);
        if (found) {
          setOpenId(found.id);
          return;
        }
      }
      setOpenId(null);
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    window.addEventListener("popstate", readHash);
    return () => {
      window.removeEventListener("hashchange", readHash);
      window.removeEventListener("popstate", readHash);
    };
  }, []);

  const writeHash = (hash: string, mode: "push" | "replace" = "push") => {
    try {
      if (mode === "push") history.pushState(null, "", hash);
      else history.replaceState(null, "", hash);
    } catch {
      try {
        window.location.hash = hash;
      } catch {
        // ambiente restrito — estado React já reflete a ficha
      }
    }
  };

  const openDesign = useCallback((id: string, trigger: HTMLElement | null = null) => {
    if (!openId) {
      returnFocusRef.current = trigger || (document.activeElement as HTMLElement | null);
      writeHash(`#ficha/${id}`, "push");
    } else {
      writeHash(`#ficha/${id}`, "replace");
    }
    setOpenId(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openId]);

  const closeFicha = useCallback(() => {
    setOpenId(null);
    if ((window.location.hash || "").startsWith("#ficha/")) {
      writeHash("#mural", "replace");
    }
  }, []);

  const openModalIndex = openId ? DESIGNS.findIndex((d) => d.id === openId) : -1;
  const modalMeta = openModalIndex >= 0 ? DESIGNS[openModalIndex] : null;

  const stepDesign = useCallback(
    (dir: 1 | -1) => {
      if (openModalIndex < 0) return;
      const nextIdx = (openModalIndex + dir + DESIGNS.length) % DESIGNS.length;
      const nextId = DESIGNS[nextIdx].id;
      setOpenId(nextId);
      writeHash(`#ficha/${nextId}`, "replace");
    },
    [openModalIndex]
  );

  // FLIP sem saltos ao filtrar/buscar
  const capturePositions = useCallback(() => {
    const map = new Map<string, DOMRect>();
    slotEls.current.forEach((el, id) => {
      if (el && document.contains(el)) map.set(id, el.getBoundingClientRect());
    });
    prevRects.current = map;
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion) return;
    slotEls.current.forEach((slotEl, id) => {
      if (!slotEl || !document.contains(slotEl)) return;
      const prev = prevRects.current.get(id);
      const card = slotEl.querySelector<HTMLElement>(".poster-card");
      if (!card) return;
      const now = slotEl.getBoundingClientRect();
      if (prev) {
        const dx = prev.left - now.left;
        const dy = prev.top - now.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          card.animate(
            [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0px, 0px)" }],
            { duration: 440, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
        }
      } else if (prevRects.current.size > 0) {
        card.animate(
          [
            { opacity: 0, transform: "translateY(14px) scale(0.96)" },
            { opacity: 1, transform: "translateY(0px) scale(1)" },
          ],
          { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }
    });
    prevRects.current.clear();
  }, [category, query, reducedMotion]);

  // Atalho "/" para busca
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (openId) return;
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  const selectCategory = (c: "todos" | CategoryId) => {
    capturePositions();
    setCategory(c);
  };

  const updateQuery = (q: string) => {
    capturePositions();
    setQuery(q);
  };

  const clearFilters = () => {
    capturePositions();
    setCategory("todos");
    setQuery("");
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
  };

  const closeLive = useCallback((uid: number) => {
    setLiveToasts((prev) => prev.filter((t) => t.uid !== uid));
  }, []);

  const fireLive = (sev: Severity) => {
    const copy = LIVE_COPY[sev];
    setLiveToasts((prev) =>
      [
        { uid: liveSeq.current++, severity: sev, title: copy.title, body: copy.body },
        ...prev,
      ].slice(0, 3)
    );
  };

  const slotRefCb = useCallback((id: string, el: HTMLDivElement | null) => {
    if (el) slotEls.current.set(id, el);
    else slotEls.current.delete(id);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "var(--paper)", color: "var(--ink)" }}>
      {/* Link de salto acessível */}
      <a
        href="#mural"
        onClick={(e) => {
          e.preventDefault();
          scrollTo("mural");
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-bold"
        style={{ background: "var(--ink)", color: "var(--card)" }}
      >
        Pular para os 14 cartazes
      </a>

      {/* CABEÇALHO LIMPO */}
      <header
        className="relative z-40 border-b md:sticky md:top-0"
        style={{
          background: "color-mix(in srgb, var(--paper) 93%, transparent)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderColor: "var(--line-strong)",
        }}
      >
        <div className="mx-auto max-w-[1480px] px-4 pt-3 pb-2.5 sm:px-8">
          {/* Linha 1 */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <a
                href="#topo"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
                }}
                className="flex items-center gap-2.5 rounded-lg"
                aria-label="Coleção Sinal — voltar ao topo"
              >
                <span
                  className="font-ed flex h-9 w-9 items-center justify-center rounded-md text-xl font-bold shadow-sm"
                  style={{ background: "var(--terra)", color: "var(--on-terra)" }}
                  aria-hidden="true"
                >
                  S
                </span>
                <span>
                  <span className="font-ed block text-[20px] leading-none font-bold tracking-tight" style={{ color: "var(--ink)" }}>
                    Coleção Sinal
                  </span>
                  <span className="font-mo mt-0.5 block text-[9px] uppercase tracking-[0.16em]" style={{ color: "var(--muted)" }}>
                    Estudos de notificação
                  </span>
                </span>
              </a>

              <nav className="ml-2 hidden items-center gap-1 sm:flex" aria-label="Navegação principal">
                <button
                  type="button"
                  onClick={() => scrollTo("mural")}
                  className="rounded-md px-3 py-1.5 text-[13px] font-semibold transition hover:bg-[var(--line)]"
                  style={{ color: "var(--ink)" }}
                >
                  Mural
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("regras")}
                  className="rounded-md px-3 py-1.5 text-[13px] font-semibold transition hover:bg-[var(--line)]"
                  style={{ color: "var(--ink-soft)" }}
                >
                  Livro de regras
                </button>
              </nav>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Contador com rolagem */}
              <div
                className="flex h-10 items-center gap-1.5 rounded-full border px-3.5"
                style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
                title={`${filtered.length} de 14 designs exibidos`}
              >
                <Odometer value={filtered.length} />
              </div>

              {/* Alternador Claro / Escuro */}
              <div
                className="flex h-10 items-center rounded-full border p-1"
                style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
                role="group"
                aria-label="Alternar tema claro ou escuro"
              >
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  aria-pressed={theme === "light"}
                  className="flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition"
                  style={{
                    background: theme === "light" ? "var(--terra)" : "transparent",
                    color: theme === "light" ? "var(--on-terra)" : "var(--ink-soft)",
                  }}
                >
                  <IconSun size={14} />
                  Claro
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  aria-pressed={theme === "dark"}
                  className="flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition"
                  style={{
                    background: theme === "dark" ? "var(--terra)" : "transparent",
                    color: theme === "dark" ? "var(--on-terra)" : "var(--ink-soft)",
                  }}
                >
                  <IconMoon size={14} />
                  Escuro
                </button>
              </div>
            </div>
          </div>

          {/* Linha 2: filtros por categoria + busca */}
          <div className="mt-3 flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 py-0.5"
              role="group"
              aria-label="Filtrar designs por categoria de estilo"
            >
              {CATEGORIES.map((c) => {
                const active = category === c.id;
                const countFor = c.id === "todos" ? DESIGNS.length : DESIGNS.filter((d) => d.category === c.id).length;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectCategory(c.id)}
                    aria-pressed={active}
                    className="flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition"
                    style={{
                      background: active ? "var(--terra)" : "var(--card)",
                      color: active ? "var(--on-terra)" : "var(--ink)",
                      borderColor: active ? "var(--terra)" : "var(--line)",
                    }}
                  >
                    {c.label}
                    <span className="font-mo text-[10px]" style={{ opacity: 0.85 }}>
                      {countFor}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full shrink-0 lg:w-96">
              <span
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
                style={{ color: "var(--muted)" }}
              >
                <IconSearch size={15} />
              </span>
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => updateQuery(e.target.value)}
                placeholder="Buscar: Sonner, emoji, foco…"
                aria-label="Buscar designs por nome, referência ou uso"
                className="h-10 w-full rounded-full border pr-16 pl-9 text-xs font-medium outline-none transition"
                style={{
                  background: "var(--card)",
                  color: "var(--ink)",
                  borderColor: "var(--line-strong)",
                }}
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => updateQuery("")}
                  aria-label="Limpar busca"
                  className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full transition hover:bg-[var(--line)]"
                  style={{ color: "var(--ink)" }}
                >
                  <IconClose size={13} />
                </button>
              ) : (
                <kbd
                  className="font-mo pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border px-1.5 text-[10px] sm:inline-block"
                  style={{ borderColor: "var(--line-strong)", color: "var(--muted)" }}
                >
                  /
                </kbd>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <div id="topo">
        <Hero
          reducedMotion={reducedMotion}
          onFireLive={fireLive}
          onExploreWall={() => scrollTo("mural")}
          onGoRules={() => scrollTo("regras")}
        />
      </div>

      {/* MURAL DE 14 CARTAZES QUADRADOS */}
      <main
        id="mural"
        className="mx-auto max-w-[1480px] px-4 pt-14 sm:px-8 sm:pt-16"
        style={{ scrollMarginTop: "120px" }}
        aria-labelledby="mural-title"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5" style={{ borderColor: "var(--line-strong)" }}>
          <div>
            <p className="font-mo text-[10.5px] font-bold uppercase tracking-[0.22em]" style={{ color: "var(--terra-ink)" }}>
              Caderno I · A parede de provas
            </p>
            <h2 id="mural-title" className="font-ed mt-1 text-4xl font-bold tracking-[-0.03em] sm:text-5xl" style={{ color: "var(--ink)" }}>
              Quatorze maneiras de <span className="italic font-normal">avisar</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed sm:text-[13px]" style={{ color: "var(--ink-soft)" }}>
            Teste direto nos cartazes: clique nas quatro bolinhas de estado no topo de cada peça, digite nos campos,
            expanda traces, carimbe, pause timers e abra a <strong>Ficha</strong> para código e variações.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs" style={{ color: "var(--muted)" }} aria-live="polite">
            Mostrando <strong style={{ color: "var(--ink)" }}>{filtered.length}</strong> de {DESIGNS.length} designs
            {category !== "todos" ? ` em “${CATEGORIES.find((c) => c.id === category)?.label}”` : ""}
            {query.trim() ? ` para “${query.trim()}”` : ""}.
          </p>
          {(category !== "todos" || query.trim()) && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-full border px-3 py-1 text-xs font-semibold transition hover:bg-[var(--line)]"
              style={{ borderColor: "var(--line-strong)", color: "var(--ink)" }}
            >
              Limpar filtros ×
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="wall-grid mt-6">
            {filtered.map((m, idx) => (
              <SpecimenCard
                key={m.id}
                meta={m}
                visibleIndex={idx}
                reducedMotion={reducedMotion}
                onOpen={(id, trigger) => openDesign(id, trigger)}
                slotRef={slotRefCb}
              />
            ))}
          </div>
        ) : (
          <div
            className="mt-8 flex flex-col items-center rounded-2xl border border-dashed px-6 py-16 text-center"
            style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
          >
            <p className="font-ed text-3xl italic" style={{ color: "var(--ink)" }}>
              Página em branco por aqui.
            </p>
            <p className="mt-2 max-w-sm text-sm" style={{ color: "var(--ink-soft)" }}>
              Nenhum cartaz corresponde a “{query}”{category !== "todos" ? " nesta categoria" : ""}. Tente termos como{" "}
              <button type="button" onClick={() => updateQuery("toast")} className="font-semibold underline">
                toast
              </button>
              ,{" "}
              <button type="button" onClick={() => updateQuery("acessibilidade")} className="font-semibold underline">
                acessibilidade
              </button>{" "}
              ou limpe os filtros.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-full px-5 py-2.5 text-sm font-bold"
              style={{ background: "var(--terra)", color: "var(--on-terra)" }}
            >
              Ver os 14 designs
            </button>
          </div>
        )}
      </main>

      {/* LIVRO DE REGRAS SEPARADO POR CORTE DIAGONAL TERRACOTA */}
      <div className="mt-20" style={{ scrollMarginTop: "0px" }} id="regras-ancora">
        <div id="regras" style={{ scrollMarginTop: "110px" }}>
          <Rulebook
            theme={theme}
            reducedMotion={reducedMotion}
            osReduced={osReduced}
            onToggleReducedMotion={() => setReducedOverride(!reducedMotion)}
          />
        </div>
      </div>

      {/* RODAPÉ / COLOFÃO + ÍNDICE COMPLETO */}
      <footer className="border-t-2 px-5 pt-10 pb-12 sm:px-8" style={{ borderColor: "var(--ink)", background: "var(--card)" }}>
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <p className="font-ed text-3xl font-bold" style={{ color: "var(--ink)" }}>
                Coleção Sinal
              </p>
              <p className="mt-1 text-xs" style={{ color: "var(--ink-soft)" }}>
                Prova editorial em papel creme e terracota · Tipografia de sistema · SVG inline · Zero rede.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={downloadOfflineGallery}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition hover:bg-[var(--line)]"
                style={{ borderColor: "var(--line-strong)", color: "var(--ink)" }}
              >
                <IconDownload size={14} />
                Baixar esta galeria (.html)
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" })}
                className="rounded-full px-4 py-2.5 text-xs font-bold transition hover:brightness-105"
                style={{ background: "var(--ink)", color: "var(--card)" }}
              >
                Voltar à manchete ↑
              </button>
            </div>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-x-6 gap-y-1.5 border-t pt-6 text-xs sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: "var(--line)" }}>
            {DESIGNS.map((d) => (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={(e) => openDesign(d.id, e.currentTarget)}
                  className="group flex w-full items-baseline gap-2 py-1 text-left transition hover:underline"
                  style={{ color: "var(--ink)" }}
                >
                  <span className="font-mo text-[10px]" style={{ color: "var(--terra-ink)" }}>
                    {d.num}
                  </span>
                  <span className="font-semibold group-hover:text-[var(--terra-ink)]">{d.name}</span>
                  <span className="ml-auto hidden truncate text-[10px] lg:inline" style={{ color: "var(--muted)" }}>
                    {d.categoryLabel}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </footer>

      {/* Pilha global de toasts disparados ao vivo */}
      <div
        className="pointer-events-none fixed right-4 bottom-4 left-4 z-[90] flex flex-col gap-2.5 sm:left-auto sm:w-[370px]"
        aria-label="Notificações ao vivo disparadas por você"
      >
        {liveToasts.map((t) => (
          <LiveToastCard
            key={t.uid}
            item={t}
            onClose={closeLive}
            onOpenFicha={(id) => openDesign(id, null)}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>

      {/* Modal de Ficha Técnica */}
      {modalMeta && (
        <FichaModal
          meta={modalMeta}
          onClose={closeFicha}
          onPrev={() => stepDesign(-1)}
          onNext={() => stepDesign(1)}
          reducedMotion={reducedMotion}
          returnFocusEl={returnFocusRef.current}
        />
      )}
    </div>
  );
}
