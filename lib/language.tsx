import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { translations, type Lang } from "@/lib/translations"

const STORAGE_KEY = "portfolio-lang"

type I18nContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (typeof translations)["fr"]
}

const I18nContext = createContext<I18nContextValue | null>(null)

function readStoredLang(): Lang {
  if (typeof window === "undefined") return "fr"
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === "fr" || stored === "en" || stored === "de") return stored
  const nav = navigator.language.toLowerCase()
  if (nav.startsWith("de")) return "de"
  if (nav.startsWith("en")) return "en"
  return "fr"
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = translations[lang].meta.title
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute("content", translations[lang].meta.description)
  }, [lang])

  function setLang(next: Lang) {
    setLangState(next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  const value = useMemo(
    () => ({ lang, setLang, t: translations[lang] }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider")
  return ctx
}
