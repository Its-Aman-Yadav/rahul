export function MarqueeBanner() {
  const items = [
    "Smart City Operations",
    "Urban Mobility",
    "Community Building",
    "Field Execution",
    "Travel & Tourism",
    "Event Management",
    "IRCTC Operations",
    "Social Audits",
    "Guest Experience",
    "Spatial Analysis",
  ]

  return (
    <div className="relative overflow-hidden border-y border-border bg-card/30 py-5">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />

      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-6 flex items-center gap-3 text-sm font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
