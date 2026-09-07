import { useI18n } from "@/lib/language"
import { cn } from "@/lib/utils"
import type { Lang } from "@/lib/translations"

const options: { id: Lang; label: string }[] = [
  { id: "fr", label: "FR" },
  { id: "en", label: "EN" },
  { id: "de", label: "DE" },
]

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n()

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        "inline-flex rounded-full border border-border bg-card p-0.5 text-xs font-medium",
        className,
      )}
    >
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => setLang(opt.id)}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors",
            lang === opt.id
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
