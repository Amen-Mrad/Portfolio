import { experienceMeta } from "@/lib/portfolio-data"
import { SectionHeading } from "@/components/section-heading"
import { useI18n } from "@/lib/language"

export function Experience() {
  const { t } = useI18n()

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading index="05" title={t.experience.title} />

      <ol className="relative border-l border-border">
        {t.experience.items.map((job, index) => (
          <li key={job.role + job.company} className="group ms-6 pb-12 last:pb-0">
            <span className="absolute -start-[7px] mt-1.5 size-3.5 rounded-full border-2 border-background bg-border transition-colors group-hover:bg-primary" />
            <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
              {experienceMeta[index].period}
            </p>
            <h3 className="mt-1 text-lg font-semibold">
              {job.role} <span className="text-primary">· {job.company}</span>
            </h3>
            <p className="mt-2 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              {job.description}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {experienceMeta[index].tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
