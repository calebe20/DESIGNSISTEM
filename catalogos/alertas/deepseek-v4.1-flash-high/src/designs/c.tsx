import { useState } from "react";
import { Icon, Live, type Tone } from "../components/ui";

/* ══════════════════════════════════════════════════════════════════════════
   11 · Rodapé Editorial — superfície neutra, cor só no badge
   ══════════════════════════════════════════════════════════════════════════ */
type Note = { id: string; tone: Tone; label: string; title: string; body: string; link: string };
const NOTES: Note[] = [
  {
    id: "n1",
    tone: "ok",
    label: "Nota da equipe",
    title: "O relatório de abril já está disponível",
    body:
      "Incluímos a conciliação bancária e o comparativo com março. Nenhuma ação é necessária da sua parte.",
    link: "Ler a nota",
  },
  {
    id: "n2",
    tone: "info",
    label: "Produto",
    title: "Nova visão de fluxo de caixa entrou no ar",
    body: "A aba Fluxo agora projeta 90 dias com base nos contratos ativos e nas datas de repasse.",
    link: "Ver novidades",
  },
  {
    id: "n3",
    tone: "warn",
    label: "Pendência",
    title: "Dois convites de acesso expiram hoje",
    body: "Os convites de @duda e @tobias vencem às 23h59 e precisam ser reenviados por você.",
    link: "Revisar convites",
  },
];

