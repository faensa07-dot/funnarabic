import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft, ArrowRight, BookOpen, BookOpenText, Check, ChevronRight, CircleHelp,
  Clock3, Cloud, Flame, GraduationCap, Home, Lightbulb,
  Menu, RotateCcw, Search, Sparkles, Star, Target, Trophy, Volume2, X, Zap,
} from 'lucide-react'
import { getExerciseCount, lessons, moduleInfo, totalExerciseCount, type Lesson, type Level, type ModuleKey, type QuizQuestion, type SentenceTask } from './data/lessons'
import { loadAttempts, saveAttempt, type Attempt } from './lib/progress'

type Page = 'home' | ModuleKey | 'progress'

const navItems: { id: Page; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Beranda', icon: Home },
  { id: 'mufradat', label: 'Mufradat', icon: Sparkles },
  { id: 'nahwu', label: 'Nahwu', icon: BookOpen },
  { id: 'shorof', label: 'Shorof', icon: GraduationCap },
  { id: 'kalimat', label: 'Susun Kalimat', icon: BookOpenText },
  { id: 'progress', label: 'Progres Saya', icon: Target },
]

function speakArabic(text: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'ar-SA'
  utterance.rate = 0.82
  const arabicVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('ar'))
  if (arabicVoice) utterance.voice = arabicVoice
  window.speechSynthesis.speak(utterance)
}

function SpeechButton({ text }: { text: string }) {
  return <button className="icon-button speech-button" onClick={() => speakArabic(text)} aria-label="Dengarkan pelafalan bahasa Arab" title="Dengarkan pelafalan"><Volume2 size={17} /></button>
}

