import { educationMeta } from "@/lib/portfolio-data"
import { SectionHeading } from "@/components/section-heading"
import { useI18n } from "@/lib/language"

export function Education() {
  const { t } = useI18n()

  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-20 md:pb-28">
      <SectionHeading index="06" title={t.education.title} />

      <ol className="relative border-l border-border">
        {t.education.items.map((item, index) => (
          <li key={item.title} className="group ms-6 pb-12 last:pb-0">
            <span className="absolute -start-[7px] mt-1.5 size-3.5 rounded-full border-2 border-background bg-border transition-colors group-hover:bg-primary" />
            <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
              {educationMeta[index].period}
            </p>
            <h3 className="mt-1 text-lg font-semibold">
              {item.title} <span className="text-primary">· {item.school}</span>
            </h3>
            {item.description ? (
              <p className="mt-2 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  )
}
