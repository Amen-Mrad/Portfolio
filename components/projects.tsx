import { projectMeta } from "@/lib/portfolio-data"
import { SectionHeading } from "@/components/section-heading"
import { ArrowUpRight } from "lucide-react"
import { useI18n } from "@/lib/language"

export function Projects() {
  const { t } = useI18n()

  return (
    <section id="work" className="scroll-mt-24 border-t border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <SectionHeading index="04" title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className="grid gap-6 md:grid-cols-2">
          {t.projects.items.map((copy, index) => {
            const p = projectMeta[index]
            const external = p.link.startsWith("http")
            return (
              <a
                key={copy.title}
                href={p.link}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40 ${
                  p.featured ? "md:col-span-1" : "md:col-span-2"
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={`${t.projects.screenshot} ${copy.title}`}
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-mono text-sm text-muted-foreground">
                      Rapid-Poste · 2024
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <span className="absolute right-4 top-4 rounded-full border border-border bg-background/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                    {p.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold transition-colors group-hover:text-primary">
                      {copy.title}
                    </h3>
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                  <p className="mt-2 flex-1 text-pretty leading-relaxed text-muted-foreground">
                    {copy.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-secondary px-2 py-0.5 font-mono text-xs text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