function App() {
  const [page, setPage] = useState<Page>('home')
  const [activeLesson, setActiveLesson] = useState<{ module: ModuleKey; lesson: Lesson } | null>(null)
  const [attempts, setAttempts] = useState<Attempt[]>([])
  const [storageMode, setStorageMode] = useState<'cloud' | 'local'>('local')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAttempts().then(({ attempts: data, mode }) => {
      setAttempts(data)
      setStorageMode(mode)
    }).finally(() => setLoading(false))
  }, [])

  const completedLessons = useMemo(() => new Set(attempts.map((item) => item.lesson_id)).size, [attempts])
  const averageScore = useMemo(() => attempts.length ? Math.round(attempts.reduce((sum, item) => sum + (item.score / Math.max(item.total_questions, 1)) * 100, 0) / attempts.length) : 0, [attempts])
  const totalQuestions = useMemo(() => attempts.reduce((sum, item) => sum + item.total_questions, 0), [attempts])

  function openLesson(module: ModuleKey, lesson: Lesson) {
    setActiveLesson({ module, lesson })
    setMobileMenu(false)
  }

  async function handleComplete(result: { score: number; total: number; answers: unknown[] }) {
    if (!activeLesson) return 'local'
    const mode = await saveAttempt({
      module: activeLesson.module,
      lesson_id: activeLesson.lesson.id,
      score: result.score,
      total_questions: result.total,
      answers: result.answers,
    })
    const refreshed = await loadAttempts()
    setAttempts(refreshed.attempts)
    setStorageMode(mode === 'cloud' ? 'cloud' : refreshed.mode)
    return mode
  }

  function navigate(next: Page) {
    setActiveLesson(null)
    setPage(next)
    setMobileMenu(false)
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><BookOpenText size={23} /></div>
          <div><div className="brand-name">lughati<span>.</span></div><div className="brand-caption">RUANG BELAJAR BAHASA ARAB</div></div>
          <button className="icon-button sidebar-close" onClick={() => setMobileMenu(false)} aria-label="Tutup menu"><X size={18} /></button>
        </div>
        <div className="sidebar-label">MENU UTAMA</div>
        <nav className="main-nav" aria-label="Navigasi utama">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = !activeLesson && page === item.id
            return <button key={item.id} className={`nav-item ${active ? 'nav-active' : ''}`} onClick={() => navigate(item.id)}><Icon size={18} /><span>{item.label}</span>{active && <span className="nav-dot" />}</button>
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="daily-card">
            <div className="daily-icon"><Flame size={18} /></div>
            <div className="daily-title">Belajar sedikit setiap hari</div>
            <p>Konsistensi kecil membawa kemajuan besar.</p>
            <div className="daily-progress"><span style={{ width: `${Math.min(completedLessons * 12, 100)}%` }} /></div>
            <div className="daily-foot"><span>Progres belajar</span><b>{completedLessons} materi</b></div>
          </div>
          <div className="storage-note"><span className={`storage-dot ${storageMode === 'cloud' ? 'online' : ''}`} />{storageMode === 'cloud' ? 'Progres tersinkronisasi' : 'Progres tersimpan di perangkat'}</div>
          <div className="sidebar-footer">Dibuat untuk belajar dengan menyenangkan ✦</div>
        </div>
      </aside>

      {mobileMenu && <button className="mobile-scrim" onClick={() => setMobileMenu(false)} aria-label="Tutup menu" />}

      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu-button" onClick={() => setMobileMenu(true)} aria-label="Buka menu"><Menu size={20} /></button>
          <div className="breadcrumb"><span>Ruang Belajar</span><ChevronRight size={14} /><b>{activeLesson ? activeLesson.lesson.title : navItems.find((item) => item.id === page)?.label}</b></div>
          <div className="topbar-right"><span className="guest-pill"><span /> Belajar sebagai tamu</span><div className="avatar">ل</div></div>
        </header>

        <div className="page-content">
          <AnimatePresence mode="wait">
            {activeLesson ? (
              <motion.div key="lesson" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <LessonRunner module={activeLesson.module} lesson={activeLesson.lesson} onExit={() => setActiveLesson(null)} onComplete={handleComplete} />
              </motion.div>
            ) : page === 'home' ? (
              <motion.div key="home" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <Dashboard attempts={attempts} completedLessons={completedLessons} averageScore={averageScore} loading={loading} onNavigate={navigate} onOpenLesson={openLesson} />
              </motion.div>
            ) : page === 'progress' ? (
              <motion.div key="progress" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <ProgressPage attempts={attempts} totalQuestions={totalQuestions} averageScore={averageScore} />
              </motion.div>
            ) : (
              <motion.div key={page} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <ModulePage module={page} attempts={attempts} onOpenLesson={openLesson} onBack={() => navigate('home')} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <footer className="main-footer"><span>لُغَتِي · Lughati</span><span>Belajar bahasa Arab, satu langkah setiap hari.</span></footer>
      </main>
    </div>
  )
}

function Dashboard({ attempts, completedLessons, averageScore, loading, onNavigate, onOpenLesson }: {
  attempts: Attempt[]; completedLessons: number; averageScore: number; loading: boolean;
  onNavigate: (page: Page) => void; onOpenLesson: (module: ModuleKey, lesson: Lesson) => void
}) {
  const recommended = lessons.mufradat[0]
  return <div className="dashboard-page">
    <div className="welcome-line"><div><div className="eyebrow"><Sparkles size={14} /> SELAMAT DATANG DI LUGHATI</div><h1>Bahasa Arab, <span>selangkah</span><br className="desktop-break" /> demi selangkah.</h1><p className="welcome-copy">Temukan cara belajar bahasa Arab yang lebih menyenangkan. Mulai dari kosakata, pahami kaidah, lalu rangkai menjadi kalimat.</p></div><div className="hero-art" aria-hidden="true"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-arabic">اِقْرَأْ</div><div className="hero-book">📖</div><div className="hero-spark spark-a">✦</div><div className="hero-spark spark-b">✧</div><div className="hero-caption">اقرأ وتعلّم</div></div></div>
    <div className="stats-grid">
      <StatCard icon={<BookOpen size={18} />} label="Materi dipelajari" value={loading ? '—' : String(completedLessons)} note="Materi unik selesai" tone="green" />
      <StatCard icon={<Target size={18} />} label="Rata-rata nilai" value={loading ? '—' : `${averageScore}%`} note="Dari seluruh latihan" tone="peach" />
      <StatCard icon={<Zap size={18} />} label="Total latihan" value={loading ? '—' : String(attempts.length)} note="Latihan yang dikerjakan" tone="blue" />
      <StatCard icon={<Sparkles size={18} />} label="Soal tersedia" value={String(totalExerciseCount)} note="Bank latihan interaktif" tone="purple" />
    </div>
    <div className="section-heading"><div><div className="eyebrow">JELAJAHI PEMBELAJARAN</div><h2>Mulai dari mana hari ini?</h2><p>Pilih materi yang ingin kamu pelajari.</p></div><div className="heading-actions"><button className="text-link random-link" onClick={() => { const all = (Object.keys(lessons) as ModuleKey[]).flatMap((key) => lessons[key].map((lesson) => ({ module: key, lesson }))); const pick = all[Math.floor(Math.random() * all.length)]; onOpenLesson(pick.module, pick.lesson) }}><Zap size={15} /> Latihan acak</button><button className="text-link" onClick={() => onNavigate('progress')}>Lihat progres <ArrowRight size={15} /></button></div></div>
    <div className="module-grid">
      {(Object.keys(moduleInfo) as ModuleKey[]).map((key, index) => <ModuleCard key={key} module={key} index={index} onClick={() => onNavigate(key)} />)}
    </div>
    <div className="bottom-grid">
      <div className="recommend-card"><div className="recommend-copy"><div className="eyebrow"><Star size={13} /> REKOMENDASI UNTUKMU</div><h3>Mulai dengan kosakata<br />di sekitar kita.</h3><p>Kenali kata-kata sederhana yang sering kamu jumpai dalam kehidupan sehari-hari.</p><button className="primary-button" onClick={() => onOpenLesson('mufradat', recommended)}>Mulai belajar <ArrowRight size={16} /></button></div><div className="recommend-visual"><span>📚</span><span>✏️</span><span>🏡</span><span>🌿</span></div></div>
      <div className="quote-card"><div className="quote-mark">“</div><div className="quote-arabic" lang="ar" dir="rtl">خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ</div><p>Belajar adalah perjalanan. Tidak perlu terburu-buru, yang penting terus melangkah.</p><span>— Semangat belajar</span></div>
    </div>
  </div>
}

function StatCard({ icon, label, value, note, tone }: { icon: ReactNode; label: string; value: string; note: string; tone: string }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>
}

function ModuleCard({ module, index, onClick }: { module: ModuleKey; index: number; onClick: () => void }) {
  const info = moduleInfo[module]
  const count = lessons[module].length
  const exerciseCount = lessons[module].reduce((sum, lesson) => sum + getExerciseCount(lesson), 0)
  const descriptions: Record<ModuleKey, string> = {
    mufradat: 'Perkaya perbendaharaan kata melalui gambar dan permainan mencocokkan.',
    nahwu: 'Pahami susunan kalimat dan fungsi setiap kata sesuai kaidah nahwu.',
    shorof: 'Pelajari perubahan bentuk kata, tashrif, dan pola-pola fi’il.',
    kalimat: 'Latih kemampuan merangkai kosakata menjadi kalimat yang tepat.',
  }
  return <motion.button className={`module-card module-${info.color}`} onClick={onClick} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} whileHover={{ y: -4 }}>
    <div className="module-card-top"><div className="module-emoji">{info.icon}</div><span className="module-count">{count} materi · {exerciseCount} latihan <ChevronRight size={14} /></span></div>
    <h3>{info.title}</h3><p>{descriptions[module]}</p><div className="module-card-bottom"><span>{info.subtitle}</span><span className="round-arrow"><ArrowRight size={16} /></span></div>
  </motion.button>
}

