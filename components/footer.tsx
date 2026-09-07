import { profile } from "@/lib/portfolio-data"
import { LinkedinIcon } from "@/components/social-icons"
import { useI18n } from "@/lib/language"

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {profile.name}. {t.footer.built}
        </p>
        <div className="flex items-center gap-2">
          {profile.socials.linkedin ? (
            <Social href={profile.socials.linkedin} label="LinkedIn">
              <LinkedinIcon className="size-5" />
            </Social>
          ) : null}
        </div>
      </div>
    </footer>
  )
}

function Social({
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
