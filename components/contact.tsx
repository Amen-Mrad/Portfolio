import { useState } from "react"
import { profile } from "@/lib/portfolio-data"
import { SectionHeading } from "@/components/section-heading"
import { Send, Check, Loader2 } from "lucide-react"
import { useI18n } from "@/lib/language"

type Status = "idle" | "sending" | "sent" | "error" | "confirm"

export function Contact() {
  const { t } = useI18n()
  const [status, setStatus] = useState<Status>("idle")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (String(data.get("website") || "").trim()) return

    setStatus("sending")

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.formsubmitId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          _subject: `Portfolio — ${data.get("name")}`,
          _template: "table",
          _captcha: "false",
        }),
      })

      const result = (await response.json().catch(() => null)) as
        | { success?: string | boolean; message?: string }
        | null

      const message = (result?.message || "").toLowerCase()
      if (!response.ok || result?.success === "false" || result?.success === false) {
        if (message.includes("confirm") || message.includes("activate")) {
          setStatus("confirm")
          return
        }
        setStatus("error")
        return
      }

      if (message.includes("confirm") || message.includes("activate")) {
        setStatus("confirm")
        return
      }

      setStatus("sent")
      form.reset()
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-28">
      <SectionHeading index="07" title={t.contact.title} />

      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="text-balance text-3xl font-bold leading-tight md:text-4xl">
            {t.contact.heading}
            <span className="text-gradient">{t.contact.headingAccent}</span>
          </h3>
          <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            {t.contact.body}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-block font-mono text-lg text-primary underline-offset-4 hover:underline"
          >
            {profile.email}
          </a>
          <a
            href={profile.phoneHref}
            className="mt-2 block font-mono text-lg text-primary underline-offset-4 hover:underline"
          >
            {profile.phone}
          </a>
        </div>

        <form onSubmit={handleSubmit} className="relative flex flex-col gap-4">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
            aria-hidden="true"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t.contact.name} name="name" placeholder={t.contact.namePlaceholder} />
            <Field
              label={t.contact.email}
              name="email"
              type="email"
              placeholder={t.contact.emailPlaceholder}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm text-muted-foreground">
              {t.contact.message}
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder={t.contact.messagePlaceholder}
              className="resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
            />
          </div>
          {status === "error" ? (
            <p className="text-sm text-destructive">{t.contact.error}</p>
          ) : null}
          {status === "confirm" ? (
            <p className="text-sm text-muted-foreground">{t.contact.confirm}</p>
          ) : null}
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <Loader2 className="size-4 animate-spin" /> {t.contact.sending}
              </>
            ) : status === "sent" ? (
              <>
                <Check className="size-4" /> {t.contact.sent}
              </>
            ) : (
              <>
                <Send className="size-4" /> {t.contact.send}
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  )
}
