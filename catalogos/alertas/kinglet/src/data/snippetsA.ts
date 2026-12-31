export interface CodeSet {
  html: string;
  css: string;
  js: string;
}

export const SNIPPETS_A: Record<string, CodeSet> = {
  "caderno-aberto": {
    html: `<aside class="callout callout--info" role="status" data-callout>
  <button class="callout__emoji" type="button" aria-label="Trocar emoji do callout">💡</button>
  <div class="callout__body">
    <strong class="callout__title">Blocos sincronizados com o time</strong>
    <p class="callout__text">Edições aparecem no manual de operações sem alterar o original.</p>
    <a class="callout__link" href="#convencoes">Ver convenções →</a>
  </div>
  <button class="callout__close" type="button" aria-label="Dispensar">×</button>
</aside>`,
    css: `.callout {
  --bg: #e7f0f3; --fg: #133b4c;
  display: flex; align-items: flex-start; gap: 12px;
  position: relative; padding: 16px 44px 16px 16px;
  border-radius: 10px; background: var(--bg); color: var(--fg);
}
.callout--success { --bg: #e7f3ea; --fg: #144229; }
.callout--warning { --bg: #fcf1d6; --fg: #4a2f00; }
.callout--error   { --bg: #fbe9e4; --fg: #66190e; }
.callout__emoji {
  width: 40px; height: 40px; font-size: 23px; flex: none;
  border: 0; border-radius: 8px; cursor: pointer; background: #fff;
  box-shadow: 0 1px 3px rgb(0 0 0 / .12);
}
.callout__title { display: block; font-size: 14px; font-weight: 600; }
.callout__text  { margin: 4px 0 8px; font-size: 13px; line-height: 1.5; }
.callout__link  { color: var(--fg); font-weight: 600; font-size: 12px; text-underline-offset: 4px; }
.callout__close { position: absolute; top: 10px; right: 10px; border: 0; background: none; font-size: 20px; cursor: pointer; }`,
    js: `document.querySelectorAll('[data-callout]').forEach((el) => {
  const emojiBtn = el.querySelector('.callout__emoji');
  const emojis = ['💡', '📌', '🪴', '🧭'];
  let i = 0;
  emojiBtn.addEventListener('click', () => {
    emojiBtn.textContent = emojis[++i % emojis.length];
  });
  el.querySelector('.callout__close').addEventListener('click', () => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 200ms ease';
    setTimeout(() => { el.hidden = true; }, 200);
  });
});`,
  },

  "prumo-4px": {
    html: `<div class="carbon-note carbon-note--error" role="alert" data-carbon>
  <span class="carbon-note__code">ERR-401</span>
  <svg class="carbon-note__icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <path d="M8 1.5l6.5 6.5-6.5 6.5L1.5 8z"/><path d="M8 4.5v4M8 10.5v.5"/>
  </svg>
  <div class="carbon-note__content">
    <strong>Token de acesso expirado.</strong>
    <span>Renove a chave para restabelecer as integrações.</span>
    <button class="carbon-note__action" type="button">Renovar chave →</button>
  </div>
  <button class="carbon-note__close" type="button" aria-label="Fechar notificação">✕</button>
</div>`,
    css: `.carbon-note {
  --surface: #fbe9e4; --ink: #66190e; --bar: #be3520;
  position: relative; display: flex; gap: 12px; align-items: flex-start;
  padding: 14px 44px 14px 16px; border-left: 4px solid var(--bar);
  background: var(--surface); color: var(--ink);
  border-radius: 0; box-shadow: none; font: 14px/1.4 system-ui, sans-serif;
}
.carbon-note--info    { --surface: #e7f0f3; --ink: #133b4c; --bar: #1f647e; }
.carbon-note--success { --surface: #e7f3ea; --ink: #144229; --bar: #237148; }
.carbon-note--warning { --surface: #fcf1d6; --ink: #4a2f00; --bar: #d69612; }
.carbon-note__code    { position: absolute; top: 4px; right: 36px; font: 10px ui-monospace, monospace; opacity: .85; }
.carbon-note__icon    { flex: none; margin-top: 2px; }
.carbon-note__content strong { margin-right: 6px; }
.carbon-note__action  {
  display: block; margin-top: 8px; padding: 0; border: 0; background: none;
  color: inherit; font: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; cursor: pointer;
}
.carbon-note__close {
  position: absolute; top: 0; right: 0; width: 36px; height: 36px;
  border: 0; background: transparent; color: inherit; cursor: pointer; font-size: 15px;
}
.carbon-note__close:hover { background: rgb(0 0 0 / .08); }`,
    js: `document.querySelectorAll('[data-carbon]').forEach((note) => {
  note.querySelector('.carbon-note__close').addEventListener('click', () => note.remove());
  note.querySelector('.carbon-note__action').addEventListener('click', (e) => {
    e.currentTarget.textContent = 'Chave renovada ✓';
  });
});`,
  },

  "pilha-sonora": {
    html: `<button type="button" class="btn-fire" onclick="pushToast()">Disparar toast</button>
<ol class="sonner-stack" id="sonner-stack" aria-live="polite" aria-label="Notificações"></ol>
<template id="toast-tpl">
  <li class="sonner-toast" role="status">
    <span class="sonner-toast__icon"></span>
    <div class="sonner-toast__text"><strong></strong><p></p></div>
    <button type="button" class="sonner-toast__action">Desfazer</button>
    <button type="button" class="sonner-toast__close" aria-label="Dispensar">×</button>
  </li>
</template>`,
    css: `.sonner-stack {
  position: fixed; bottom: 24px; right: 24px; z-index: 9999;
  width: min(356px, calc(100vw - 32px)); height: 140px;
  list-style: none; margin: 0; padding: 0; pointer-events: none;
}
.sonner-toast {
  position: absolute; left: 0; right: 0; bottom: 0;
  display: flex; align-items: center; gap: 10px; min-height: 64px;
  padding: 12px 14px; border-radius: 12px;
  background: #fcfbf7; color: #191714; border: 1px solid #dfd8ca;
  box-shadow: 0 14px 30px -16px rgb(0 0 0 / .3);
  pointer-events: auto;
  transition: transform 320ms cubic-bezier(.22,1,.36,1), opacity 220ms ease;
}
.sonner-toast[data-sev="success"] .sonner-toast__icon { color: #237148; }
.sonner-toast[data-sev="error"]   .sonner-toast__icon { color: #be3520; }
.sonner-toast strong { display: block; font-size: 13px; }
.sonner-toast p { margin: 2px 0 0; font-size: 12px; color: #5c554b; }
.sonner-toast__text { flex: 1; min-width: 0; }
.sonner-toast__action {
  border: 0; border-radius: 8px; padding: 6px 10px; font-size: 12px; font-weight: 600;
  background: #191714; color: #fcfbf7; cursor: pointer;
}
.sonner-toast__close { border: 0; background: none; font-size: 18px; color: #6a6359; cursor: pointer; }`,
    js: `const stack = document.getElementById('sonner-stack');
const palette = { info: 'ℹ️', success: '✅', warning: '⚠️', error: '⛔' };
let toasts = [];

function renderStack(expanded = false) {
  stack.innerHTML = '';
  toasts.slice(0, 3).forEach((t, i) => {
    const li = document.getElementById('toast-tpl').content.firstElementChild.cloneNode(true);
    li.dataset.sev = t.sev;
    li.querySelector('.sonner-toast__icon').textContent = palette[t.sev];
    li.querySelector('strong').textContent = t.title;
    li.querySelector('p').textContent = t.body;
    li.style.zIndex = 10 - i;
    li.style.transform = expanded
      ? \`translateY(\${-i * 74}px)\`
      : \`translateY(\${-i * 12}px) scale(\${1 - i * 0.05})\`;
    li.style.opacity = i > 1 && !expanded ? '0' : '1';
    li.querySelector('.sonner-toast__close').onclick = () => {
      toasts = toasts.filter((x) => x.id !== t.id); renderStack();
    };
    li.querySelector('.sonner-toast__action').onclick = () => li.querySelector('strong') && (toasts = toasts.filter(x => x.id !== t.id), renderStack());
    stack.appendChild(li);
  });
}
stack.onmouseenter = () => renderStack(true);
stack.onmouseleave = () => renderStack(false);
function pushToast(sev = 'success', title = 'Alterações salvas', body = 'Sincronizado agora mesmo.') {
  toasts.unshift({ id: crypto.randomUUID(), sev, title, body });
  renderStack(true);
}`,
  },

  "faixa-edificio": {
    html: `<header class="appbar">Console Sinal <span>produção</span></header>
<section class="m3-banner m3-banner--info" role="region" aria-label="Aviso do produto" data-m3>
  <span class="m3-banner__badge" aria-hidden="true">i</span>
  <div class="m3-banner__text">
    <strong>Novo painel de faturamento disponível</strong>
    <p>A visualização clássica continua ativa até 30 de junho.</p>
  </div>
  <div class="m3-banner__actions">
    <button type="button" class="m3-btn m3-btn--text" data-dismiss>Agora não</button>
    <button type="button" class="m3-btn m3-btn--filled">Experimentar novo</button>
  </div>
</section>`,
    css: `.appbar { padding: 12px 20px; font-weight: 600; border-bottom: 1px solid #dfd8ca; }
.m3-banner {
  --bg: #e7f0f3; --fg: #133b4c; --solid: #1b566d; --on-solid: #fff;
  display: flex; align-items: center; flex-wrap: wrap; gap: 16px;
  width: 100%; box-sizing: border-box; padding: 12px 20px;
  background: var(--bg); color: var(--fg);
  font-family: system-ui, sans-serif;
}
.m3-banner--success { --bg: #e7f3ea; --fg: #144229; --solid: #1c5b38; }
.m3-banner--warning { --bg: #fcf1d6; --fg: #4a2f00; --solid: #6b4400; }
.m3-banner--error   { --bg: #fbe9e4; --fg: #66190e; --solid: #ad2b19; }
.m3-banner__badge {
  width: 36px; height: 36px; border-radius: 999px; display: grid; place-items: center;
  font-weight: 700; border: 2px solid currentColor; flex: none;
}
.m3-banner__text { flex: 1 1 220px; }
.m3-banner__text strong { font-size: 14px; }
.m3-banner__text p { margin: 2px 0 0; font-size: 13px; }
.m3-banner__actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.m3-btn { border: 0; border-radius: 999px; padding: 9px 18px; font-weight: 600; font-size: 13px; cursor: pointer; }
.m3-btn--text { background: transparent; color: var(--fg); }
.m3-btn--filled { background: var(--solid); color: var(--on-solid); }`,
    js: `document.querySelectorAll('[data-m3]').forEach((b) => {
  b.querySelector('[data-dismiss]').addEventListener('click', () => {
    b.style.transition = 'max-height 220ms ease, opacity 200ms ease, padding 220ms ease';
    b.style.overflow = 'hidden';
    b.style.maxHeight = b.scrollHeight + 'px';
    requestAnimationFrame(() => {
      b.style.maxHeight = '0'; b.style.opacity = '0'; b.style.paddingBlock = '0';
    });
    setTimeout(() => b.remove(), 240);
  });
});`,
  },

  "orbita-flutuante": {
    html: `<div class="orbit-card" role="status" data-orbit>
  <div class="orbit-card__icon" aria-hidden="true">✓</div>
  <div class="orbit-card__body">
    <div class="orbit-card__top">
      <strong>Ciclo de faturas sincronizado</strong><kbd>⌘J</kbd>
    </div>
    <p>128 cobranças reconciliadas sem divergências.</p>
    <div class="orbit-card__footer">
      <button type="button" class="orbit-card__primary">Ver relatório</button>
      <button type="button" class="orbit-card__ghost">Ignorar</button>
    </div>
  </div>
</div>`,
    css: `.orbit-card {
  position: fixed; top: 72px; right: 24px; z-index: 80;
  display: flex; gap: 12px; width: 330px; padding: 14px 15px;
  border-radius: 14px;
  background: color-mix(in srgb, #fcfbf7 90%, transparent);
  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 0 0 1px rgb(25 23 20 / 10%), 0 24px 50px -18px rgb(12 16 22 / .35),
    inset 0 1px 0 rgb(255 255 255 / .8);
  transition: transform 180ms ease, box-shadow 180ms ease;
}
.orbit-card:hover { transform: translateY(-2px); }
.orbit-card__icon {
  width: 34px; height: 34px; flex: none; border-radius: 10px;
  display: grid; place-items: center; font-weight: 700;
  background: #1c5b38; color: #fff;
}
.orbit-card__body { flex: 1; min-width: 0; }
.orbit-card__top { display: flex; justify-content: space-between; gap: 8px; font-size: 13px; }
.orbit-card kbd { font: 10px ui-monospace, monospace; border: 1px solid #d8d0c2; border-radius: 4px; padding: 1px 5px; }
.orbit-card p { margin: 4px 0 10px; font-size: 12px; color: #5f584e; }
.orbit-card__footer { display: flex; justify-content: space-between; border-top: 1px solid #ece6da; padding-top: 8px; }
.orbit-card__primary { background: #191714; color: #fcfbf7; border: 0; border-radius: 6px; padding: 5px 10px; font-size: 11px; cursor: pointer; }
.orbit-card__ghost { background: none; border: 0; font-size: 11px; color: #6a6359; cursor: pointer; }`,
    js: `document.querySelectorAll('[data-orbit]').forEach((c) => {
  c.querySelector('.orbit-card__ghost').onclick = () => c.remove();
  c.querySelector('.orbit-card__primary').onclick = () => {
    c.querySelector('strong').textContent = 'Relatório aberto';
  };
});`,
  },

  "linha-seca": {
    html: `<div class="field">
  <label class="field__label" for="email-empresa">E-mail corporativo</label>
  <input class="field__input" id="email-empresa" type="email" value="ana@" aria-invalid="true" aria-describedby="email-hint" />
  <div class="field__slot">
    <p class="inline-one inline-one--error" id="email-hint" role="alert">
      <span class="inline-one__msg">Falta o domínio após o @ no endereço.</span>
      <button type="button" class="inline-one__fix">Corrigir domínio</button>
    </p>
  </div>
</div>`,
    css: `.field { max-width: 340px; font-family: system-ui, sans-serif; }
.field__label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 6px; }
.field__input {
  width: 100%; box-sizing: border-box; height: 36px; padding: 0 12px;
  border-radius: 7px; border: 1.5px solid #be3520; font-size: 13px;
}
.field__input[aria-invalid="false"] { border-color: #237148; }
.field__slot { height: 36px; margin-top: 6px; } /* altura fixa = zero salto */
.inline-one {
  --bg: #fbe9e4; --fg: #66190e;
  margin: 0; height: 32px; display: flex; align-items: center; gap: 8px;
  padding: 0 10px; border-radius: 6px; background: var(--bg); color: var(--fg);
  font-size: 12px;
}
.inline-one--success { --bg: #e7f3ea; --fg: #144229; }
.inline-one__msg { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.inline-one__fix { flex: none; background: none; border: 0; color: inherit; font-weight: 700; font-size: 12px; text-decoration: underline; cursor: pointer; }`,
    js: `const input = document.getElementById('email-empresa');
const hint = document.getElementById('email-hint');
const msg = hint.querySelector('.inline-one__msg');
const fix = hint.querySelector('.inline-one__fix');

function validate() {
  const ok = /^[^@\\s]+@[^@\\s]+\\.[a-z]{2,}$/i.test(input.value.trim());
  input.setAttribute('aria-invalid', String(!ok));
  hint.classList.toggle('inline-one--success', ok);
  hint.classList.toggle('inline-one--error', !ok);
  msg.textContent = ok ? 'E-mail verificado e disponível.' : 'Falta o domínio após o @ no endereço.';
  fix.textContent = ok ? 'Trocar' : 'Corrigir';
}
input.addEventListener('input', validate);
fix.addEventListener('click', () => { input.value = 'ana@empresa.com.br'; validate(); input.focus(); });`,
  },

  "gaveta-tecnica": {
    html: `<section class="tech-alert" data-tech>
  <div class="tech-alert__summary">
    <strong>Gateway de pagamento não respondeu (504)</strong>
    <p>Nenhum valor foi cobrado. Você pode tentar novamente.</p>
    <div class="tech-alert__row">
      <button type="button" class="tech-alert__retry">Tentar novamente</button>
      <button type="button" class="tech-alert__toggle" aria-expanded="false" aria-controls="tech-trace">Ver detalhes</button>
    </div>
  </div>
  <div class="tech-alert__drawer" id="tech-trace">
    <div class="tech-alert__inner">
      <pre class="tech-alert__code">504 Gateway Timeout · timeout após 5002ms
  at ChargeClient.send (src/net/client.ts:118)
  at checkout.submit (src/flows/checkout.ts:64)</pre>
    </div>
  </div>
</section>`,
    css: `.tech-alert { border: 1px solid #f0b8ac; border-radius: 8px; overflow: hidden; background: #fcfbf7; max-width: 420px; font: 13px/1.45 system-ui, sans-serif; }
.tech-alert__summary { padding: 14px 16px; }
.tech-alert__summary strong { color: #66190e; }
.tech-alert__summary p { margin: 4px 0 10px; color: #5d554b; font-size: 12px; }
.tech-alert__row { display: flex; justify-content: space-between; align-items: center; }
.tech-alert__retry { background: #ad2b19; color: #fff; border: 0; border-radius: 6px; padding: 6px 12px; font-weight: 600; cursor: pointer; }
.tech-alert__toggle { background: none; border: 0; color: #133b4c; font-weight: 600; cursor: pointer; }
.tech-alert__drawer { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 260ms ease; }
.tech-alert__drawer[data-open="true"] { grid-template-rows: 1fr; }
.tech-alert__inner { overflow: hidden; }
.tech-alert__code {
  margin: 0 12px 12px; padding: 12px; border-radius: 6px; background: #121518; color: #e4ecf5;
  font: 11px/1.5 ui-monospace, monospace; max-height: 140px; overflow: auto;
}`,
    js: `document.querySelectorAll('[data-tech]').forEach((box) => {
  const btn = box.querySelector('.tech-alert__toggle');
  const drawer = box.querySelector('.tech-alert__drawer');
  drawer.dataset.open = 'false';
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Ocultar detalhes' : 'Ver detalhes';
    drawer.dataset.open = String(open);
  });
  box.querySelector('.tech-alert__retry').addEventListener('click', (e) => {
    e.currentTarget.textContent = 'Tentando…';
    setTimeout(() => {
      box.querySelector('strong').textContent = 'Sincronização concluída com sucesso';
      e.currentTarget.textContent = 'Resolvido ✓';
    }, 900);
  });
});`,
  },
};
