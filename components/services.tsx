import { SectionHeading } from "@/components/section-heading"
import { Layers, Server, Gauge, Palette } from "lucide-react"
import { useI18n } from "@/lib/language"

const icons = { Layers, Server, Gauge, Palette }

export function Services() {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <SectionHeading index="03" title={t.services.title} subtitle={t.services.subtitle} />

      <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
        {t.services.items.map((s) => {
          const Icon = icons[s.icon as keyof typeof icons]
          return (
            <div
              key={s.title}
              className="group bg-card p-8 transition-colors hover:bg-accent"
            >
              <div className="mb-5 grid size-12 place-items-center rounded-xl border border-border bg-secondary text-primary transition-colors group-hover:border-primary/40">
                <Icon className="size-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
