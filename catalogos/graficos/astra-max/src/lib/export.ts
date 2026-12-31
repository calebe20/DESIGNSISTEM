import type { SubjectStats } from './data'

function saveFile(contents: string, filename: string, type: string) {
  const blob = new Blob([contents], { type })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url; anchor.download = filename
  document.body.appendChild(anchor); anchor.click(); anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export function exportCsv(data: SubjectStats[]) {
  const header = 'Matéria;Tempo de estudo (minutos);Questões resolvidas;Taxa de acerto (%);Evolução (pontos percentuais)'
  const rows = data.map(subject => `${subject.name};${subject.minutes};${subject.questions};${subject.accuracy};${subject.trend}`)
  saveFile('\uFEFF' + [header, ...rows].join('\r\n'), 'estudopro-meu-progresso.csv', 'text/csv;charset=utf-8')
}

export async function downloadOffline(snapshot: Record<string, unknown>) {
  let html = document.documentElement.cloneNode(true) as HTMLElement
  const externalApp = html.querySelector('script[type="module"][src]')
  if (externalApp) {
    const response = await fetch('/estudopro.html')
    if (!response.ok) throw new Error('A versão offline ainda não foi compilada.')
    const source = await response.text()
    const parsed = new DOMParser().parseFromString(source, 'text/html')
    if (parsed.querySelector('script[type="module"][src]')) throw new Error('O arquivo precisa estar autocontido.')
    html = parsed.documentElement
  }
  html.setAttribute('lang', 'pt-BR')
  html.querySelector('#root')?.replaceChildren()
  html.querySelectorAll('script[data-element-picker], script[src], link[rel="modulepreload"], #estudopro-snapshot, .vite-error-overlay, vite-plugin-checker-error-overlay').forEach(element => element.remove())
  html.querySelector('body')?.removeAttribute('style')
  const state = document.createElement('script')
  state.id = 'estudopro-snapshot'; state.type = 'application/json'; state.textContent = JSON.stringify(snapshot).replace(/</g, '\\u003c')
  html.querySelector('head')?.appendChild(state)
  const favicon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="11" fill="#38654b"/><path d="M20 12c-4-3-8-3-11-2v17c4-1 7 0 11 3 4-3 7-4 11-3V10c-3-1-7-1-11 2Zm0 0v18" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>'
  html.querySelector('link[rel="icon"]')?.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(favicon)}`)
  saveFile('<!DOCTYPE html>\n' + html.outerHTML, 'estudopro-graficos.html', 'text/html;charset=utf-8')
}
