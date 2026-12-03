import { supabase } from './supabase'
import type { ModuleKey } from '../data/lessons'

export type Attempt = {
  id: string
  module: ModuleKey
  lesson_id: string
  score: number
  total_questions: number
  answers: unknown[]
  created_at: string
}

const LOCAL_KEY = 'lughati-progress-v1'

function readLocal(): Attempt[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]') as Attempt[]
  } catch {
    return []
  }
}

function writeLocal(attempt: Attempt) {
  const attempts = [attempt, ...readLocal()].slice(0, 100)
  localStorage.setItem(LOCAL_KEY, JSON.stringify(attempts))
}

async function ensureAnonymousSession() {
  if (!supabase) return false
  const { data: { session }, error: sessionError } = await supabase.auth.getSession()
  if (sessionError) throw sessionError
  if (session) return true
  const { error } = await supabase.auth.signInAnonymously()
  if (error) throw error
  return true
}

export async function loadAttempts(): Promise<{ attempts: Attempt[]; mode: 'cloud' | 'local' }> {
  if (supabase) {
    try {
      await ensureAnonymousSession()
      const { data, error } = await supabase
        .from('learning_attempts')
        .select('id,module,lesson_id,score,total_questions,answers,created_at')
        .order('created_at', { ascending: false })
        .limit(100)
      if (error) throw error
      return { attempts: (data || []) as Attempt[], mode: 'cloud' }
    } catch (error) {
      console.warn('Supabase belum dapat digunakan. Progres disimpan lokal.', error)
    }
  }
  return { attempts: readLocal(), mode: 'local' }
}

export async function saveAttempt(input: Omit<Attempt, 'id' | 'created_at'>): Promise<'cloud' | 'local'> {
  const localAttempt: Attempt = {
    ...input,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  }

  if (supabase) {
    try {
      await ensureAnonymousSession()
      const { error } = await supabase.from('learning_attempts').insert({
        module: input.module,
        lesson_id: input.lesson_id,
        score: input.score,
        total_questions: input.total_questions,
        answers: input.answers,
      })
      if (error) throw error
      return 'cloud'
    } catch (error) {
      console.warn('Gagal menyimpan ke cloud. Menyimpan progres secara lokal.', error)
    }
  }

  writeLocal(localAttempt)
  return 'local'
}
