import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Icon, Live, SeverityIcon, ToneTabs, TONE_NAME, type Tone } from "../components/ui";

/* ══════════════════════════════════════════════════════════════════════════
   06 · Sussurro Inline — linha única dentro de um formulário
   ══════════════════════════════════════════════════════════════════════════ */
export function D06() {
  const [value, setValue] = useState("ana@empresa");
  const [hidden, setHidden] = useState(false);
  const trimmed = value.trim();
  const empty = trimmed.length === 0;
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
  const tone: Tone = empty ? "warn" : valid ? "ok" : "danger";
  const message = empty
    ? "Campo obrigatório."
    : valid
      ? "Tudo certo — código enviado."
      : "Falta o domínio depois do @.";
  const action = empty
    ? { label: "Usar exemplo", run: () => setValue("ana@empresa.com") }
    : !valid
      ? { label: "Completar", run: () => setValue("ana@empresa.com") }
      : null;

  return (
    <div className="d06">
      <label className="d06-label" htmlFor="d06-email">
        E-mail corporativo
      </label>
      <input
        id="d06-email"
        className="d06-input"
        aria-label="E-mail corporativo"
        type="email"
        inputMode="email"
        autoComplete="email"
        spellCheck={false}
        placeholder="nome@empresa.com"
        value={value}
        aria-invalid={!valid && !empty}
        aria-describedby={hidden ? undefined : "d06-text"}
        onChange={(e) => {
          setValue(e.target.value);
          setHidden(false);
        }}
      />
      <div className="d06-linewrap">
        {hidden ? (
          <button type="button" className="d06-show" onClick={() => setHidden(false)}>
            <Icon name="info" size={13} /> mostrar aviso
          </button>
        ) : (
          <div className={`d06-line tone-${tone}`}>
            <span className="d06-ic" aria-hidden="true">
              <SeverityIcon tone={tone} size={13} />
            </span>
            <span className="d06-text" id="d06-text" title={message}>
              {message}
            </span>
            {action && (
              <button type="button" className="d06-act" onClick={action.run}>
                {action.label}
              </button>
            )}
            <button
              type="button"
              className="d06-x"
              aria-label="Ocultar aviso"
              onClick={() => setHidden(true)}
            >
              <Icon name="close" size={12} />
            </button>
          </div>
        )}
      </div>
      <p className="d06-note">O aviso acompanha o campo e só ocupa uma linha.</p>
      <Live>{hidden ? "Aviso oculto" : message}</Live>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   07 · Ficha Técnica — alerta expansível com diagnóstico copiável
   ══════════════════════════════════════════════════════════════════════════ */
type D07Status = "error" | "retrying" | "ok";
const D07_META: Record<
  D07Status,
  {
    tone: Tone;
    chip: string;
    title: string;
    body: string;
    rows: [string, string][];
    primary: string;
    secondary: string;
  }
> = {
  error: {
    tone: "danger",
    chip: "E_BUILD_402",
    title: "Falha ao publicar alteração",
    body: "O bundle terminou com 1 erro de tipo no módulo de faturamento.",
    rows: [
      ["Ambiente", "produção · br-e1"],
      ["Commit", "9ac31f2"],
      ["Módulo", "billing/invoice.ts:42"],
      ["Erro", "TypeError: cannot read 'id' of undefined"],
      ["Tentativas", "1 de 3"],
    ],
    primary: "Tentar novamente",
    secondary: "Ver detalhes",
  },
  retrying: {
    tone: "info",
    chip: "E_BUILD_402",
    title: "Publicando alteração…",
    body: "Enviando o bundle e rodando as verificações de tipo. Não feche esta aba.",
    rows: [
      ["Ambiente", "produção · br-e1"],
      ["Commit", "9ac31f2"],
      ["Etapa", "type-check (2 de 4)"],
      ["Decorrido", "00:01"],
    ],
    primary: "Publicando…",
    secondary: "Ver detalhes",
  },
  ok: {
    tone: "ok",
    chip: "BUILD_7741",
    title: "Publicação concluída",
    body: "O bundle 2.4.0 está no ar em produção e já recebe tráfego.",
    rows: [
      ["Ambiente", "produção · br-e1"],
      ["Commit", "9ac31f2"],
      ["Deploy", "dpl_7741"],
      ["Duração", "48 s"],
      ["Tráfego", "100% das instâncias"],
    ],
    primary: "Abrir deploy",
    secondary: "Ver detalhes",
  },
};

export function D07() {
  const [status, setStatus] = useState<D07Status>("error");
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);
  const meta = D07_META[status];

  useEffect(() => {
    if (status !== "retrying") return;
    const timer = window.setTimeout(() => setStatus("ok"), 1700);
    return () => window.clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    const text = `diagnostico ${meta.chip}\n${meta.rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard bloqueado — o feedback visual continua */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  if (dismissed) {
    return (
      <div className="ghost-row">
        <span>Alerta arquivado · {meta.chip}</span>
        <button
          type="button"
          className="ghost-btn"
          onClick={() => {
            setDismissed(false);
            setOpen(false);
          }}
        >
          <Icon name="undo" size={13} /> Reabrir ficha
        </button>
      </div>
    );
  }

  return (
    <div className={`d07 tone-${meta.tone}`} role="region" aria-label="Alerta de publicação">
      <div className="d07-head">
        <span className="d07-ic" aria-hidden="true">
          {status === "retrying" ? (
            <Icon name="refresh" size={18} className="spin" />
          ) : (
            <SeverityIcon tone={meta.tone} size={19} />
          )}
        </span>
        <div className="d07-copy">
          <span className="d07-chip">{meta.chip}</span>
          <p className="d07-title">{meta.title}</p>
        </div>
        <button
          type="button"
          className="d07-x"
          aria-label="Dispensar alerta de publicação"
          onClick={() => setDismissed(true)}
        >
          <Icon name="close" size={14} />
        </button>
      </div>

      <p className="d07-body">{meta.body}</p>
      <Live>{`${meta.title} ${meta.body}`}</Live>

      <div className="d07-acts">
        <button
          type="button"
          className="d07-primary"
          disabled={status === "retrying"}
          onClick={() => setStatus(status === "error" ? "retrying" : "error")}
        >
          {status === "retrying" ? (
            <>
              <Icon name="refresh" size={14} className="spin" /> Publicando…
            </>
          ) : (
            <>
              <Icon name="refresh" size={14} /> {status === "ok" ? "Simular falha" : meta.primary}
            </>
          )}
        </button>
        <button
          type="button"
          className="d07-toggle"
          aria-expanded={open}
          aria-controls="d07-details"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Ocultar detalhes" : "Ver detalhes"}
          <span className="d07-chevwrap" data-open={open} aria-hidden="true">
            <Icon name="chevron" size={14} />
          </span>
        </button>
      </div>

      <div className="d07-details" id="d07-details" data-open={open} aria-hidden={!open}>
        <div className="d07-details-in">
          <dl className="d07-rows">
            {meta.rows.map(([k, v]) => (
              <div className="d07-row" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="d07-copybtn" tabIndex={open ? 0 : -1} onClick={copy}>
            <Icon name={copied ? "check" : "copy"} size={13} />
            {copied ? "Diagnóstico copiado" : "Copiar diagnóstico"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   08 · Cronômetro — auto-dismiss com contagem e pausa no hover
   ══════════════════════════════════════════════════════════════════════════ */
const D08_DURATION = 7000;

export function D08() {
  const [secs, setSecs] = useState(7);
  const [hovered, setHovered] = useState(false);
  const [held, setHeld] = useState(false);
  const [done, setDone] = useState(false);
  const [closed, setClosed] = useState(false);
  const heldRef = useRef(D08_DURATION);
  const secsRef = useRef(7);
  const fillRef = useRef<HTMLElement>(null);
  const paused = hovered || held;

  useEffect(() => {
    if (paused || done || closed) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 140);
      last = now;
      const next = Math.max(0, heldRef.current - dt);
      heldRef.current = next;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${next / D08_DURATION})`;
      const whole = Math.ceil(next / 1000);
      if (whole !== secsRef.current) {
        secsRef.current = whole;
        setSecs(whole);
      }
      if (next <= 0) {
        setDone(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, done, closed]);

  const restart = () => {
    heldRef.current = D08_DURATION;
    secsRef.current = 7;
    setSecs(7);
    setDone(false);
    if (fillRef.current) fillRef.current.style.transform = "scaleX(1)";
  };

  if (closed) {
    return (
      <div className="ghost-row">
        <span>Toast dispensado antes do fim da contagem.</span>
        <button
          type="button"
          className="ghost-btn"
          onClick={() => {
            setClosed(false);
            restart();
          }}
        >
          <Icon name="play" size={12} /> Reabrir
        </button>
      </div>
    );
  }

  const title = done
    ? "A oferta expirou"
    : paused
      ? "Contagem pausada"
      : "Reserva mantida por mais 7 segundos";
  const body = done
    ? "O horário voltou para a fila. Reinicie a demonstração para acompanhar de novo."
    : paused
      ? "O tempo só volta a correr quando você retomar — pelo botão ou tirando o cursor."
      : "Seu horário fica separado enquanto a contagem corre. Pare o cursor aqui para pensar.";

  return (
    <div
      className="d08 tone-warn"
      data-paused={paused}
      data-done={done}
      role="group"
      aria-label="Toast com fechamento automático"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div className="d08-head">
        <span className="d08-ic" aria-hidden="true">
          <Icon name={done ? "clock" : paused ? "pause" : "clock"} size={17} />
        </span>
        <div className="d08-copy">
          <div className="d08-topline">
            <p className="d08-title">{title}</p>
            <span className="d08-timer" aria-hidden="true">
              {done ? "0:00" : `0:0${Math.min(secs, 9)}`}
            </span>
          </div>
          <p className="d08-body">{body}</p>
          <div className="d08-acts">
            {done ? (
              <button type="button" className="d08-btn d08-btn--solid" onClick={restart}>
                <Icon name="refresh" size={13} /> Reiniciar contagem
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="d08-btn"
                  aria-pressed={held}
                  onClick={() => setHeld((h) => !h)}
                >
                  <Icon name={held ? "play" : "pause"} size={13} />
                  {held ? "Retomar" : "Pausar"}
                </button>
                <button type="button" className="d08-btn d08-btn--solid" onClick={() => setClosed(true)}>
                  Dispensar
                </button>
              </>
            )}
          </div>
        </div>
        <button
          type="button"
          className="d08-x"
          aria-label="Fechar toast"
          onClick={() => setClosed(true)}
        >
          <Icon name="close" size={14} />
        </button>
      </div>
      <span className="d08-track" aria-hidden="true">
        <i className="d08-fill" ref={fillRef} />
      </span>
      <Live>
        {done
          ? "Contagem encerrada: a oferta expirou."
          : paused
            ? `Contagem pausada em ${secs} segundos.`
            : ""}
      </Live>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   09 · Tijolo Bruto — neo-brutalismo de alto impacto
   ══════════════════════════════════════════════════════════════════════════ */
type D09Variant = "warn" | "danger" | "ok";
const D09_DATA: Record<
  D09Variant,
  { bg: string; kicker: string; title: string; body: string; primary: string; secondary: string }
> = {
  warn: {
    bg: "#ffd43b",
    kicker: "// Alterações não salvas",
    title: "Calma. Isso não foi salvo.",
    body:
      "Você editou 12 campos e fechou a aba antes de confirmar. Dá para recuperar o rascunho agora.",
    primary: "Salvar agora",
    secondary: "Depois",
  },
  danger: {
    bg: "#ff7a66",
    kicker: "// Ação destrutiva",
    title: "Apagar 3 projetos?",
    body: "Os arquivos saem do ar na hora e não vão para a lixeira. Não tem como voltar atrás.",
    primary: "Sim, apagar",
    secondary: "Cancelar",
  },
  ok: {
    bg: "#b6f24a",
    kicker: "// Tudo certo",
    title: "Publicado sem erros.",
    body: "Build #7741 no ar e as 3 regiões respondendo em menos de 180 ms.",
    primary: "Ver no ar",
    secondary: "Fechar",
  },
};

export function D09() {
  const [variant, setVariant] = useState<D09Variant>("warn");
  const [dismissed, setDismissed] = useState(false);
  const d = D09_DATA[variant];

  return (
    <div className="d09">
      {dismissed ? (
        <div className="d09-ghost">
          <span>Bloco dispensado.</span>
          <button type="button" className="d09-ghostbtn" onClick={() => setDismissed(false)}>
            Trazer de volta
          </button>
        </div>
      ) : (
        <div
          className="d09-block"
          role="status"
          style={{ "--brut-bg": d.bg } as CSSProperties}
        >
          <i className="d09-hazard" aria-hidden="true" />
          <div className="d09-top">
            <span className="d09-kicker">{d.kicker}</span>
            <button
              type="button"
              className="d09-x"
              aria-label="Dispensar aviso"
              onClick={() => setDismissed(true)}
            >
              <Icon name="close" size={16} stroke={3} />
            </button>
          </div>
          <p className="d09-title">{d.title}</p>
          <p className="d09-body">{d.body}</p>
          <div className="d09-acts">
            <button type="button" className="d09-btn d09-btn--solid">
              {d.primary}
            </button>
            <button
              type="button"
              className="d09-btn d09-btn--ghost"
              onClick={() => setDismissed(true)}
            >
              {d.secondary}
            </button>
          </div>
        </div>
      )}
      <ToneTabs
        value={variant === "warn" ? "warn" : variant === "danger" ? "danger" : "ok"}
        onChange={(t) => setVariant(t === "info" ? "warn" : (t as D09Variant))}
        tones={["warn", "danger", "ok"]}
        label="Impacto"
        namesByTone={{ warn: "Atenção", danger: "Erro", ok: "Feito" }}
      />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   10 · Sinal Máximo — alto contraste, silhueta por severidade, foco forte
   ══════════════════════════════════════════════════════════════════════════ */
const D10_DATA: Record<Tone, { badge: string; title: string; body: string; primary: string; secondary: string }> = {
  info: {
    badge: "Informação",
    title: "Nova política de senhas",
    body:
      "A partir de 12 de maio, todas as contas exigem 14 caracteres e verificação em duas etapas.",
    primary: "Ler a política",
    secondary: "Depois",
  },
  ok: {
    badge: "Sucesso",
    title: "Pagamento confirmado",
    body: "O valor de R$ 248,90 foi aprovado em 3× sem juros. O recibo já está disponível.",
    primary: "Baixar recibo",
    secondary: "Fechar",
  },
  warn: {
    badge: "Atenção",
    title: "Seu token expira em 24 horas",
    body: "Renove agora para não perder o acesso ao ambiente de faturamento.",
    primary: "Renovar token",
    secondary: "Lembrar depois",
  },
  danger: {
    badge: "Erro",
    title: "Não foi possível enviar",
    body:
      "O arquivo tem 84 MB e excede o limite de 50 MB. Reduza o tamanho ou divida em partes.",
    primary: "Escolher outro arquivo",
    secondary: "Descartar",
  },
};

export function D10() {
  const [tone, setTone] = useState<Tone>("warn");
  const [dismissed, setDismissed] = useState(false);
  const d = D10_DATA[tone];

  return (
    <>
      <div className={`d10 tone-${tone}`} role="region" aria-label={`Alerta: ${TONE_NAME[tone]}`}>
        {dismissed ? (
          <div className="d10-off" role="status">
            <span className="d10-offmsg">
              <Icon name="check" size={18} stroke={2.2} /> Alerta dispensado.
            </span>
            <button type="button" className="d10-re" onClick={() => setDismissed(false)}>
              Reexibir
            </button>
          </div>
        ) : (
          <div className="d10-on">
            <div className="d10-head">
              <span className="d10-ic" aria-hidden="true">
                <SeverityIcon tone={tone} size={30} />
              </span>
              <span className="d10-badge">{d.badge}</span>
              <button
                type="button"
                className="d10-x"
                aria-label={`Dispensar alerta de ${d.badge.toLowerCase()}`}
                onClick={() => setDismissed(true)}
              >
                <Icon name="close" size={18} stroke={2.4} />
              </button>
            </div>
            <p className="d10-title">{d.title}</p>
            <p className="d10-body">{d.body}</p>
            <div className="d10-acts">
              <button type="button" className="d10-primary">
                {d.primary}
              </button>
              <button type="button" className="d10-secondary">
                {d.secondary}
              </button>
            </div>
            <p className="d10-focus">
              <span aria-hidden="true">⇥</span> Teclado: Tab até as ações — o anel de foco tem 3px.
            </p>
          </div>
        )}
      </div>
      <ToneTabs value={tone} onChange={setTone} label="Severidade" />
    </>
  );
}
