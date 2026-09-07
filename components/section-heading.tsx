export function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string
  title: string
  subtitle?: string
}) {
  return (
    <div className="mb-12 flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="font-mono text-sm text-primary">{index}</span>
        <span className="h-px w-12 bg-border" />
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
      </div>
      {subtitle && (
        <p className="max-w-xl text-pretty text-muted-foreground">{subtitle}</p>
      )}
    </div>
  )
}