function ModulePage({ module, attempts, onOpenLesson, onBack }: { module: ModuleKey; attempts: Attempt[]; onOpenLesson: (module: ModuleKey, lesson: Lesson) => void; onBack: () => void }) {
  const info = moduleInfo[module]
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState<'Semua' | Level>('Semua')
  const filteredLessons = lessons[module].filter((lesson) => {
    const matchesSearch = `${lesson.title} ${lesson.description}`.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (level === 'Semua' || lesson.level === level)
  })
  const moduleExercises = lessons[module].reduce((sum, lesson) => sum + getExerciseCount(lesson), 0)
  return <div className="module-page">
    <button className="back-link" onClick={onBack}><ArrowLeft size={15} /> KEMBALI KE BERANDA</button>
    <div className={`module-hero module-${info.color}`}><div><div className="eyebrow">MODUL PEMBELAJARAN</div><h1>{info.title}</h1><p>{info.subtitle}. Pilih materi, pelajari konsepnya, lalu uji pemahamanmu melalui latihan interaktif.</p><div className="module-hero-meta"><span><BookOpen size={14} /> {lessons[module].length} materi</span><span><Target size={14} /> {moduleExercises} latihan</span><span><Clock3 size={14} /> 4–7 menit per materi</span></div></div><div className="module-hero-emoji">{info.icon}</div></div>
    <div className="lesson-list-heading"><div><h2>Jalur pembelajaran</h2><p>Belajar sesuai kecepatanmu sendiri.</p></div><span className="lesson-total">{filteredLessons.length} dari {lessons[module].length} materi</span></div>
    <div className="lesson-tools"><label className="lesson-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari materi atau topik..." /></label><select className="level-filter" value={level} onChange={(event) => setLevel(event.target.value as 'Semua' | Level)} aria-label="Filter tingkat materi"><option value="Semua">Semua tingkat</option><option value="Pemula">Pemula</option><option value="Menengah">Menengah</option><option value="Lanjutan">Lanjutan</option></select></div>
    <div className="lesson-list">{filteredLessons.map((lesson, index) => {
      const done = attempts.some((attempt) => attempt.lesson_id === lesson.id)
      const exerciseCount = getExerciseCount(lesson)
      const modeLabel = lesson.mode === 'matching' ? 'Cocokkan gambar' : lesson.mode === 'builder' ? 'Susun kalimat' : 'Kuis kaidah'
      return <motion.div key={lesson.id} className="lesson-card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * 0.025, 0.2) }}><div className="lesson-number">{String(lessons[module].indexOf(lesson) + 1).padStart(2, '0')}</div><div className="lesson-main"><div className="lesson-meta"><span className={`level-pill level-${lesson.level.toLowerCase()}`}>{lesson.level}</span><span><Clock3 size={12} /> {lesson.duration}</span><span><Target size={12} /> {exerciseCount} soal</span><span className="lesson-mode">{modeLabel}</span>{done && <span className="completed-pill"><Check size={12} /> Pernah dikerjakan</span>}</div><h3>{lesson.title}</h3><p>{lesson.description}</p></div><button className="lesson-button" onClick={() => onOpenLesson(module, lesson)}>{done ? 'Ulangi' : 'Mulai'} <ArrowRight size={15} /></button></motion.div>
    })}{filteredLessons.length === 0 && <div className="empty-state"><div>🔎</div><h3>Materi belum ditemukan</h3><p>Coba kata kunci atau tingkat pembelajaran yang lain.</p></div>}</div>
  </div>
}

