import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Bell, BookOpen, CalendarDays, ChartNoAxesCombined, Check, CheckCheck, ChevronDown, ChevronRight, CircleHelp, Clock3, Download, FileCode2, FileSpreadsheet, Flame, GraduationCap, LayoutDashboard, Layers3, Leaf, ListChecks, Menu, Moon, Plus, RotateCcw, Settings2, Sparkles, Sprout, Sun, Target, X } from 'lucide-react'
import { ActivityChart, DistributionChart, RankingChart } from './components/StudyCharts'
import { activity, flashcards, formatDate, formatDuration, formatNumber, getPeriodDays, getStats, getSubjectStats, periodLabels, readSaved, subjects, type Period, type StudyDay } from './lib/data'
import { downloadOffline, exportCsv } from './lib/export'

type ModalState = { type: 'overview' | 'routine' | 'subjects' | 'questions' | 'flashcards' | 'reviews' | 'goal' | 'subject' | 'day' | 'distribution' | 'comparison' | 'about'; id?: string; day?: StudyDay }
type Session = { id: number; subject: string; title: string; time: string; minutes: number; done: boolean }
type View = 'all' | 'activity' | 'distribution' | 'ranking'
const initialSessions: Session[] = [
  { id: 1, subject: 'matematica', title: 'Porcentagem e exercícios', time: '08:00', minutes: 45, done: true },
  { id: 2, subject: 'portugues', title: 'Interpretação de texto', time: '10:00', minutes: 30, done: true },
  { id: 3, subject: 'quimica', title: 'Revisão de química orgânica', time: '14:00', minutes: 40, done: false },
  { id: 4, subject: 'biologia', title: 'Flashcards de genética', time: '16:00', minutes: 20, done: false },
]
const reviews = [
  { id: 'r1', subject: 'quimica', title: 'Química orgânica', detail: 'Revisão de 7 dias · 15 minutos' },
  { id: 'r2', subject: 'historia', title: 'Brasil República', detail: 'Revisão de 14 dias · 20 minutos' },
  { id: 'r3', subject: 'matematica', title: 'Geometria plana', detail: 'Revisão de 7 dias · 15 minutos' },
  { id: 'r4', subject: 'portugues', title: 'Concordância verbal', detail: 'Revisão de 30 dias · 10 minutos' },
]

function Brand({ small = false }: { small?: boolean }) {
  return <div className={`brand ${small ? 'brand-small' : ''}`}><span className="brand-mark"><BookOpen size={23} strokeWidth={1.9} /><span /></span><span>estudo<span className="brand-pro">pro</span><span className="brand-dot">.</span></span></div>
}