export function D11() {
  const [notes, setNotes] = useState<Note[]>(NOTES);
  const [archived, setArchived] = useState(0);

  return (
    <div className="d11">
      {notes.length > 0 ? (
        <ul className="d11-list">
          {notes.map((n) => (
            <li key={n.id} className={`d11-item tone-${n.tone}`}>
              <i className="d11-rule" aria-hidden="true" />
              <div className="d11-body">
                <p className="d11-label">{n.label}</p>
                <p className="d11-title">{n.title}</p>
                <p className="d11-text">{n.body}</p>
                <a className="d11-link" href="#d11" onClick={(e) => e.preventDefault()}>
                  {n.link}
                </a>
              </div>
              <button
                type="button"
                className="d11-x"
                aria-label={`Arquivar nota: ${n.title}`}
                onClick={() => {
                  setNotes((list) => list.filter((x) => x.id !== n.id));
                  setArchived((a) => a + 1);
                }}
              >
                <Icon name="close" size={13} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="d11-empty">Diário em dia. Nada pendente por aqui.</p>
      )}

      {archived > 0 && (
        <div className="d11-foot">
          <span>
            {archived} {archived === 1 ? "nota arquivada" : "notas arquivadas"}
          </span>
          <button
            type="button"
            onClick={() => {
              setNotes(NOTES);
              setArchived(0);
            }}
          >
            <Icon name="undo" size={13} /> Restaurar diário
          </button>
        </div>
      )}
      <Live>{`${notes.length} notas visíveis, ${archived} arquivadas.`}</Live>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   12 · Dupla Confirmação — confirmar / ignorar com resposta imediata
   ══════════════════════════════════════════════════════════════════════════ */
type Phase = "ask" | "done" | "skipped";

export function D12() {
  const [phase, setPhase] = useState<Phase>("ask");
  const tone: Tone = phase === "done" ? "ok" : phase === "skipped" ? "info" : "danger";

  return (
    <div
      key={phase}
      className={`d12 tone-${tone}`}
      role="status"
      aria-live="polite"
      data-phase={phase}
    >
      <span className="d12-ic" aria-hidden="true">
        {phase === "done" ? (
          <Icon name="check" size={21} stroke={2} />
        ) : phase === "skipped" ? (
          <Icon name="undo" size={20} />
        ) : (
          <Icon name="shield" size={21} />
        )}
      </span>

      <div className="d12-copy">
        {phase === "ask" && (
          <>
            <p className="d12-kicker">Confirme em um toque</p>
            <p className="d12-title">Excluir 3 projetos arquivados para sempre?</p>
            <p className="d12-text">
              Eles saem da conta agora. A lixeira não guarda itens excluídos manualmente.
            </p>
          </>
        )}
        {phase === "done" && (
          <>
            <p className="d12-kicker">Feito agora mesmo</p>
            <p className="d12-title">Tudo certo — 3 projetos foram excluídos.</p>
            <p className="d12-text">
              Nada mais foi afetado na sua conta. Se foi engano, desfaça antes de fechar.
            </p>
          </>
        )}
        {phase === "skipped" && (
          <>
            <p className="d12-kicker">Nada mudou</p>
            <p className="d12-title">Os 3 projetos continuam arquivados.</p>
            <p className="d12-text">Você pode retomar esta decisão quando quiser.</p>
          </>
        )}
      </div>

      <div className="d12-acts" role="group" aria-label="Ações do aviso">
        {phase === "ask" && (
          <>
            <button
              type="button"
              className="d12-act d12-act--danger"
              onClick={() => setPhase("done")}
            >
              Confirmar
            </button>
            <button type="button" className="d12-act" onClick={() => setPhase("skipped")}>
              Ignorar
            </button>
          </>
        )}
        {phase === "done" && (
          <>
            <button type="button" className="d12-act d12-act--ok" onClick={() => setPhase("ask")}>
              Desfazer
            </button>
            <button type="button" className="d12-act" onClick={() => setPhase("ask")}>
              Fechar
            </button>
          </>
        )}
        {phase === "skipped" && (
          <button type="button" className="d12-act" onClick={() => setPhase("ask")}>
            Reabrir aviso
          </button>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   13 · Comunicado Lacrado — bilhete com talão e picote
   ══════════════════════════════════════════════════════════════════════════ */
export function D13() {
  const [stuck, setStuck] = useState(true);
  return (
    <div className="d13 tone-warn">
      {stuck ? (
        <div className="d13-ticket">
          <div className="d13-stub" aria-hidden="true">
            <span>Comunicado · 12 abr</span>
          </div>
          <div className="d13-main">
            <p className="d13-kicker">Manutenção programada</p>
            <p className="d13-title">O painel de faturas fica fora do ar das 02h às 03h</p>
            <p className="d13-text">
              Boletos já emitidos seguem válidos. Você recebe um aviso quando o painel voltar.
            </p>
            <div className="d13-row">
              <button type="button" className="d13-link">
                Ver o que muda
              </button>
              <button type="button" className="d13-unstick" onClick={() => setStuck(false)}>
                <Icon name="close" size={12} stroke={2.2} /> Destacar
              </button>
            </div>
            <span className="d13-notch d13-notch--t" aria-hidden="true" />
            <span className="d13-notch d13-notch--b" aria-hidden="true" />
          </div>
        </div>
      ) : (
        <div className="ghost-row">
          <span>Comunicado destacado do mural.</span>
          <button type="button" className="ghost-btn" onClick={() => setStuck(true)}>
            <Icon name="undo" size={13} /> Colar de novo
          </button>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   14 · Cápsula Dinâmica — pílula que se abre no próprio lugar
   ══════════════════════════════════════════════════════════════════════════ */
export function D14() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  return (
    <div className="d14" role="region" aria-label="Demonstração de cápsula expansível">
      <div className="d14-status" aria-hidden="true">
        <span>9:41</span>
        <span className="d14-pill" />
        <span>5G ▮▮▮</span>
      </div>
      <div className="d14-stage">
        <div className="d14-ghost" aria-hidden="true">
          <b />
          <b />
          <b />
          <b />
          <b />
        </div>
        {dismissed ? (
          <button
            type="button"
            className="d14-again"
            onClick={() => {
              setDismissed(false);
              setOpen(false);
            }}
          >
            <Icon name="bell" size={13} /> Simular novo alerta
          </button>
        ) : (
          <div className="d14-cap" data-open={open}>
            <button
              type="button"
              className="d14-head"
              aria-expanded={open}
              aria-controls="d14-body"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="d14-ic" aria-hidden="true">
                <Icon name="check" size={13} stroke={2.4} />
              </span>
              <span className="d14-sum">{open ? "Pagamento aprovado" : "1 novo alerta · Pagamento"}</span>
              <span className="d14-chev" aria-hidden="true">
                <Icon name="chevron" size={14} />
              </span>
            </button>
            <div className="d14-body" id="d14-body" data-open={open} aria-hidden={!open}>
              <div className="d14-bodyin">
                <p className="d14-text">
                  R$ 248,90 em 3× sem juros. O recibo já está disponível para download.
                </p>
                <div className="d14-acts">
                  <button type="button" className="d14-act" tabIndex={open ? 0 : -1}>
                    Abrir recibo
                  </button>
                  <button
                    type="button"
                    className="d14-act d14-act--quiet"
                    tabIndex={open ? 0 : -1}
                    onClick={() => {
                      setDismissed(true);
                      setOpen(false);
                    }}
                  >
                    Dispensar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