function LessonRunner({ module, lesson, onExit, onComplete }: { module: ModuleKey; lesson: Lesson; onExit: () => void; onComplete: (result: { score: number; total: number; answers: unknown[] }) => Promise<'cloud' | 'local'> }) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [answers, setAnswers] = useState<{ answer: string; correct: boolean }[]>([])
  const [finished, setFinished] = useState(false)
  const [saving, setSaving] = useState(false)
  const [matchSelected, setMatchSelected] = useState<string | null>(null)
  const [matches, setMatches] = useState<Record<string, string>>({})
  const [matchError, setMatchError] = useState(false)
  const [builderOrder, setBuilderOrder] = useState<string[]>([])
  const [storageResult, setStorageResult] = useState<'cloud' | 'local' | null>(null)
  const info = moduleInfo[module]

  const total = lesson.mode === 'matching' ? (lesson.pairs?.length || 0) : lesson.mode === 'builder' ? (lesson.sentences?.length || 0) : (lesson.questions?.length || 0)
  const currentQuestion = lesson.questions?.[questionIndex]
  const currentSentence = lesson.sentences?.[questionIndex]
  const progress = finished ? 100 : lesson.mode === 'matching' ? (Object.keys(matches).length / Math.max(total, 1)) * 100 : ((questionIndex + (submitted ? 1 : 0)) / Math.max(total, 1)) * 100

  async function finish(finalAnswers: { answer: string; correct: boolean }[]) {
    setSaving(true)
    const score = finalAnswers.filter((item) => item.correct).length
    const mode = await onComplete({ score, total, answers: finalAnswers })
    setAnswers(finalAnswers)
    setStorageResult(mode)
    setSaving(false)
    setFinished(true)
  }

  function nextQuestion(correct: boolean, answer: string) {
    const nextAnswers = [...answers, { answer, correct }]
    setAnswers(nextAnswers)
    setSelected(null)
    setSubmitted(false)
    if (questionIndex + 1 >= total) void finish(nextAnswers)
    else setQuestionIndex((value) => value + 1)
  }

  function submitQuiz() {
    if (!selected || !currentQuestion) return
    setSubmitted(true)
  }

  function submitBuilder() {
    if (!currentSentence) return
    const correct = builderOrder.join('|') === currentSentence.answer.join('|')
    setSubmitted(true)
    const nextAnswers = [...answers, { answer: builderOrder.join(' '), correct }]
    setAnswers(nextAnswers)
  }

  function advanceBuilder() {
    if (questionIndex + 1 >= total) void finish(answers)
    else { setQuestionIndex((value) => value + 1); setBuilderOrder([]); setSubmitted(false) }
  }

  function chooseMatch(pairId: string) {
    if (!matchSelected) return
    const pair = lesson.pairs?.find((item) => item.id === pairId)
    if (!pair || matches[pair.id]) return
    if (matchSelected === pair.meaning) {
      const next = { ...matches, [pair.id]: pair.meaning }
      setMatches(next)
      setMatchSelected(null)
      setMatchError(false)
      if (Object.keys(next).length === total) {
        const final = lesson.pairs?.map((item) => ({ answer: `${item.arabic}:${item.meaning}`, correct: true })) || []
        window.setTimeout(() => void finish(final), 450)
      }
    } else {
      setMatchError(true)
      window.setTimeout(() => { setMatchError(false); setMatchSelected(null) }, 700)
    }
  }

  const score = answers.filter((item) => item.correct).length

  return <div className="runner-page">
    <div className="runner-top"><button className="back-link" onClick={onExit}><ArrowLeft size={16} /> KEMBALI KE MATERI</button><div className="runner-module-label"><span>{info.icon}</span>{info.title}</div></div>
    {!finished ? <>
      <div className="runner-heading"><div><div className="eyebrow">{lesson.level.toUpperCase()} · {lesson.duration.toUpperCase()}</div><h1>{lesson.title}</h1><p>{lesson.description}</p></div><div className="runner-counter">{lesson.mode === 'matching' ? Object.keys(matches).length : questionIndex + (submitted ? 1 : 0)} <span>/ {total}</span></div></div>
      <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
      {lesson.mode === 'matching' && <div className="exercise-card"><div className="exercise-heading"><div><span className="exercise-kicker">COCOKKAN PASANGAN</span><h2>Hubungkan kata dengan artinya</h2><p>Pilih satu kosakata Arab, lalu pilih arti yang sesuai.</p></div><div className="exercise-decoration">🧠</div></div><div className="matching-layout"><div className="match-column"><div className="match-label">KOSAKATA ARAB</div>{lesson.pairs?.map((pair) => <div key={pair.id} className={`match-word ${matchSelected === pair.meaning ? 'match-selected' : ''} ${matches[pair.id] ? 'match-done' : ''}`}><button className="match-word-select" disabled={Boolean(matches[pair.id])} onClick={() => { setMatchSelected(pair.meaning); setMatchError(false) }} aria-label={`Pilih kosakata ${pair.arabic}`}><span className="arabic-text" lang="ar" dir="rtl">{pair.arabic}</span></button>{matches[pair.id] ? <Check size={16} /> : <SpeechButton text={pair.arabic} />}</div>)}</div><div className="match-column"><div className="match-label">ARTI / MAKNA</div>{[...(lesson.pairs || [])].sort((a, b) => a.meaning.localeCompare(b.meaning)).map((pair) => <button key={pair.id} className={`match-meaning ${matches[pair.id] ? 'match-done' : ''} ${matchError && matchSelected && !matches[pair.id] ? 'match-wrong' : ''}`} disabled={Boolean(matches[pair.id])} onClick={() => chooseMatch(pair.id)}><span className="match-emoji">{pair.emoji}</span><span>{pair.meaning}</span>{matches[pair.id] && <Check size={16} />}</button>)}</div></div>{matchError && <div className="inline-feedback wrong"><CircleHelp size={15} /> Belum tepat. Coba pasangan yang lain, ya.</div>}<div className="match-hint"><Lightbulb size={15} /> Petunjuk: {lesson.pairs?.find((pair) => pair.meaning === matchSelected)?.hint || 'Dengarkan pelafalan dengan menekan ikon suara.'}</div></div>}
      {lesson.mode === 'quiz' && currentQuestion && <QuizCard question={currentQuestion} selected={selected} submitted={submitted} onSelect={setSelected} onSubmit={submitQuiz} onNext={() => nextQuestion(selected === currentQuestion.answer, selected || '')} isLast={questionIndex + 1 === total} />}
      {lesson.mode === 'builder' && currentSentence && <BuilderCard task={currentSentence} order={builderOrder} submitted={submitted} onAdd={(word) => setBuilderOrder((current) => [...current, word])} onRemove={(index) => setBuilderOrder((current) => current.filter((_, i) => i !== index))} onSubmit={submitBuilder} onNext={advanceBuilder} isLast={questionIndex + 1 === total} />}
    </> : <div className="result-card"><div className="result-confetti">✦</div><div className="result-icon"><Trophy size={34} /></div><div className="eyebrow">LATIHAN SELESAI</div><h1>Bagus! Kamu sudah berlatih.</h1><p>Setiap latihan membuat pemahamanmu semakin kuat. Teruskan perjalanan belajarmu.</p><div className="result-score"><strong>{score}</strong><span>/ {total}</span><small>jawaban benar</small></div><div className="result-message">{score === total ? 'Luar biasa! Semua jawabanmu tepat.' : score > 0 ? 'Kerja bagus! Pelajari kembali bagian yang belum tepat.' : 'Tidak apa-apa. Coba pelajari pembahasan dan ulangi lagi.'}</div><div className="result-storage"><Cloud size={14} /> {saving ? 'Menyimpan progres...' : storageResult === 'cloud' ? 'Progres tersimpan di akun belajar anonim.' : 'Progres tersimpan di perangkat ini.'}</div><div className="result-actions"><button className="secondary-button" onClick={onExit}>Kembali ke materi</button><button className="primary-button" onClick={() => { setQuestionIndex(0); setSelected(null); setSubmitted(false); setAnswers([]); setFinished(false); setMatches({}); setMatchSelected(null); setBuilderOrder([]); setStorageResult(null) }}>Ulangi latihan <RotateCcw size={15} /></button></div></div>}
  </div>
}

