import { SectionHeading } from "@/components/section-heading"
import { useI18n } from "@/lib/language"

export function Skills() {
  const { t } = useI18n()

  return (
    <section id="skills" className="scroll-mt-24 border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <SectionHeading index="02" title={t.skills.title} subtitle={t.skills.subtitle} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.skills.groups.map((cat) => (
            <div
              key={cat.group}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <h3 className="mb-4 font-mono text-sm text-primary">{cat.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-secondary px-2.5 py-1 text-sm text-secondary-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          {t.skills.languagesLabel} : {t.skills.spoken.join(" · ")}
        </p>
      </div>
    </section>
  )
}
