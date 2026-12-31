import type { CodeSet } from "./snippetsA";

export const SNIPPETS_B: Record<string, CodeSet> = {
  ampulheta: {
    html: `<div class="hourglass" data-sev="success" role="status" data-hourglass>
  <div class="hourglass__inner">
    <strong class="hourglass__title">Arquivo exportado com sucesso</strong>
    <p class="hourglass__body">Passe o mouse para pausar a despedida.</p>
    <button type="button" class="hourglass__action">Baixar agora</button>
  </div>
  <div class="hourglass__track"><div class="hourglass__bar"></div></div>
</div>`,
    css: `.hourglass {
  --bg: #e7f3ea; --fg: #144229; --accent: #237148; --track: #b2d6bc;
  position: relative; width: 320px; border-radius: 12px; overflow: hidden;
  background: var(--bg); color: var(--fg); font-family: system-ui, sans-serif;
}
.hourglass[data-sev="warning"] { --bg: #fcf1d6; --fg: #4a2f00; --accent: #8a5700; --track: #e5c77f; }
.hourglass__inner { padding: 14px 16px; }
.hourglass__title { font-size: 13.5px; }
.hourglass__body { margin: 4px 0 10px; font-size: 12px; }
.hourglass__action { border: 0; border-radius: 6px; background: var(--fg); color: var(--bg); padding: 6px 12px; font-size: 12px; font-weight: 600; cursor: pointer; }
.hourglass__track { height: 4px; background: var(--track); }
.hourglass__bar { height: 100%; width: 100%; background: var(--accent); }`,
    js: `document.querySelectorAll('[data-hourglass]').forEach((el) => {
  const bar = el.querySelector('.hourglass__bar');
  const TOTAL = 8000;
  let remaining = TOTAL, last = performance.now(), paused = false;

  setInterval(() => {
    const now = performance.now();
    const dt = now - last;
    last = now;
    if (!paused) {
      remaining = Math.max(0, remaining - dt);
      bar.style.width = (remaining / TOTAL) * 100 + '%';
      if (remaining === 0) el.remove();
    }
  }, 40);

  el.addEventListener('mouseenter', () => { paused = true; });
  el.addEventListener('mouseleave', () => { paused = false; });
  el.addEventListener('focusin',  () => { paused = true; });
  el.addEventListener('focusout', () => { paused = false; });
});`,
  },

  "grito-de-tinta": {
    html: `<aside class="brutal" data-brutal style="--slab:#FFD338">
  <div class="brutal__stripes" aria-hidden="true"></div>
  <div class="brutal__body">
    <span class="brutal__tag">ATENÇÃO</span>
    <h3 class="brutal__title">PARE. CONFERE.</h3>
    <p class="brutal__text">Esse formulário apaga o rascunho sem volta.</p>
    <button type="button" class="brutal__btn">ENTENDI</button>
  </div>
</aside>`,
    css: `.brutal {
  display: flex; max-width: 360px;
  border: 3px solid #151310; background: var(--slab, #ffd338);
  box-shadow: 6px 6px 0 #151310; color: #151310;
}
.brutal__stripes {
  width: 28px; flex: none; border-right: 3px solid #151310;
  background: repeating-linear-gradient(-45deg, #151310 0 7px, var(--slab, #ffd338) 7px 14px);
}
.brutal__body { padding: 14px 16px; }
.brutal__tag { display: inline-block; background: #151310; color: var(--slab, #ffd338); padding: 2px 8px; font: 700 10px ui-monospace, monospace; transform: rotate(-3deg); }
.brutal__title { margin: 8px 0 6px; font: 900 28px/0.95 system-ui, sans-serif; letter-spacing: -0.04em; }
.brutal__text { margin: 0 0 12px; font-size: 12px; font-weight: 700; }
.brutal__btn {
  border: 2px solid #151310; box-shadow: 3px 3px 0 #151310;
  background: #151310; color: #fff; font-weight: 900; padding: 7px 14px; cursor: pointer;
  transition: transform 100ms, box-shadow 100ms;
}
.brutal__btn:active { transform: translate(3px, 3px); box-shadow: 0 0 0 #151310; }`,
    js: `document.querySelectorAll('[data-brutal]').forEach((el) => {
  const colors = { info: '#8FD8F8', success: '#7CE8A8', warning: '#FFD338', error: '#FF6B4A' };
  el.style.setProperty('--slab', colors.warning);
  el.querySelector('.brutal__btn').addEventListener('click', () => {
    el.style.setProperty('--slab', colors.success);
    el.querySelector('.brutal__title').textContent = 'DEU CERTO.';
  });
});`,
  },

  "farol-aaa": {
    html: `<div class="aaa-alert" role="region" aria-labelledby="aaa-title" tabindex="-1">
  <div class="aaa-alert__top">
    <svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 2L39 37H1L20 2z" fill="#000"/>
      <path d="M20 14v11M20 30v1" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </svg>
    <span class="aaa-alert__level">ATENÇÃO</span>
  </div>
  <h3 class="aaa-alert__title" id="aaa-title">Confira antes de confirmar o envio</h3>
  <p class="aaa-alert__text">Este envio não poderá ser cancelado depois de concluído.</p>
  <button type="button" class="aaa-alert__btn">Revisar envio agora</button>
</div>`,
    css: `.aaa-alert {
  max-width: 360px; padding: 16px; background: #fff; color: #000;
  border: 3px solid #000; font-family: system-ui, sans-serif;
}
.aaa-alert__top { display: flex; align-items: center; gap: 10px; }
.aaa-alert__level { background: #000; color: #fff; font-weight: 700; font-size: 11px; letter-spacing: .12em; padding: 4px 8px; }
.aaa-alert__title { margin: 10px 0 6px; font-size: 16px; font-weight: 800; }
.aaa-alert__text { margin: 0 0 14px; font-size: 14px; line-height: 1.45; }
.aaa-alert__btn { background: #000; color: #fff; border: 2px solid #000; min-height: 44px; padding: 10px 16px; font-weight: 700; font-size: 14px; cursor: pointer; }
/* Foco impossível de perder (21:1) */
.aaa-alert button:focus-visible {
  outline: 4px solid #000; outline-offset: 3px;
  box-shadow: 0 0 0 7px #fff;
}
@media (prefers-color-scheme: dark) {
  .aaa-alert { background: #000; color: #fff; border-color: #fff; }
  .aaa-alert__level, .aaa-alert__btn { background: #fff; color: #000; }
  .aaa-alert button:focus-visible { outline-color: #fff; box-shadow: 0 0 0 7px #000; }
}`,
    js: `// Para navegação assistida, leve o foco ao título quando o erro bloquear a página:
function anunciarErroGrave() {
  const titulo = document.getElementById('aaa-title');
  titulo.setAttribute('tabindex', '-1');
  titulo.focus({ preventScroll: false });
}`,
  },

  "editorial-margem": {
    html: `<figure class="margem" data-margem>
  <div class="margem__selo" aria-hidden="true">✦</div>
  <p class="margem__eyebrow">Nota da redação</p>
  <blockquote class="margem__quote">Uma nota sobre esta edição.</blockquote>
  <p class="margem__text">Os gráficos abaixo usam dados revisados em abril e substituem a estimativa anterior.</p>
  <figcaption class="margem__foot">
    <a href="#metodologia">Ler metodologia</a>
    <button type="button" class="margem__dismiss">Dispensar</button>
  </figcaption>
</figure>`,
    css: `.margem {
  --seal: #1b566d;
  max-width: 360px; margin: 0; padding: 22px 24px 16px;
  background: #efeae0; color: #191714;
  font-family: "Iowan Old Style", Georgia, serif;
}
.margem__selo {
  float: left; width: 34px; height: 34px; margin-right: 12px; border-radius: 50%;
  display: grid; place-items: center; background: var(--seal); color: #fff; font-size: 16px;
}
.margem__eyebrow { margin: 8px 0 0; font: 700 10px/1.4 system-ui, sans-serif; letter-spacing: .18em; text-transform: uppercase; color: #133b4c; }
.margem__quote { clear: both; margin: 16px 0 8px; font-style: italic; font-size: 24px; line-height: 1.12; }
.margem__text { margin: 0 0 14px; font-size: 14px; line-height: 1.5; }
.margem__foot { display: flex; justify-content: space-between; border-top: 1px solid #cfc6b6; padding-top: 10px; font: italic 14px Georgia, serif; }
.margem__foot a { color: #191714; text-underline-offset: 4px; }
.margem__dismiss { background: none; border: 0; font: 700 10px system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; cursor: pointer; color: #4a453e; }`,
    js: `document.querySelectorAll('[data-margem]').forEach((m) => {
  m.querySelector('.margem__dismiss').addEventListener('click', () => {
    m.style.transition = 'opacity 300ms ease, filter 300ms ease';
    m.style.opacity = '0'; m.style.filter = 'blur(2px)';
    setTimeout(() => m.remove(), 320);
  });
});`,
  },

  "pacto-duplo": {
    html: `<section class="pacto" data-pacto aria-label="Publicação pendente">
  <div class="pacto__body">
    <strong>Publicar 3 alterações pendentes no ar?</strong>
    <p>O rascunho passará a ser visto por todos os clientes.</p>
  </div>
  <div class="pacto__actions">
    <button type="button" class="pacto__ignore">Ignorar</button>
    <button type="button" class="pacto__confirm">Publicar agora</button>
  </div>
</section>`,
    css: `.pacto {
  max-width: 420px; border: 1.5px solid #e5c77f; border-radius: 12px; overflow: hidden;
  font-family: system-ui, sans-serif; background: #fffdf8;
}
.pacto__body { padding: 14px 16px; background: #fcf1d6; color: #4a2f00; }
.pacto__body strong { font-size: 14px; }
.pacto__body p { margin: 4px 0 0; font-size: 12px; color: #5d3d04; }
.pacto__actions { display: flex; justify-content: flex-end; gap: 10px; padding: 10px 12px; border-top: 1px solid #e5c77f; }
.pacto__ignore { background: #fff; color: #191714; border: 1.5px solid #b7ae9d; border-radius: 8px; padding: 8px 14px; font-weight: 600; cursor: pointer; }
.pacto__confirm { background: #6b4400; color: #fff; border: 0; border-radius: 8px; padding: 8px 16px; font-weight: 600; cursor: pointer; }
.pacto--done .pacto__body { background: #e7f3ea; color: #144229; }`,
    js: `document.querySelectorAll('[data-pacto]').forEach((el) => {
  const body = el.querySelector('.pacto__body');
  const actions = el.querySelector('.pacto__actions');

  function respond(accepted) {
    body.setAttribute('role', 'status');
    body.setAttribute('aria-live', 'polite');
    if (accepted) {
      el.classList.add('pacto--done');
      body.innerHTML = '<strong>✓ Publicado no ar há 0s.</strong><p>Confirmação imediata, no mesmo lugar.</p>';
    } else {
      body.innerHTML = '<strong>Ignorado — seu rascunho continua salvo.</strong><p>Nenhuma mudança foi publicada.</p>';
    }
    actions.innerHTML = '<button type="button" class="pacto__ignore" data-undo>Desfazer</button>';
    actions.querySelector('[data-undo]').onclick = reset;
  }

  function reset() {
    el.classList.remove('pacto--done');
    body.removeAttribute('aria-live');
    body.innerHTML = '<strong>Publicar 3 alterações pendentes no ar?</strong><p>O rascunho passará a ser visto por todos os clientes.</p>';
    actions.innerHTML = '<button type="button" class="pacto__ignore">Ignorar</button><button type="button" class="pacto__confirm">Publicar agora</button>';
    bind();
  }

  function bind() {
    el.querySelector('.pacto__ignore').onclick = () => respond(false);
    el.querySelector('.pacto__confirm').onclick = () => respond(true);
  }
  bind();
});`,
  },

  "pulso-ambiente": {
    html: `<div class="orbita" data-state="success" data-orbita>
  <div class="orbita__aura" aria-hidden="true"></div>
  <div class="orbita__ring" aria-hidden="true"></div>
  <div class="orbita__core" aria-hidden="true">✓</div>
  <button type="button" data-set="info"    class="orbita__sat" style="--x:0px;  --y:-54px" aria-label="Informação">i</button>
  <button type="button" data-set="success" class="orbita__sat" style="--x:54px; --y:0"    aria-label="Sucesso">✓</button>
  <button type="button" data-set="warning" class="orbita__sat" style="--x:0px;  --y:54px"  aria-label="Atenção">!</button>
  <button type="button" data-set="error"   class="orbita__sat" style="--x:-54px;--y:0"    aria-label="Erro">×</button>
  <p class="orbita__label">Tudo em compasso</p>
</div>`,
    css: `.orbita {
  --tone: #1c5b38; position: relative; width: 170px; height: 205px; margin: 16px auto;
}
.orbita[data-state="info"]    { --tone: #1b566d; }
.orbita[data-state="warning"] { --tone: #8a5700; }
.orbita[data-state="error"]   { --tone: #ad2b19; }
.orbita__aura {
  position: absolute; top: 18px; left: 18px; width: 134px; height: 134px; border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--tone) 45%, transparent), transparent 70%);
  animation: breathe 3.8s ease-in-out infinite;
}
.orbita__ring { position: absolute; top: 28px; left: 28px; width: 114px; height: 114px; border-radius: 50%; border: 1px dashed var(--tone); opacity: .4; }
.orbita__core {
  position: absolute; top: 53px; left: 53px; width: 64px; height: 64px; border-radius: 50%;
  display: grid; place-items: center; font-size: 28px; background: var(--tone); color: #fff;
}
.orbita__sat {
  position: absolute; top: 85px; left: 85px; width: 28px; height: 28px; margin: -14px 0 0 -14px;
  transform: translate(var(--x), var(--y)); border-radius: 50%; border: 1px solid #ccc; background: #fcfbf7; cursor: pointer; font-weight: 700;
}
.orbita__label { position: absolute; top: 158px; width: 100%; text-align: center; font: italic 20px Georgia, serif; }
@keyframes breathe { 0%, 100% { transform: scale(.96); } 50% { transform: scale(1.08); } }
@media (prefers-reduced-motion: reduce) { .orbita__aura { animation: none; } }`,
    js: `document.querySelectorAll('[data-orbita]').forEach((o) => {
  const label = o.querySelector('.orbita__label');
  const names = { info: 'Modo observação', success: 'Tudo em compasso', warning: 'Oscilação percebida', error: 'Nó principal isolado' };
  const glyphs = { info: 'i', success: '✓', warning: '!', error: '×' };
  o.querySelectorAll('[data-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = btn.dataset.set;
      o.dataset.state = s;
      o.querySelector('.orbita__core').textContent = glyphs[s];
      label.textContent = names[s];
    });
  });
});`,
  },

  "recibo-oficina": {
    html: `<div class="printer-slot" aria-hidden="true"></div>
<article class="receipt" data-receipt>
  <p class="receipt__brand">OFICINA SINAL</p>
  <p class="receipt__sub">RECIBO Nº 004891</p>
  <hr class="receipt__dash" />
  <p class="receipt__title">PAGAMENTO APROVADO</p>
  <p class="receipt__stamp">PAGO</p>
  <p class="receipt__body">Comprovante válido em todo território nacional.</p>
  <hr class="receipt__dash" />
  <div class="receipt__row"><span>TOTAL</span><strong>R$ 120,00</strong></div>
  <div class="receipt__row"><span>TAXA</span><strong>R$ 0,00</strong></div>
  <div class="receipt__actions">
    <button type="button" data-print>Reimprimir</button>
  </div>
</article>`,
    css: `.receipt {
  width: 232px; margin: 0 auto; padding: 12px 14px;
  background: #fdfbf3; color: #211f1b;
  font-family: ui-monospace, Menlo, Consolas, monospace; text-align: center;
  box-shadow: 0 14px 26px -14px rgb(0 0 0 / .4);
}
.receipt__brand { margin: 0; font-weight: 800; letter-spacing: 2px; font-size: 12px; }
.receipt__sub { margin: 2px 0 0; font-size: 9px; }
.receipt__dash { border: 0; border-top: 1px dashed #8b8478; margin: 8px 0; }
.receipt__title { font-weight: 800; font-size: 12px; margin: 4px 0; }
.receipt__stamp { display: inline-block; border: 2px solid #211f1b; padding: 2px 8px; font-weight: 900; letter-spacing: 3px; transform: rotate(-3deg); margin: 4px 0; }
.receipt__body { font-size: 10px; line-height: 1.4; }
.receipt__row { display: flex; justify-content: space-between; font-size: 10px; }
.receipt__actions { margin-top: 10px; }
.receipt__actions button { background: none; border: 0; font: inherit; text-decoration: underline; cursor: pointer; }`,
    js: `document.querySelectorAll('[data-receipt]').forEach((r) => {
  const lines = [...r.querySelectorAll('.receipt__title, .receipt__stamp, .receipt__body, .receipt__row')];
  r.querySelector('[data-print]').addEventListener('click', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lines.forEach((line, i) => {
      line.style.opacity = '0';
      setTimeout(() => {
        line.style.transition = 'opacity 120ms linear';
        line.style.opacity = '1';
      }, i * 110);
    });
  });
});`,
  },
};