function QuizCard({ question, selected, submitted, onSelect, onSubmit, onNext, isLast }: { question: QuizQuestion; selected: string | null; submitted: boolean; onSelect: (value: string) => void; onSubmit: () => void; onNext: () => void; isLast: boolean }) {
  const correct = selected === question.answer
  return <div className="exercise-card quiz-card"><div className="exercise-heading"><div><span className="exercise-kicker">PILIH JAWABAN YANG TEPAT</span><h2>{question.prompt}</h2></div><div className="exercise-decoration">💡</div></div>{question.arabic && <div className="arabic-prompt"><span className="arabic-text" lang="ar" dir="rtl">{question.arabic}</span><SpeechButton text={question.arabic} /></div>}<div className="option-list">{question.options.map((option, index) => <button key={option} disabled={submitted} className={`answer-option ${selected === option ? 'option-selected' : ''} ${submitted && option === question.answer ? 'option-correct' : ''} ${submitted && selected === option && !correct ? 'option-wrong' : ''}`} onClick={() => onSelect(option)}><span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>{submitted && option === question.answer && <Check size={17} />}</button>)}</div>{submitted && <div className={`explanation-box ${correct ? 'explanation-good' : 'explanation-bad'}`}><div className="explanation-title">{correct ? <Check size={16} /> : <Lightbulb size={16} />}{correct ? 'Jawaban benar!' : `Jawaban yang tepat: ${question.answer}`}</div><p>{question.explanation}</p></div>}<div className="exercise-actions">{!submitted ? <button className="primary-button" disabled={!selected} onClick={onSubmit}>Periksa jawaban <ArrowRight size={16} /></button> : <button className="primary-button" onClick={onNext}>{isLast ? 'Lihat hasil' : 'Soal berikutnya'} <ArrowRight size={16} /></button>}</div></div>
}

