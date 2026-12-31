export type Period = 'year' | 'semester' | 'quarter' | 'month'
export type StudyDay = { date: string; minutes: number; questions: number; flashcards: number }
export type StudyStats = { minutes: number; questions: number; flashcards: number; activeDays: number; streak: number; bestStreak: number; totalDays: number }
export type Subject = { id: string; name: string; color: string; ink: string; weight: number; questionWeight: number; accuracy: number; trend: number; topics: string[] }
export type SubjectStats = Subject & { minutes: number; questions: number }

export const subjects: Subject[] = [
  { id: 'matematica', name: 'Matemática', color: '#83a68a', ink: '#496f51', weight: 32, questionWeight: 28, accuracy: 88, trend: 8, topics: ['Álgebra', 'Geometria plana', 'Porcentagem'] },
  { id: 'portugues', name: 'Português', color: '#b5a6d1', ink: '#796591', weight: 24, questionWeight: 25, accuracy: 76, trend: 5, topics: ['Interpretação de texto', 'Gramática', 'Redação'] },
  { id: 'biologia', name: 'Biologia', color: '#e6bf86', ink: '#a17b41', weight: 18, questionWeight: 20, accuracy: 82, trend: 6, topics: ['Citologia', 'Genética', 'Ecologia'] },
  { id: 'historia', name: 'História', color: '#9db5d1', ink: '#5c7b9d', weight: 16, questionWeight: 15, accuracy: 71, trend: 4, topics: ['Brasil República', 'Idade Moderna', 'História geral'] },
  { id: 'quimica', name: 'Química', color: '#dca69a', ink: '#aa7164', weight: 10, questionWeight: 12, accuracy: 64, trend: 3, topics: ['Química orgânica', 'Estequiometria', 'Ligações químicas'] },
]

export const periodLabels: Record<Period, string> = { year: 'Este ano', semester: 'Últimos 6 meses', quarter: 'Últimos 3 meses', month: 'Últimos 30 dias' }
const rangeStart: Record<Period, string> = { year: '2026-01-01', semester: '2026-07-01', quarter: '2026-10-01', month: '2026-12-01' }

function distribute(weights: number[], total: number) {
  const sum = weights.reduce((a, b) => a + b, 0)
  const exact = weights.map(weight => weight / sum * total)
  const result = exact.map(Math.floor)
  const remaining = total - result.reduce((a, b) => a + b, 0)
  const indices = exact.map((value, index) => ({ index, fraction: value % 1 })).sort((a, b) => b.fraction - a.fraction)
  for (let i = 0; i < remaining; i++) result[indices[i].index]++
  return result
}

function createActivity(): StudyDay[] {
  const start = Date.UTC(2026, 0, 1)
  const base = Array.from({ length: 364 }, (_, index) => {
    const date = new Date(start + index * 86400000).toISOString().slice(0, 10)
    const random = Math.abs(Math.sin((index + 7) * 12.9898) * 43758.5453) % 1
    const active = date >= '2026-12-19' || (date >= '2026-11-01' && date <= '2026-11-18') || (date !== '2026-12-18' && date !== '2026-11-19' && random > 0.31)
    return { date, weight: active ? 20 + Math.floor((Math.abs(Math.sin(index * 7.137)) * 100) % 80) : 0 }
  })
  const minutes = distribute(base.map(day => day.weight), 10960)
  const questions = distribute(base.map((day, index) => day.weight ? 8 + index % 19 : 0), 2248)
  const cards = distribute(base.map((day, index) => day.weight ? 5 + (index * 7) % 17 : 0), 1680)
  return base.map((day, index) => ({ date: day.date, minutes: minutes[index], questions: questions[index], flashcards: cards[index] }))
}

export const activity = createActivity()
export function getPeriodDays(period: Period) { return activity.filter(day => day.date >= rangeStart[period]) }
export function getStats(days: StudyDay[]): StudyStats {
  let streak = 0, bestStreak = 0, current = 0
  days.forEach(day => { current = day.minutes ? current + 1 : 0; bestStreak = Math.max(bestStreak, current) })
  for (let index = days.length - 1; index >= 0 && days[index].minutes > 0; index--) streak++
  return { minutes: days.reduce((sum, day) => sum + day.minutes, 0), questions: days.reduce((sum, day) => sum + day.questions, 0), flashcards: days.reduce((sum, day) => sum + day.flashcards, 0), activeDays: days.filter(day => day.minutes > 0).length, streak, bestStreak, totalDays: days.length }
}
export function getSubjectStats(stats: StudyStats): SubjectStats[] {
  const minutes = distribute(subjects.map(subject => subject.weight), stats.minutes)
  const questions = distribute(subjects.map(subject => subject.questionWeight), stats.questions)
  return subjects.map((subject, index) => ({ ...subject, minutes: minutes[index], questions: questions[index] }))
}
export const formatNumber = (value: number) => new Intl.NumberFormat('pt-BR').format(value)
export function formatDuration(minutes: number) { const hours = Math.floor(minutes / 60), rest = minutes % 60; return hours ? `${hours}h${rest ? ` ${rest}min` : ''}` : `${rest}min` }
export function formatDate(date: string, long = false) { return new Intl.DateTimeFormat('pt-BR', long ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'short' }).format(new Date(`${date}T12:00:00`)) }
export function readSaved<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(`estudopro.${key}`); if (value !== null) return JSON.parse(value) as T } catch { /* Optional storage. */ }
  try { const saved = document.getElementById('estudopro-snapshot')?.textContent; if (saved) { const data = JSON.parse(saved); if (key in data) return data[key] as T } } catch { /* Use the safe default when an export has no settings. */ }
  return fallback
}
export const flashcards = [
  { id: 'f1', subject: 'Biologia', question: 'Qual é a principal função das mitocôndrias?', answer: 'Produzir ATP por meio da respiração celular, fornecendo energia para as atividades da célula.' },
  { id: 'f2', subject: 'Matemática', question: 'Quanto é 15% de 240?', answer: '36. Basta multiplicar 240 por 0,15: 240 × 0,15 = 36.' },
  { id: 'f3', subject: 'Português', question: 'Qual a diferença entre “mas” e “mais”?', answer: '“Mas” expressa oposição, como “porém”. “Mais” indica quantidade ou intensidade.' },
  { id: 'f4', subject: 'Química', question: 'O que caracteriza uma ligação covalente?', answer: 'O compartilhamento de pares de elétrons entre átomos, geralmente entre elementos não metálicos.' },
  { id: 'f5', subject: 'História', question: 'Em que ano foi proclamada a República no Brasil?', answer: 'Em 1889, no dia 15 de novembro, encerrando o período monárquico brasileiro.' },
]