function Modal({ title, subtitle, children, onClose }: { title: string; subtitle?: string; children: React.ReactNode; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.current?.focus()
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab' && panel.current) {
        const nodes = Array.from(panel.current.querySelectorAll<HTMLElement>('button:not([disabled]), input, select, textarea, [tabindex="0"]'))
        const first = nodes[0], last = nodes[nodes.length - 1]
        if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener('keydown', handleKey); previous?.focus() }
  }, [onClose])
  return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} ref={panel}><div className="modal-header"><div><span className="eyebrow">SEU ESPAÇO DE ESTUDO</span><h2 id="modal-title">{title}</h2>{subtitle && <p>{subtitle}</p>}</div><button className="icon-button" aria-label="Fechar janela" onClick={onClose}><X size={21} /></button></div><div className="modal-content">{children}</div></div></div>
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => readSaved('theme', 'light'))
  const [period, setPeriod] = useState<Period>('year')
  const [view, setView] = useState<View>('all')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [modal, setModal] = useState<ModalState | null>(null)
  const [menu, setMenu] = useState<'export' | 'notifications' | 'profile' | null>(null)
  const [toast, setToast] = useState('')
  const [exporting, setExporting] = useState(false)
  const [readNotification, setReadNotification] = useState(false)
  const [goal, setGoal] = useState<number>(() => readSaved('goal', 6))
  const [goalInput, setGoalInput] = useState(String(goal))
  const [sessions, setSessions] = useState<Session[]>(() => readSaved('sessions', initialSessions))
  const [completedReviews, setCompletedReviews] = useState<string[]>(() => readSaved('reviews', []))
  const [addingSession, setAddingSession] = useState(false)
  const [newSubject, setNewSubject] = useState(subjects[0].id)
  const [newTitle, setNewTitle] = useState('')
  const [newTime, setNewTime] = useState('17:00')
  const [newMinutes, setNewMinutes] = useState('30')
  const [cardIndex, setCardIndex] = useState(0)
  const [cardFlipped, setCardFlipped] = useState(false)
  const [knownCards, setKnownCards] = useState<string[]>([])
  const [questionSubject, setQuestionSubject] = useState('all')
  const menuRef = useRef<HTMLDivElement>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const days = getPeriodDays(period)
  const stats = getStats(days)
  const subjectStats = getSubjectStats(stats)
  const weeklyMinutes = activity.slice(-7).reduce((sum, day) => sum + day.minutes, 0)
  const goalProgress = Math.min(100, Math.round(weeklyMinutes / (goal * 60) * 100))
  const reviewPercent = Math.round((46 + completedReviews.length) / 50 * 100)
  const selectedSubject = subjectStats.find(subject => subject.id === modal?.id)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('estudopro.theme', JSON.stringify(theme)) } catch { /* Storage is optional in private browsing. */ }
  }, [theme])
  useEffect(() => {
    try {
      localStorage.setItem('estudopro.goal', JSON.stringify(goal))
      localStorage.setItem('estudopro.sessions', JSON.stringify(sessions))
      localStorage.setItem('estudopro.reviews', JSON.stringify(completedReviews))
    } catch { /* The app remains usable without persistent storage. */ }
  }, [goal, sessions, completedReviews])
  useEffect(() => {
    const handleClick = (event: MouseEvent) => { if (menuRef.current && !menuRef.current.contains(event.target as Node) && !(event.target as Element).closest('.export-anchor')) setMenu(null) }
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenu(null); setMobileOpen(false) } }
    document.addEventListener('mousedown', handleClick)
    window.addEventListener('keydown', handleKey)
    return () => { document.removeEventListener('mousedown', handleClick); window.removeEventListener('keydown', handleKey) }
  }, [])

  const notify = (message: string) => { setToast(message); clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToast(''), 4200) }
  const closeModal = useCallback(() => setModal(null), [])
  const openModal = (state: ModalState) => { setModal(state); setMobileOpen(false); setMenu(null) }
  const saveSession = (event: React.FormEvent) => {
    event.preventDefault()
    setSessions(previous => [...previous, { id: Date.now(), subject: newSubject, title: newTitle.trim() || 'Sessão de estudo', time: newTime, minutes: Number(newMinutes), done: false }].sort((a, b) => a.time.localeCompare(b.time)))
    setAddingSession(false); setNewTitle(''); notify('Sessão adicionada à sua rotina. Um passo de cada vez!')
  }
  const handleOffline = async () => {
    setMenu(null); setExporting(true)
    try { await downloadOffline({ theme, goal, sessions, reviews: completedReviews }); notify('Seu HTML está pronto. Abra o arquivo mesmo sem internet!') }
    catch { notify('Não foi possível baixar agora. Tente novamente na versão publicada.') }
    finally { setExporting(false) }
  }
  const handleCsv = () => { exportCsv(subjectStats); setMenu(null); notify('Dados exportados em CSV.') }
  const reviewToggle = (id: string) => setCompletedReviews(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id])
  const navItems = [
    { label: 'Visão geral', icon: LayoutDashboard, type: 'overview' as const },
    { label: 'Minha rotina', icon: CalendarDays, type: 'routine' as const },
    { label: 'Matérias', icon: BookOpen, type: 'subjects' as const },
  ]
  const modalTitles: Record<NonNullable<ModalState>['type'], string> = {
    overview: 'Seu próximo passo começa aqui.', routine: 'Minha rotina', subjects: 'Um universo para aprender.', questions: 'Questões que viram conhecimento.', flashcards: 'Uma ideia de cada vez.', reviews: 'Revisar é fazer ficar.', goal: 'Uma meta que cabe no seu dia.', subject: selectedSubject?.name || 'Matéria', day: modal?.day ? formatDate(modal.day.date, true) : 'Seu dia de estudo', distribution: 'Cada minuto tem seu lugar.', comparison: 'Sua evolução, lado a lado.', about: 'Feito para acompanhar você.',
  }

  return <div className="app-shell">
    <a href="#main" className="skip-link">Pular para o conteúdo</a>
    {mobileOpen && <button className="sidebar-backdrop" aria-label="Fechar navegação" onClick={() => setMobileOpen(false)} />}
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand"><Brand /><button className="icon-button mobile-close" aria-label="Fechar menu" onClick={() => setMobileOpen(false)}><X size={19} /></button></div>
      <button className="workspace-label text-left" aria-label="Abrir resumo do meu espaço" onClick={() => openModal({ type: 'overview' })}><span className="workspace-avatar">M</span><div><strong>Meu espaço</strong><span>Um passo por vez</span></div><ChevronDown size={14} /></button>
      <div className="nav-section-label">ACOMPANHAMENTO</div>
      <nav aria-label="Navegação principal" className="nav-list">
        {navItems.map(item => <button key={item.type} className={`nav-item ${modal?.type === item.type ? 'nav-secondary-active' : ''}`} onClick={() => openModal({ type: item.type })}><item.icon size={19} strokeWidth={1.7} /><span>{item.label}</span></button>)}
        <button className="nav-item nav-active" aria-current="page" onClick={() => { closeModal(); setView('all'); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }}><ChartNoAxesCombined size={19} strokeWidth={1.9} /><span>Gráficos de estudo</span><span className="active-dot" /></button>
      </nav>
      <div className="nav-section-label tools-label">PRATICAR E FIXAR</div>
      <nav aria-label="Ferramentas de estudo" className="nav-list">
        <button className="nav-item" onClick={() => openModal({ type: 'questions' })}><CircleHelp size={19} strokeWidth={1.7} /><span>Questões</span></button>
        <button className="nav-item" onClick={() => openModal({ type: 'flashcards' })}><Layers3 size={19} strokeWidth={1.7} /><span>Flashcards</span></button>
        <button className="nav-item" onClick={() => openModal({ type: 'reviews' })}><RotateCcw size={18} strokeWidth={1.7} /><span>Revisões</span>{completedReviews.length < 4 && <span className="nav-count">{4 - completedReviews.length}</span>}</button>
      </nav>
      <div className="sidebar-bottom">
        <div className="goal-card"><div className="goal-card-top"><span className="goal-icon"><Sprout size={22} strokeWidth={1.6} /></span><button className="icon-button small" title="Editar meta semanal" aria-label="Editar meta semanal" onClick={() => { setGoalInput(String(goal)); openModal({ type: 'goal' }) }}><Settings2 size={15} /></button></div><h3>Seu futuro agradece.</h3><p>Cada sessão é um passo<br />na direção dos seus sonhos.</p><div className="goal-progress-label"><span>Meta da semana</span><strong>{goalProgress}%</strong></div><div className="progress-track"><span style={{ width: `${goalProgress}%` }} /></div><div className="goal-hours">{formatDuration(weeklyMinutes)} <span>de {goal}h</span></div></div>
        <div className="theme-switch" role="group" aria-label="Aparência"><button className={theme === 'light' ? 'selected' : ''} aria-pressed={theme === 'light'} onClick={() => setTheme('light')}><Sun size={15} />Claro</button><button className={theme === 'dark' ? 'selected' : ''} aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}><Moon size={14} />Escuro</button></div>
        <div className="sidebar-signature"><span className="status-dot" />Aprender. Praticar. Evoluir.</div>
      </div>
    </aside>

    <div className="main-shell">
      <header className="topbar" ref={menuRef}>
        <div className="topbar-left"><button className="icon-button mobile-menu" aria-label="Abrir menu" onClick={() => setMobileOpen(true)}><Menu size={22} /></button><div className="breadcrumbs"><span>Meu espaço</span><ChevronRight size={13} /><strong>Gráficos de estudo</strong></div><div className="mobile-brand"><Brand small /></div></div>
        <div className="topbar-actions"><span className="demo-badge"><span />Modo demonstração</span><button className="icon-button mobile-theme" aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}</button>
          <div className="popover-anchor"><button className="icon-button notification-button" aria-label="Notificações" aria-expanded={menu === 'notifications'} onClick={() => setMenu(menu === 'notifications' ? null : 'notifications')}><Bell size={19} strokeWidth={1.7} />{!readNotification && <span className="notification-dot" />}</button>{menu === 'notifications' && <div className="dropdown notification-dropdown"><div className="dropdown-heading"><strong>Pequenas vitórias</strong><Sparkles size={16} /></div><div className="notification-content"><span className="notification-flame"><Flame size={21} /></span><div><strong>Olha só a sua constância!</strong><p>Você completou {stats.streak} dias seguidos de estudo. Seu esforço está criando raízes.</p></div></div><button className="text-button" onClick={() => { setReadNotification(true); setMenu(null); notify('Todas as notificações foram lidas.') }}><CheckCheck size={15} />Marcar como lida</button></div>}</div>
          <span className="topbar-divider" /><div className="popover-anchor"><button className="profile-button" aria-label="Menu do perfil de Marina" aria-expanded={menu === 'profile'} onClick={() => setMenu(menu === 'profile' ? null : 'profile')}><span className="avatar">MC</span><span>Marina</span><ChevronDown size={13} /></button>{menu === 'profile' && <div className="dropdown profile-dropdown"><div className="profile-info"><strong>Marina Costa</strong><span>Seu espaço de demonstração</span></div><button onClick={() => { setTheme(theme === 'light' ? 'dark' : 'light'); setMenu(null) }}>{theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}Usar modo {theme === 'light' ? 'escuro' : 'claro'}</button><button onClick={() => openModal({ type: 'about' })}><CircleHelp size={16} />Sobre o EstudoPro</button></div>}</div>
        </div>
      </header>

      <main id="main" className="main-content">
        <section className="page-heading"><div><div className="page-eyebrow"><span />CADA DIA CONTA</div><h1>Gráficos de estudo<span className="heading-dot">.</span></h1><p>Um novo olhar para o que você aprende, todos os dias.</p></div><div className="page-actions"><label className="period-select"><CalendarDays size={16} /><select aria-label="Período dos gráficos" value={period} onChange={event => setPeriod(event.target.value as Period)}>{Object.entries(periodLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select><ChevronDown size={14} /></label><div className="popover-anchor export-anchor"><button className="primary-button export-button" aria-expanded={menu === 'export'} disabled={exporting} onClick={event => { event.stopPropagation(); setMenu(menu === 'export' ? null : 'export') }}><Download size={16} /><span>{exporting ? 'Preparando...' : 'Exportar'}</span><ChevronDown size={13} /></button>{menu === 'export' && <div className="dropdown export-dropdown" onMouseDown={event => event.stopPropagation()}><div className="dropdown-label">LEVE SEU PROGRESSO COM VOCÊ</div><button onClick={handleOffline}><FileCode2 size={19} /><span><strong>Baixar HTML offline</strong><small>Um único arquivo, sem internet</small></span><ArrowDownToLine size={15} /></button><button onClick={handleCsv}><FileSpreadsheet size={19} /><span><strong>Exportar dados em CSV</strong><small>Continue explorando na sua planilha</small></span><ArrowDownToLine size={15} /></button></div>}</div></div></section>

        <section className="metrics-grid" aria-label="Resumo do período">
          <div className="metric-card"><div className="metric-label">Tempo de estudo<span className="metric-icon metric-green"><Clock3 size={17} /></span></div><div className="metric-value">{Math.floor(stats.minutes / 60)}<span>h</span> {stats.minutes % 60}<span>min</span></div><div className="metric-comparison"><span><ArrowUpRight size={13} />18,4%</span><span>vs. período anterior</span></div></div>
          <div className="metric-card"><div className="metric-label">Questões resolvidas<span className="metric-icon metric-purple"><CircleHelp size={17} /></span></div><div className="metric-value">{formatNumber(stats.questions)}<span className="metric-unit">questões</span></div><div className="metric-comparison"><span><ArrowUpRight size={13} />24,6%</span><span>vs. período anterior</span></div></div>
          <div className="metric-card"><div className="metric-label">Flashcards revisados<span className="metric-icon metric-blue"><Layers3 size={17} /></span></div><div className="metric-value">{formatNumber(stats.flashcards)}<span className="metric-unit">cards</span></div><div className="metric-comparison"><span><ArrowUpRight size={13} />12,8%</span><span>vs. período anterior</span></div></div>
          <div className="metric-card"><div className="metric-label">Revisões em dia<span className="metric-icon metric-peach"><CheckCheck size={17} /></span></div><div className="metric-value">{reviewPercent}<span>%</span><span className="metric-value-caption">Tudo no seu tempo.</span></div><div className="metric-comparison"><span><Check size={13} />{46 + completedReviews.length} de 50</span><span>revisões concluídas</span></div></div>
        </section>

        <div className="charts-toolbar"><div className="chart-tabs" role="group" aria-label="Visualização de gráficos">{([{ value: 'all', label: 'Visão completa' }, { value: 'activity', label: 'Constância' }, { value: 'distribution', label: 'Foco' }, { value: 'ranking', label: 'Evolução' }] as { value: View; label: string }[]).map(tab => <button key={tab.value} className={view === tab.value ? 'active' : ''} aria-pressed={view === tab.value} onClick={() => setView(tab.value)}>{tab.label}</button>)}</div><span className="charts-caption"><span />Seu progresso, em perspectiva</span></div>

        <div className={`charts-grid ${view !== 'all' ? 'single-chart-view' : ''}`}>
          {(view === 'all' || view === 'activity') && <ActivityChart days={days} period={period} onDaySelect={day => openModal({ type: 'day', day })} />}
          {(view === 'all' || view === 'distribution') && <DistributionChart data={subjectStats} onDetails={() => openModal({ type: 'distribution' })} />}
          {(view === 'all' || view === 'ranking') && <RankingChart data={subjectStats} onSubject={id => openModal({ type: 'subject', id })} onReview={() => openModal({ type: 'reviews' })} />}
        </div>
        <div className="encouragement"><span className="encouragement-icon"><Leaf size={17} /></span><p>Não é sobre estudar mais. É sobre <strong>evoluir um pouco a cada dia.</strong></p><span className="encouragement-line" /><span className="encouragement-signature">vai no seu ritmo.</span></div>
        <footer className="page-footer"><span>© 2026 EstudoPro <span>·</span> Feito para o seu próximo passo.</span><button onClick={() => openModal({ type: 'about' })}><span className="status-dot" />Dados ilustrativos<CircleHelp size={12} /></button></footer>
      </main>
    </div>

    {modal && <Modal title={modalTitles[modal.type]} subtitle={modal.type === 'day' ? 'Cada sessão faz parte da sua evolução.' : modal.type === 'subject' ? 'Um olhar mais próximo sobre o seu aprendizado.' : undefined} onClose={closeModal}>
      {modal.type === 'overview' && <><div className="overview-greeting"><span className="large-icon"><GraduationCap size={30} /></span><div><h3>Você está construindo algo bom, Marina.</h3><p>{stats.activeDays} dias dedicados ao seu aprendizado neste período.</p></div></div><div className="mini-stats"><div><strong>{formatDuration(stats.minutes)}</strong><span>de dedicação</span></div><div><strong>{stats.streak} dias</strong><span>de constância</span></div><div><strong>{subjects.length}</strong><span>matérias no radar</span></div></div><div className="modal-callout"><Sparkles size={20} /><p>Seu maior aproveitamento está em <strong>Matemática</strong>. Reserve um momento para Química e continue equilibrando seu aprendizado.</p></div><button className="primary-button full-button" onClick={() => setModal({ type: 'routine' })}>Organizar minha próxima sessão<ArrowRight size={16} /></button></>}
      {modal.type === 'routine' && <><div className="section-heading"><div><h3>Quarta-feira, 30 de dezembro</h3><p>Seu planejamento de demonstração.</p></div><span className="soft-badge">{sessions.filter(session => session.done).length}/{sessions.length} concluídas</span></div><div className="session-list">{sessions.map(session => { const subject = subjects.find(item => item.id === session.subject)!; return <div className={`session-row ${session.done ? 'is-done' : ''}`} key={session.id}><button className={`check-button ${session.done ? 'checked' : ''}`} aria-label={`${session.done ? 'Desmarcar' : 'Concluir'} ${session.title}`} onClick={() => setSessions(previous => previous.map(item => item.id === session.id ? { ...item, done: !item.done } : item))}>{session.done && <Check size={14} />}</button><span className="session-time">{session.time}</span><div className="session-info"><strong>{session.title}</strong><span><i style={{ background: subject.color }} />{subject.name} · {session.minutes} min</span></div><button className="icon-button small" aria-label={`Remover ${session.title}`} onClick={() => setSessions(previous => previous.filter(item => item.id !== session.id))}><X size={14} /></button></div> })}</div>{addingSession ? <form className="session-form" onSubmit={saveSession}><label>O que você vai estudar?<input autoFocus required maxLength={80} value={newTitle} onChange={event => setNewTitle(event.target.value)} placeholder="Ex.: Exercícios de geometria" /></label><div className="form-grid"><label>Matéria<select value={newSubject} onChange={event => setNewSubject(event.target.value)}>{subjects.map(subject => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></label><label>Horário<input type="time" required value={newTime} onChange={event => setNewTime(event.target.value)} /></label><label>Duração<select value={newMinutes} onChange={event => setNewMinutes(event.target.value)}><option value="15">15 minutos</option><option value="25">25 minutos</option><option value="30">30 minutos</option><option value="45">45 minutos</option><option value="60">1 hora</option></select></label></div><div className="form-actions"><button type="button" className="secondary-button" onClick={() => setAddingSession(false)}>Cancelar</button><button className="primary-button" type="submit"><Check size={16} />Salvar sessão</button></div></form> : <button className="secondary-button full-button" onClick={() => setAddingSession(true)}><Plus size={16} />Adicionar sessão</button>}<p className="local-note">Seu planejamento fica salvo apenas neste dispositivo.</p></>}
      {modal.type === 'subjects' && <><p className="modal-intro">Cinco caminhos diferentes, um mesmo objetivo: evoluir.</p><div className="subject-grid">{subjectStats.map(subject => <button key={subject.id} className="subject-tile" onClick={() => setModal({ type: 'subject', id: subject.id })}><span className="subject-tile-icon" style={{ background: `${subject.color}25`, color: subject.ink }}><BookOpen size={21} /></span><strong>{subject.name}</strong><span>{subject.topics.length} assuntos · {formatDuration(subject.minutes)}</span><div className="subject-tile-footer"><span>{subject.accuracy}% de acerto</span><ArrowRight size={16} /></div></button>)}</div></>}
      {modal.type === 'subject' && selectedSubject && <><div className="mini-stats"><div><strong>{formatDuration(selectedSubject.minutes)}</strong><span>tempo estudado</span></div><div><strong>{formatNumber(selectedSubject.questions)}</strong><span>questões resolvidas</span></div><div><strong>{selectedSubject.accuracy}%</strong><span>taxa de acerto</span></div></div><div className="section-heading"><h3>Assunto por assunto</h3><span className="muted">Aproveitamento</span></div><div className="topic-list">{selectedSubject.topics.map((topic, index) => { const score = Math.min(98, selectedSubject.accuracy + [5, -3, -8][index]); return <div className="topic-row" key={topic}><div><span>{topic}</span><strong>{score}%</strong></div><div className="progress-track"><span style={{ width: `${score}%`, background: selectedSubject.color }} /></div></div> })}</div><div className="modal-callout"><Target size={20} /><p>Uma sessão curta de revisão pode ajudar a consolidar os assuntos com menor aproveitamento.</p></div><button className="primary-button full-button" onClick={() => { setNewSubject(selectedSubject.id); setAddingSession(true); setNewTitle(`Revisão de ${selectedSubject.topics[2].toLowerCase()}`); setModal({ type: 'routine' }) }}>Planejar uma sessão<ArrowRight size={16} /></button></>}
      {modal.type === 'questions' && <><div className="section-heading"><h3>Prática que faz a diferença</h3><select className="plain-select" aria-label="Filtrar questões por matéria" value={questionSubject} onChange={event => setQuestionSubject(event.target.value)}><option value="all">Todas as matérias</option>{subjects.map(subject => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></div><div className="question-list">{subjectStats.filter(subject => questionSubject === 'all' || subject.id === questionSubject).map(subject => <button key={subject.id} className="question-row" onClick={() => setModal({ type: 'subject', id: subject.id })}><span className="subject-dot" style={{ background: subject.color }} /><div><strong>{subject.name}</strong><span>{formatNumber(subject.questions)} questões · {Math.round(subject.questions * subject.accuracy / 100)} acertos</span></div><div className="question-score"><strong>{subject.accuracy}%</strong><span>de acerto</span></div><ChevronRight size={16} /></button>)}</div><p className="local-note">Resultados ilustrativos do período selecionado. Clique em uma matéria para explorar os assuntos.</p></>}
      {modal.type === 'flashcards' && <><div className="section-heading"><span className="soft-badge">{flashcards[cardIndex].subject}</span><span className="muted">{cardIndex + 1} de {flashcards.length} cards</span></div><button className={`flashcard ${cardFlipped ? 'flipped' : ''}`} onClick={() => setCardFlipped(!cardFlipped)} aria-label={cardFlipped ? 'Ver pergunta' : 'Revelar resposta'}><span className="flashcard-eyebrow">{cardFlipped ? 'A RESPOSTA' : 'PENSE UM POUQUINHO'}</span><strong>{cardFlipped ? flashcards[cardIndex].answer : flashcards[cardIndex].question}</strong><span className="flashcard-hint"><RotateCcw size={14} />{cardFlipped ? 'Toque para voltar à pergunta' : 'Toque para revelar a resposta'}</span></button><div className="flashcard-actions"><button className="secondary-button" onClick={() => { setCardIndex((cardIndex + 1) % flashcards.length); setCardFlipped(false) }}><RotateCcw size={16} />Revisar depois</button><button className="primary-button" onClick={() => { setKnownCards(previous => [...new Set([...previous, flashcards[cardIndex].id])]); setCardIndex((cardIndex + 1) % flashcards.length); setCardFlipped(false); notify('Mais uma ideia consolidada. Bom trabalho!') }}><Check size={16} />Já sei essa!</button></div><p className="local-note">{knownCards.length} de {flashcards.length} cards dominados nesta sessão.</p></>}
      {modal.type === 'reviews' && <><div className="review-summary"><div><span className="large-icon"><RotateCcw size={26} /></span><div><strong>{4 - completedReviews.length === 0 ? 'Tudo em dia. Pode comemorar!' : `${4 - completedReviews.length} revisões esperando por você`}</strong><p>Reencontrar um conteúdo é aprender de novo.</p></div></div><span className="review-percent">{reviewPercent}%</span></div><div className="session-list">{reviews.map(review => { const done = completedReviews.includes(review.id); const subject = subjects.find(item => item.id === review.subject)!; return <div className={`session-row ${done ? 'is-done' : ''}`} key={review.id}><button className={`check-button ${done ? 'checked' : ''}`} aria-label={`${done ? 'Desmarcar' : 'Concluir'} revisão de ${review.title}`} onClick={() => reviewToggle(review.id)}>{done && <Check size={14} />}</button><div className="session-info"><strong>{review.title}</strong><span><i style={{ background: subject.color }} />{subject.name} · {review.detail}</span></div><span className={`review-status ${done ? 'done' : ''}`}>{done ? 'Concluída' : 'Para hoje'}</span></div> })}</div><p className="local-note">Marque as revisões concluídas. Seu indicador será atualizado automaticamente.</p></>}
      {modal.type === 'goal' && <form onSubmit={event => { event.preventDefault(); const value = Number(goalInput); if (value >= 1 && value <= 80) { setGoal(value); closeModal(); notify('Meta atualizada. Consistência vale mais que pressa.') } }}><div className="goal-modal-art"><Sprout size={42} strokeWidth={1.4} /><p>Uma meta realista é o começo<br />de um hábito duradouro.</p></div><label className="goal-input-label">Quantas horas você quer estudar por semana?<div className="goal-input"><input autoFocus type="number" min="1" max="80" required value={goalInput} onChange={event => setGoalInput(event.target.value)} /><span>horas / semana</span></div></label><div className="goal-suggestions">{[4, 6, 10, 15].map(value => <button className={goalInput === String(value) ? 'chosen' : ''} type="button" key={value} onClick={() => setGoalInput(String(value))}>{value} horas</button>)}</div><button className="primary-button full-button" type="submit"><Check size={16} />Salvar minha meta</button><p className="local-note">Você pode ajustar sua meta a qualquer momento.</p></form>}
      {modal.type === 'day' && modal.day && <><div className="day-status"><span className={`large-icon ${modal.day.minutes ? '' : 'rest-icon'}`}>{modal.day.minutes ? <Sparkles size={27} /> : <Leaf size={27} />}</span><div><h3>{modal.day.minutes ? 'Um dia que fez a diferença.' : 'Descansar também faz parte.'}</h3><p>{modal.day.minutes ? 'Confira um retrato da sua dedicação.' : 'Nenhuma atividade registrada neste dia. Seu ritmo importa.'}</p></div></div><div className="mini-stats"><div><strong>{formatDuration(modal.day.minutes)}</strong><span>tempo de estudo</span></div><div><strong>{modal.day.questions}</strong><span>questões resolvidas</span></div><div><strong>{modal.day.flashcards}</strong><span>flashcards revisados</span></div></div>{modal.day.minutes > 0 && <div className="modal-callout"><BookOpen size={21} /><p>Os dados deste calendário são ilustrativos e mostram como pequenas sessões constroem um hábito ao longo do tempo.</p></div>}<button className="secondary-button full-button" onClick={() => setModal({ type: 'routine' })}>Explorar minha rotina<ArrowRight size={16} /></button></>}
      {(modal.type === 'distribution' || modal.type === 'comparison') && <><p className="modal-intro">{periodLabels[period]} · tempo, prática e aproveitamento em um só lugar.</p><div className="data-table-wrap"><table className="data-table"><thead><tr><th>Matéria</th><th>Tempo</th><th>Questões</th><th>Acertos</th></tr></thead><tbody>{subjectStats.map(subject => <tr key={subject.id}><td><span className="subject-dot" style={{ background: subject.color }} />{subject.name}</td><td>{formatDuration(subject.minutes)}</td><td>{formatNumber(subject.questions)}</td><td>{subject.accuracy}%</td></tr>)}</tbody><tfoot><tr><td>Total</td><td>{formatDuration(stats.minutes)}</td><td>{formatNumber(stats.questions)}</td><td>{Math.round(subjectStats.reduce((sum, subject) => sum + subject.questions * subject.accuracy, 0) / stats.questions)}%</td></tr></tfoot></table></div><button className="secondary-button full-button" onClick={handleCsv}><Download size={16} />Baixar esta distribuição em CSV</button></>}
      {modal.type === 'about' && <><div className="about-brand"><Brand /></div><p className="modal-intro">Seu esforço merece ser visto. O EstudoPro reúne três formas de enxergar sua evolução:</p><div className="design-list"><div><span className="design-index index-green">01</span><p><strong>Constância</strong>Um mapa de atividade que revela o hábito por trás dos resultados.</p></div><div><span className="design-index index-purple">02</span><p><strong>Foco</strong>A distribuição do tempo e das questões entre suas matérias.</p></div><div><span className="design-index index-peach">03</span><p><strong>Evolução</strong>Um ranking para comparar matérias e assuntos, sem perder seu próprio ritmo.</p></div></div><div className="modal-callout"><FileCode2 size={21} /><p>Todos os dados são demonstrativos, referentes a 2026. O HTML exportado é autocontido, funciona offline e mantém a interatividade. Suas preferências ficam apenas no dispositivo.</p></div><button className="primary-button full-button" disabled={exporting} onClick={handleOffline}><Download size={16} />Baixar meu HTML offline</button></>}
    </Modal>}
    {toast && <div className="toast" role="status"><span><Check size={16} /></span><p>{toast}</p><button className="icon-button small" aria-label="Dispensar mensagem" onClick={() => setToast('')}><X size={15} /></button></div>}
  </div>
}
