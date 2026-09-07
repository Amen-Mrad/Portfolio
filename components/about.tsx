import { profile } from "@/lib/portfolio-data"
import { SectionHeading } from "@/components/section-heading"
import { MapPin, Mail, Phone } from "lucide-react"
import { useI18n } from "@/lib/language"

export function About() {
  const { t } = useI18n()

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading index="01" title={t.about.title} />

      <div className="grid items-start gap-12 md:grid-cols-5">
        <div className="md:col-span-3">
          <div className="space-y-5 text-pretty leading-relaxed text-muted-foreground">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4 text-primary" />
              {profile.location}
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4 text-primary" />
              {profile.email}
            </a>
            <a
              href={profile.phoneHref}
              className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="size-4 text-primary" />
              {profile.phone}
            </a>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="group relative mx-auto max-w-xs">
            <div className="absolute -inset-3 rounded-2xl border border-primary/30 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
            <div className="relative overflow-hidden rounded-2xl border border-border">
              <img
                src="/portrait.png"
                alt={`${t.about.portrait} ${profile.name}`}
                width={480}
                height={560}
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-primary/5 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
