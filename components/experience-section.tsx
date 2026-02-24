"use client"

import { useState } from "react"
import { Briefcase, ChevronRight, MapPin } from "lucide-react"
import { useScrollAnimate } from "@/hooks/use-scroll-animate"
import { cn } from "@/lib/utils"

const experiences = [
  {
    title: "Operations & Community Manager",
    org: "BehtarWay",
    dates: "Dec 2025 - Present",
    location: "Varanasi",
    current: true,
    highlights: [
      "Leading on-ground operations for urban mobility + community coordination",
      "Driving execution aligned with Smart City Varanasi initiative",
      "Managing field teams, daily ops, and service quality city-wide",
      "Turning digital mobility goals into citizen-friendly impact",
    ],
  },
  {
    title: "Field Operations Associate",
    org: "BehtarWay",
    dates: "Sep 2025 - Nov 2025",
    location: "Varanasi",
    current: false,
    highlights: [
      "App promotion and growth across Banaras",
      "On-ground insights, local outreach, and user engagement strategies",
      "Field operations and market research for meaningful local experience",
    ],
  },
  {
    title: "Travel Operations Intern",
    org: "Kashi Voyages Tours",
    dates: "Apr 2025 - May 2025",
    location: "Varanasi",
    current: false,
    highlights: [
      "Tour planning, itinerary preparation, and customer coordination",
      "Ticketing, booking, and travel documentation",
    ],
  },
  {
    title: "Train Captain - IRCTC Aastha Special",
    org: "Tour Assistance India",
    dates: "Jan 2024 - Feb 2024",
    location: "Ayodhya",
    current: false,
    highlights: [
      "Managed onboard operations and passenger coordination",
      "Logistics, Ram Mandir Darshan itineraries, safety & issue resolution",
    ],
  },
  {
    title: "Field Auditor - Nanhi Kali",
    org: "Nandi Foundation",
    dates: "Dec 2023 - Jan 2024",
    location: "Field",
    current: false,
    highlights: [
      "Field audits and surveys in primary schools",
      "Stakeholder interactions and field-level problem resolution",
    ],
  },
  {
    title: "Assistant Event Manager",
    org: "Crowneventz Varanasi",
    dates: "Aug 2022 - Dec 2023",
    location: "Varanasi",
    current: false,
    highlights: [
      "Planning and execution of weddings, corporate & social events",
      "Vendor management, logistics, and real-time issue resolution",
    ],
  },
]

export function ExperienceSection() {
  const [expanded, setExpanded] = useState<number | null>(0)
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimate()
  const { ref: timelineRef, isVisible: timelineVisible } = useScrollAnimate()

  return (
    <section id="experience" className="relative py-24 md:py-32">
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
            The Journey
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Building impact,
            <br />
            <span className="text-muted-foreground">one role at a time.</span>
          </h2>
        </div>

        <div
          ref={timelineRef}
          className={cn(
            "relative stagger-children",
            timelineVisible && "is-visible"
          )}
        >
          {/* Main line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-border to-transparent hidden md:block" />

          <div className="flex flex-col gap-3">
            {experiences.map((exp, i) => {
              const isOpen = expanded === i

              return (
                <div key={i} className="relative flex gap-6 md:pl-14">
                  {/* Timeline node */}
                  <div className="absolute left-0 top-6 hidden md:flex">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-500",
                        exp.current
                          ? "border-primary bg-primary/20 animate-pulse-glow"
                          : isOpen
                          ? "border-primary/50 bg-primary/10"
                          : "border-border bg-card"
                      )}
                    >
                      <Briefcase
                        className={cn(
                          "h-4 w-4 transition-colors",
                          exp.current || isOpen ? "text-primary" : "text-muted-foreground"
                        )}
                      />
                    </div>
                  </div>

                  {/* Interactive card */}
                  <button
                    onClick={() => setExpanded(isOpen ? null : i)}
                    className={cn(
                      "w-full rounded-2xl border text-left transition-all duration-500 overflow-hidden",
                      isOpen
                        ? "border-primary/30 bg-card shadow-lg shadow-primary/5"
                        : "border-border bg-card/50 hover:border-border hover:bg-card"
                    )}
                  >
                    <div className="flex items-center gap-4 p-5 md:p-6">
                      {/* Current badge */}
                      {exp.current && (
                        <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                          Current
                        </span>
                      )}

                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold tracking-tight text-foreground md:text-lg truncate">
                          {exp.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span className="font-medium text-primary/80">{exp.org}</span>
                          <span className="h-1 w-1 rounded-full bg-border" />
                          <span>{exp.dates}</span>
                          <span className="h-1 w-1 rounded-full bg-border" />
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <ChevronRight
                        className={cn(
                          "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300",
                          isOpen && "rotate-90 text-primary"
                        )}
                      />
                    </div>

                    {/* Expandable content */}
                    <div
                      className={cn(
                        "grid transition-all duration-500",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-border/50 px-5 pb-5 pt-4 md:px-6">
                          <div className="flex flex-wrap gap-2">
                            {exp.highlights.map((h, j) => (
                              <span
                                key={j}
                                className="rounded-lg bg-secondary/70 px-3 py-2 text-xs leading-relaxed text-muted-foreground"
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
