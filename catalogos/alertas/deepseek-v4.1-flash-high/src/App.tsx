import { useEffect, useMemo, useState } from "react";
import "./styles/base.css";
import "./styles/designs-a.css";
import "./styles/designs-b.css";
import "./styles/designs-c.css";
import { Icon } from "./components/ui";
import { CATEGORIES, DESIGNS, type Filter } from "./designs";

type Theme = "light" | "dark";

function initialTheme(): Theme {
  try {
    const stored = window.localStorage.getItem("radar-theme");
    if (stored === "light" || stored === "dark") return stored;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  } catch {
    /* preferências indisponíveis — segue no claro */
  }
  return "light";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [filter, setFilter] = useState<Filter>("Todos");

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem("radar-theme", theme);
    } catch {
      /* sem persistência */
    }
  }, [theme]);

  const visible = useMemo(
    () => (filter === "Todos" ? DESIGNS : DESIGNS.filter((d) => d.category === filter)),
    [filter]
  );
  const countOf = (c: Filter) =>
    c === "Todos" ? DESIGNS.length : DESIGNS.filter((d) => d.category === c).length;

  return (
    <div className="gx">
      <header className="topbar">
        <div className="wrap topbar-in">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <circle cx="12" cy="12" r="8.2" />
                <circle cx="12" cy="12" r="3.4" />
                <path d="M12 12V4.2M12 12l5.4 4.2" />
              </svg>
            </span>
            <span className="brand-name">
              Radar <span>· alertas &amp; notificações</span>
            </span>
          </div>

          <div className="topbar-right">
            <span className="badge-file">1 arquivo · 100% offline</span>
            <div className="theme-toggle" role="group" aria-label="Tema da galeria">
              <span className="tt-thumb" data-pos={theme} aria-hidden="true" />
              <button
                type="button"
                aria-pressed={theme === "light"}
                onClick={() => setTheme("light")}
              >
                <Icon name="sun" size={14} /> Claro
              </button>
              <button type="button" aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>
                <Icon name="moon" size={14} /> Escuro
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="wrap">
        <section className="hero">
          <p className="hero-kicker">
            <i aria-hidden="true" /> Galeria exploratória · 14 soluções
          </p>
          <h1>
            Alertas que <em>explicam</em>,
            <br /> toasts que <em>resolvem</em>.
          </h1>
          <p>
            Quatorze anatomias autorais para informar, confirmar, alertar e errar com clareza — do
            callout de documentação à cápsula expansível. Tudo aqui é <b>clicável de verdade</b>:
            dispense, expanda, pause a contagem, desfaça e troque o tema para ver cada design
            funcionar no claro e no escuro.
          </p>
        </section>

        <div className="filterbar" role="group" aria-label="Filtrar por família de design">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className="chip"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c} <b>{String(countOf(c)).padStart(2, "0")}</b>
            </button>
          ))}
        </div>

        <div className="resultbar">
          <span role="status" aria-live="polite">
            Exibindo <strong>{String(visible.length).padStart(2, "0")}</strong> de{" "}
            {String(DESIGNS.length).padStart(2, "0")} designs ·{" "}
            {filter === "Todos" ? "todas as famílias" : filter}
          </span>
          <span>claro / escuro · teclado · toque</span>
        </div>

        <div className="grid">
          {visible.map((d, i) => (
            <article
              key={`${filter}-${d.id}`}
              className={`card${d.wide ? " card--wide" : ""}`}
              style={{ animationDelay: `${Math.min(i * 45, 240)}ms` }}
            >
              <header className="card-head">
                <span className="card-num">{d.num}</span>
                <div>
                  <h2 className="card-name">{d.name}</h2>
                  <div className="card-meta">
                    <span className="card-ref">{d.ref}</span>
                    <span className="card-cat">{d.category}</span>
                  </div>
                </div>
              </header>

              <div className={`demo${d.flush ? " demo--flush" : ""}`}>
                <d.Demo />
              </div>

              <footer className="card-foot">
                <p className="blurb">
                  <Icon name="spark" size={13} />
                  <span>{d.blurb}</span>
                </p>
                <p className="hint">↳ {d.hint}</p>
              </footer>
            </article>
          ))}
        </div>

        <footer className="colophon">
          <span>
            <b>Radar</b> · estudo de UI para alertas contextuais
          </span>
          <span>HTML + CSS + SVG inline · sem dependências externas</span>
        </footer>
      </main>
    </div>
  );
}
