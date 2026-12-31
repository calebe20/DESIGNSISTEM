import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Icon, SeverityIcon, ToneTabs, type Tone } from "../components/ui";

/* ══════════════════════════════════════════════════════════════════════════
   01 · Margem Generosa — callout de documentação
   ══════════════════════════════════════════════════════════════════════════ */
const D01_DATA: Record<Tone, { emoji: string; title: string; body: string; link: string }> = {
  info: {
    emoji: "💡",
    title: "Dica de organização",
    body:
      "Agrupe notas em databases e alterne entre tabela, board e calendário sem perder o conteúdo original.",
    link: "Abrir guia de databases",
  },
  ok: {
    emoji: "✅",
    title: "Tudo sincronizado",
    body:
      "As 24 páginas da área de Produto já estão atualizadas neste dispositivo. Nada mais a fazer.",
    link: "Ver histórico de versões",
  },
  warn: {
    emoji: "⚠️",
    title: "Atenção ao compartilhar",
    body:
      "Esta página tem um link público ativo. Qualquer pessoa com o endereço consegue ler o conteúdo.",
    link: "Revisar permissões",
  },
  danger: {
    emoji: "🚨",
    title: "Integração desconectada",
    body:
      "O workspace perdeu acesso ao Drive. Novos anexos não serão salvos até você reconectar.",
    link: "Reconectar integração",
  },
};

export function D01() {
  const [tone, setTone] = useState<Tone>("info");
  const d = D01_DATA[tone];
  return (
    <>
      <div className={`d01 tone-${tone}`} role="note" aria-live="polite">
        <span className="d01-emoji" aria-hidden="true">
          {d.emoji}
        </span>
        <div className="d01-txt">
          <p className="d01-title">{d.title}</p>
          <p className="d01-body">{d.body}</p>
          <a
            className="d01-link"
            href="#d01"
            onClick={(e) => e.preventDefault()}
          >
            {d.link} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <ToneTabs value={tone} onChange={setTone} label="Tom do callout" />
    </>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   02 · Fio de Ferro — notificação técnica com barra de 4px
   ══════════════════════════════════════════════════════════════════════════ */
const D02_DATA: Record<
  Tone,
  { eyebrow: string; time: string; title: string; body: string; action: string; meta: string }
> = {
  info: {
    eyebrow: "Aviso do sistema",
    time: "agora",
    title: "A versão 3.12 do agente será instalada",
    body:
      "A janela de manutenção abre em 12 minutos. Nenhum envio em andamento será interrompido.",
    action: "Ver janela",
    meta: "INC-4821 · agendado por @marina",
  },
  ok: {
    eyebrow: "Operação concluída",
    time: "há 12 s",
    title: "Backup incremental finalizado",
    body: "4,2 GB protegidos no bucket br-south-1. Nenhum arquivo precisou de correção.",
    action: "Abrir relatório",
    meta: "JOB-9930 · duração 00:42",
  },
  warn: {
    eyebrow: "Atenção",
    time: "há 3 min",
    title: "Memória acima do limite planejado",
    body: "O worker de renderização chegou a 86% da cota. Filas longas podem sofrer atraso.",
    action: "Escalar worker",
    meta: "RES-1187 · região br-e1",
  },
  danger: {
    eyebrow: "Falha de autenticação",
    time: "há 1 min",
    title: "Sua sessão expirou antes de concluir o envio",
    body: "O rascunho foi mantido localmente. Reconecte para retomar de onde parou.",
    action: "Reconectar",
    meta: "AUTH-2210 · tentativa 2 de 3",
  },
};

export function D02() {
  const [tone, setTone] = useState<Tone>("danger");
  const [dismissed, setDismissed] = useState(false);
  const d = D02_DATA[tone];

  return (
    <>
      {dismissed ? (
        <div className={`ghost-row tone-${tone}`}>
          <span>Notificação dispensada · {D02_DATA[tone].meta.split(" · ")[0]}</span>
          <button type="button" className="ghost-btn" onClick={() => setDismissed(false)}>
            <Icon name="undo" size={13} /> Reexibir
          </button>
        </div>
      ) : (
        <div className={`d02 tone-${tone}`} role="status">
          <div className="d02-main">
            <div className="d02-row">
              <span className="d02-eyebrow">
                <SeverityIcon tone={tone} size={13} /> {d.eyebrow}
              </span>
              <span className="d02-spacer" />
              <span className="d02-time">{d.time}</span>
            </div>
            <p className="d02-title">{d.title}</p>
            <p className="d02-body">{d.body}</p>
            <div className="d02-actions">
              <button type="button" className="d02-act">
                {d.action}
              </button>
              <button type="button" className="d02-link">
                Silenciar alertas desta regra
              </button>
            </div>
            <p className="d02-meta">{d.meta}</p>
          </div>
          <button
            type="button"
            className="d02-x"
            aria-label="Dispensar notificação"
            onClick={() => setDismissed(true)}
          >
            <Icon name="close" size={14} />
          </button>
        </div>
      )}
      <ToneTabs value={tone} onChange={setTone} label="Severidade" />
    </>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   03 · Torre de Toasts — fila empilhável com timer pausável
   ══════════════════════════════════════════════════════════════════════════ */
type ToastSeed = {
  tone: Tone;
  title: string;
  body: string;
  action?: string;
  duration: number;
};
const SEEDS: Record<"ok" | "error" | "action", ToastSeed> = {
  ok: {
    tone: "ok",
    title: "Alterações publicadas",
    body: "A vitrine já está no ar em produção.",
    duration: 4200,
  },
  error: {
    tone: "danger",
    title: "Não foi possível salvar",
    body: "A conexão caiu no meio do envio.",
    duration: 5200,
  },
  action: {
    tone: "info",
    title: "Convite enviado para 3 pessoas",
    body: "Você pode desfazer em até 5 segundos.",
    action: "Desfazer",
    duration: 7000,
  },
};
type ToastT = ToastSeed & { id: number };

function ToastCard({ t, onClose }: { t: ToastT; onClose: (id: number) => void }) {
  const [paused, setPaused] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const remaining = useRef(t.duration);
  const started = useRef(0);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (paused || leaving) return;
    started.current = Date.now();
    const timer = window.setTimeout(
      () => {
        setLeaving(true);
        window.setTimeout(() => closeRef.current(t.id), 230);
      },
      Math.max(140, remaining.current)
    );
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (Date.now() - started.current));
    };
  }, [paused, leaving, t.id]);

  return (
    <div
      className={`tst tone-${t.tone}`}
      data-leaving={leaving}
      data-paused={paused}
      role="status"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{ "--dur": `${t.duration}ms` } as CSSProperties}
    >
      <span className="tst-ic" aria-hidden="true">
        <Icon name={t.tone === "ok" ? "check" : t.tone === "danger" ? "error" : "send"} size={14} />
      </span>
      <div className="tst-copy">
        <p className="tst-title">{t.title}</p>
        <p className="tst-body">{t.body}</p>
        {t.action && (
          <div className="tst-actions">
            <button type="button" className="tst-act">
              {t.action}
            </button>
          </div>
        )}
      </div>
      <button
        type="button"
        className="tst-x"
        aria-label={`Dispensar: ${t.title}`}
        onClick={() => closeRef.current(t.id)}
      >
        <Icon name="close" size={13} />
      </button>
      <i className="tst-bar" aria-hidden="true" />
    </div>
  );
}

