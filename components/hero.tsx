import { useRef, useEffect } from "react"
import { profile } from "@/lib/portfolio-data"
import { ArrowDown } from "lucide-react"
import { LinkedinIcon } from "@/components/social-icons"
import { useI18n } from "@/lib/language"

export function Hero() {
  const { t } = useI18n()
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = glowRef.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      el.style.setProperty("--x", `${e.clientX - rect.left}px`)
      el.style.setProperty("--y", `${e.clientY - rect.top}px`)
    }
    el.addEventListener("mousemove", onMove)
    return () => el.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <section
      ref={glowRef}
      className="relative grid-bg overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28"
    >
      <div className="glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        {profile.available && (
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {t.hero.available}
          </div>
        )}

        <p className="mb-4 font-mono text-sm text-primary">{t.hero.hello}</p>
        <h1 className="max-w-3xl text-balance text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
          {profile.name}
        </h1>
        <h2 className="mt-3 max-w-3xl text-balance text-3xl font-bold leading-tight text-muted-foreground md:text-5xl">
          <span className="text-gradient">{t.hero.role}</span>
        </h2>
        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          {t.hero.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t.hero.viewWork}
          </a>
          <a
            href={profile.cv}
            download
            className="rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-card"
          >
            {t.hero.downloadCv}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-card"
          >
            {t.hero.contact}
          </a>
          {profile.socials.linkedin ? (
            <div className="ml-2 flex items-center gap-1">
              <SocialIcon href={profile.socials.linkedin} label="LinkedIn">
                <LinkedinIcon className="size-5" />
              </SocialIcon>
            </div>
          ) : null}
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {t.stats.map((s) => (
            <div key={s.label} className="bg-card px-6 py-6">
              <dt className="text-3xl font-bold tracking-tight md:text-4xl">{s.value}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 flex justify-center text-muted-foreground">
          <ArrowDown className="size-5 animate-bounce" />
        </div>
      </div>
    </section>
  )
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-card hover:text-primary"
    >
      {children}
    </a>
  )
}
