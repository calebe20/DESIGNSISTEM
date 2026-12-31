import type { DesignMeta } from "../types";
import { SNIPPETS } from "../data/snippets";

export function buildSingleDesignHtml(meta: DesignMeta): string {
  const code = SNIPPETS[meta.id];
  return `<!doctype html>
<html lang="pt-BR" data-theme="light">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${meta.num} · ${meta.name} — Exemplo offline (Coleção Sinal)</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; min-height: 100vh; display: grid; place-items: center;
    background: #f4f0e6; color: #191714; font-family: system-ui, sans-serif;
    padding: 32px 20px 120px;
  }
  .wrap { width: min(560px, 100%); display: grid; place-items: center; gap: 18px; }
  .meta { font: 600 11px ui-monospace, monospace; letter-spacing: .12em; text-transform: uppercase; color: #6a6359; text-align: center; }
  .note { font-size: 12px; color: #6a6359; max-width: 420px; text-align: center; line-height: 1.5; }
  .theme-btn { border: 1px solid #b7ae9d; background: #fcfbf7; color: #191714; border-radius: 99px; padding: 7px 14px; font-size: 12px; cursor: pointer; }
  /* Reset básico só do palco para centralizar banners full-width */
  .stage { width: 100%; display: flex; justify-content: center; position: relative; min-height: 80px; }
${code.css}
</style>
</head>
<body>
  <main class="wrap">
    <div style="display:flex;justify-content:space-between;width:100%;align-items:center">
      <span class="meta">Coleção Sinal · Estudo ${meta.num}</span>
      <button type="button" class="theme-btn" onclick="document.body.style.background = document.body.style.background === 'rgb(19, 18, 17)' ? '#f4f0e6' : '#131211'">Alternar fundo claro/escuro</button>
    </div>
    <h1 style="font-family: Georgia, serif; font-weight: 500; margin:0; font-size:32px;">${meta.name}</h1>
    <div class="stage">${code.html}</div>
    <p class="note">${meta.shine}<br/><strong>Exemplo autônomo:</strong> este arquivo contém todo o HTML, CSS e JS necessários e funciona sem internet.</p>
  </main>
<script>
${code.js}
</script>
</body>
</html>`;
}