export function D03() {
  const [toasts, setToasts] = useState<ToastT[]>([]);
  const seq = useRef(0);
  const dismiss = useCallback((id: number) => {
    setToasts((list) => list.filter((x) => x.id !== id));
  }, []);
  const push = (key: keyof typeof SEEDS) => {
    const id = ++seq.current;
    setToasts((list) => [...list, { ...SEEDS[key], id }].slice(-3));
  };

  return (
    <div className="d03" role="region" aria-label="Demonstração de toasts empilhados">
      <div className="d03-app">
        <div className="d03-appbar">
          <span className="d03-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="d03-apptitle">workspace · publicações</span>
          <span className="d03-live">
            <i aria-hidden="true" /> ao vivo
          </span>
        </div>
        <div className="d03-canvas">
          <p className="d03-caption">
            A fila entra pelo canto inferior direito, empilha até três itens e pausa o tempo quando
            você aponta o cursor ou foca o toast.
          </p>
        </div>
        <div className="d03-stack" aria-live="polite">
          {toasts.map((t) => (
            <ToastCard key={t.id} t={t} onClose={dismiss} />
          ))}
        </div>
      </div>
      <div className="d03-triggers">
        <button type="button" className="d03-trig d03-trig--ok" onClick={() => push("ok")}>
          <Icon name="check" size={14} /> Sucesso
        </button>
        <button type="button" className="d03-trig d03-trig--err" onClick={() => push("error")}>
          <Icon name="error" size={14} /> Erro
        </button>
        <button type="button" className="d03-trig d03-trig--act" onClick={() => push("action")}>
          <Icon name="undo" size={14} /> Com ação
        </button>
        {toasts.length > 0 && (
          <button type="button" className="d03-clear" onClick={() => setToasts([])}>
            Limpar fila
          </button>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   04 · Faixa de Topo — banner full-width com ações à direita
   ══════════════════════════════════════════════════════════════════════════ */
const D04_DATA: Record<
  "info" | "warn" | "danger",
  { tone: Tone; kicker: string; title: string; body: string; primary: string }
> = {
  info: {
    tone: "info",
    kicker: "Novidade disponível",
    title: "Relatórios agora exportam em CSV",
    body: "O botão de exportação aparece em todas as visões de tabela a partir de hoje.",
    primary: "Ver o que mudou",
  },
  warn: {
    tone: "warn",
    kicker: "Atenção · manutenção",
    title: "O painel de faturas fecha às 02h por 60 minutos",
    body: "Boletos já emitidos continuam válidos durante a janela de atualização.",
    primary: "Ver detalhes",
  },
  danger: {
    tone: "danger",
    kicker: "Incidente em andamento",
    title: "Envios para a região Sul estão atrasados",
    body: "Estamos reprocessando a fila. Nenhum dado foi perdido — só a ordem de entrega mudou.",
    primary: "Acompanhar incidente",
  },
};

export function D04() {
  const [variant, setVariant] = useState<"info" | "warn" | "danger">("info");
  const [open, setOpen] = useState(true);
  const d = D04_DATA[variant];

  return (
    <div className={`d04 tone-${d.tone}`}>
      {open ? (
        <div className="d04-banner" role="region" aria-label="Banner de topo">
          <div className="d04-banner-in">
            <span className="d04-icon" aria-hidden="true">
              <SeverityIcon tone={d.tone} size={17} />
            </span>
            <div className="d04-copy">
              <p className="d04-kicker">{d.kicker}</p>
              <p className="d04-title">{d.title}</p>
              <p className="d04-body">{d.body}</p>
            </div>
            <div className="d04-acts">
              <button type="button" className="d04-primary">
                {d.primary}
              </button>
              <button type="button" className="d04-ghost" onClick={() => setOpen(false)}>
                Depois
              </button>
              <button
                type="button"
                className="d04-x"
                aria-label="Dispensar banner"
                onClick={() => setOpen(false)}
              >
                <Icon name="close" size={15} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="d04-collapsed" role="status">
          <span>Banner recolhido. O conteúdo da página continua disponível.</span>
          <button type="button" onClick={() => setOpen(true)}>
            <Icon name="undo" size={13} /> Reexibir
          </button>
        </div>
      )}
      <div className="d04-page" aria-hidden="true">
        <div className="d04-pagebar">
          <span />
          <span />
          <span />
        </div>
        <div className="d04-lines">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="d04-tiles">
          <i />
          <i />
          <i />
        </div>
      </div>
      <ToneTabs
        value={variant === "info" ? "info" : variant === "warn" ? "warn" : "danger"}
        onChange={(t) => setVariant(t === "ok" ? "info" : (t as "info" | "warn" | "danger"))}
        tones={["info", "warn", "danger"]}
        label="Severidade do banner"
        namesByTone={{ info: "Informativo", warn: "Atenção", danger: "Urgente" }}
      />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   05 · Vidro Flutuante — cartão de notificação estilo sistema operacional
   ══════════════════════════════════════════════════════════════════════════ */
export function D05() {
  const [shown, setShown] = useState(true);
  return (
    <div className="d05" role="region" aria-label="Demonstração de notificação flutuante">
      <div className="d05-menubar" aria-hidden="true">
        <span className="d05-apple">◍</span>
        <b>Sync</b>
        <span>Arquivo</span>
        <span>Editar</span>
        <span>Ver</span>
        <span className="d05-clock">qua 14:32</span>
      </div>
      <div className="d05-desktop">
        {shown ? (
          <div className="d05-card" role="status">
            <div className="d05-top">
              <span className="d05-app" aria-hidden="true">
                <Icon name="bolt" size={16} />
              </span>
              <span className="d05-appmeta">
                <b>Sincronizar</b>
                <span>agora · 3 itens</span>
              </span>
              <button
                type="button"
                className="d05-x"
                aria-label="Fechar notificação de sincronização"
                onClick={() => setShown(false)}
              >
                <Icon name="close" size={13} />
              </button>
            </div>
            <p className="d05-title">Três arquivos ficaram desatualizados</p>
            <p className="d05-body">
              Sua pasta <b>Contratos</b> foi alterada em outro dispositivo. Quer baixar a versão
              mais recente?
            </p>
            <div className="d05-acts">
              <button type="button" className="d05-btn d05-ghost" onClick={() => setShown(false)}>
                Agora não
              </button>
              <button type="button" className="d05-btn d05-solid" onClick={() => setShown(false)}>
                Atualizar tudo
              </button>
            </div>
          </div>
        ) : (
          <div className="d05-again-wrap">
            <button type="button" className="d05-again" onClick={() => setShown(true)}>
              <Icon name="bell" size={14} /> Mostrar notificação
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