function BuilderCard({ task, order, submitted, onAdd, onRemove, onSubmit, onNext, isLast }: { task: SentenceTask; order: string[]; submitted: boolean; onAdd: (word: string) => void; onRemove: (index: number) => void; onSubmit: () => void; onNext: () => void; isLast: boolean }) {
  const correct = order.join('|') === task.answer.join('|')
  const remaining = task.words.filter((word) => !order.includes(word))
  return <div className="exercise-card builder-card"><div className="exercise-heading"><div><span className="exercise-kicker">SUSUN KATA</span><h2>{task.prompt}</h2><p>{task.meaning}</p></div><div className="exercise-decoration">🧱</div></div><div className="builder-answer"><div className="match-label">SUSUNAN KALIMATMU</div><div className="builder-slots" dir="rtl">{order.length ? order.map((word, index) => <button key={`${word}-${index}`} className="builder-token" disabled={submitted} onClick={() => onRemove(index)}>{word}<X size={12} /></button>) : <span className="builder-placeholder">Pilih kata di bawah untuk menyusun kalimat...</span>}</div></div><div className="match-label builder-label">PILIHAN KATA</div><div className="builder-words" dir="rtl">{remaining.map((word) => <button key={word} className="builder-token available" disabled={submitted} onClick={() => onAdd(word)}>{word}</button>)}</div>{submitted && <div className={`explanation-box ${correct ? 'explanation-good' : 'explanation-bad'}`}><div className="explanation-title">{correct ? <Check size={16} /> : <Lightbulb size={16} />}{correct ? 'Susunan benar!' : `Susunan yang tepat: ${task.answer.join(' ')}`}</div><p>{task.explanation}</p></div>}<div className="exercise-actions">{!submitted ? <button className="primary-button" disabled={order.length !== task.words.length} onClick={onSubmit}>Periksa susunan <ArrowRight size={16} /></button> : <button className="primary-button" onClick={onNext}>{isLast ? 'Lihat hasil' : 'Kalimat berikutnya'} <ArrowRight size={16} /></button>}</div></div>
}

