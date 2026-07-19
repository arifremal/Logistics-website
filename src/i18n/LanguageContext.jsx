import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { en } from './en'
import { ar } from './ar'
import { getMessage, interpolate } from './utils'

const STORAGE_KEY = 'gulf-ai-lang'
const dictionaries = { en, ar }

const LanguageContext = createContext(null)

function readStoredLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'ar' || stored === 'en') return stored
  } catch {
    /* ignore */
  }
  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() =>
    typeof window !== 'undefined' ? readStoredLang() : 'en',
  )

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
    root.classList.toggle('lang-ar', lang === 'ar')
  }, [lang])

  const dict = dictionaries[lang]

  const t = useCallback(
    (key, vars) => {
      const fallback = dictionaries.en
      const value = getMessage(dict, key) ?? getMessage(fallback, key) ?? key
      return typeof value === 'string' ? interpolate(value, vars) : key
    },
    [dict],
  )

  const m = useMemo(() => dict, [dict])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      m,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      isRtl: lang === 'ar',
    }),
    [lang, setLang, t, m],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
