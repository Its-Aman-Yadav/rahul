"use client"

import { GraduationCap, BookOpen } from "lucide-react"
import { useScrollAnimate } from "@/hooks/use-scroll-animate"
import { cn } from "@/lib/utils"

const education = [
  {
    degree: "Master of Tourism (MTTM)",
    field: "Tourism Management",
    school: "MGKVP, Varanasi",
    period: "2023 - 2025",
    featured: true,
  },
  {
    degree: "Diploma in Tourism",
    field: "Tourism Management",
    school: "Banaras Hindu University",
    period: "2021 - 2023",
    featured: true,
  },
  {
    degree: "Bachelor of Arts",
    field: "Geography",
    school: "VBSPU, Jaunpur",
    period: "2019 - 2022",
    featured: false,
  },
  {
    degree: "Yoga Certificate",
    field: "Yoga Studies",
    school: "Banaras Hindu University",
    period: "2024",
    featured: false,
  },
]

export function EducationSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimate()
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimate()

  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-[1200px] px-6">
        <div
          ref={headerRef}
          className={cn(
            "mb-16 transition-all duration-700",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Education
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Academic
            <br />
            <span className="text-muted-foreground">foundations.</span>
          </h2>
        </div>

        <div
          ref={gridRef}
          className={cn(
            "grid gap-4 md:grid-cols-2 stagger-children",
            gridVisible && "is-visible"
          )}
        >
          {education.map((edu) => (
            <div
              key={edu.degree + edu.school}
              className={cn(
                "group relative overflow-hidden rounded-2xl border p-6 md:p-8 transition-all duration-500 hover-tilt glow-border",
                edu.featured
                  ? "border-primary/20 bg-card"
                  : "border-border bg-card/50"
              )}
            >
              {/* Background decoration */}
              {edu.featured && (
                <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />
              )}

              <div className="relative z-10 flex items-start gap-4">
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-500",
                    edu.featured
                      ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                      : "bg-secondary text-muted-foreground group-hover:text-primary"
                  )}
                >
                  {edu.featured ? (
                    <GraduationCap className="h-6 w-6" />
                  ) : (
                    <BookOpen className="h-5 w-5" />
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-bold tracking-tight text-foreground md:text-lg">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary/80">{edu.field}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span>{edu.school}</span>
                    <span className="h-1 w-1 rounded-full bg-border" />
                    <span>{edu.period}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