function ProgressPage({ attempts, totalQuestions, averageScore }: { attempts: Attempt[]; totalQuestions: number; averageScore: number }) {
  const byModule = (Object.keys(moduleInfo) as ModuleKey[]).map((module) => ({ module, count: attempts.filter((item) => item.module === module).length }))
  return <div className="progress-page"><div className="page-intro"><div className="eyebrow"><Target size={14} /> PERJALANAN BELAJARMU</div><h1>Progres <span>belajar</span></h1><p>Setiap langkah kecil adalah kemajuan. Lihat perkembangan latihanmu di sini.</p></div><div className="progress-stats"><StatCard icon={<Trophy size={18} />} label="Latihan selesai" value={String(attempts.length)} note="Total percobaan" tone="green" /><StatCard icon={<Star size={18} />} label="Rata-rata nilai" value={`${averageScore}%`} note="Dari semua percobaan" tone="peach" /><StatCard icon={<BookOpen size={18} />} label="Soal dikerjakan" value={String(totalQuestions)} note="Akumulasi seluruh soal" tone="blue" /></div><div className="progress-content-grid"><div className="progress-panel"><div className="panel-heading"><div><h2>Aktivitas per modul</h2><p>Jumlah latihan yang pernah kamu kerjakan.</p></div></div><div className="module-progress-list">{byModule.map(({ module, count }) => <div className="module-progress-row" key={module}><div className={`mini-module-icon module-${moduleInfo[module].color}`}>{moduleInfo[module].icon}</div><div className="module-progress-main"><div><b>{moduleInfo[module].title}</b><span>{count} percobaan</span></div><div className="progress-track"><span style={{ width: `${Math.min(count * 22, 100)}%` }} /></div></div></div>)}</div></div><div className="progress-panel encouragement-panel"><div className="encouragement-icon">🌱</div><h3>Terus bertumbuh</h3><p>Belajar bahasa membutuhkan latihan berulang. Kembali ke materi yang belum dikuasai dan rayakan setiap kemajuan.</p><div className="encouragement-note"><Lightbulb size={15} /> Tips: luangkan 10–15 menit setiap hari untuk berlatih.</div></div></div><div className="history-panel"><div className="panel-heading"><div><h2>Riwayat latihan</h2><p>Catatan dari latihan yang telah kamu selesaikan.</p></div></div>{attempts.length ? <div className="history-list">{attempts.slice(0, 12).map((attempt) => <div className="history-item" key={attempt.id}><div className={`history-icon module-${moduleInfo[attempt.module].color}`}>{moduleInfo[attempt.module].icon}</div><div className="history-main"><b>{lessons[attempt.module].find((lesson) => lesson.id === attempt.lesson_id)?.title || attempt.lesson_id}</b><span>{moduleInfo[attempt.module].title} · {new Date(attempt.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</span></div><div className="history-score">{attempt.score}/{attempt.total_questions}<small>benar</small></div></div>)}</div> : <div className="empty-state"><div>📖</div><h3>Belum ada riwayat latihan</h3><p>Mulai satu materi untuk melihat perkembangan belajarmu di sini.</p></div>}</div></div>
}

export default App
