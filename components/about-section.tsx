"use client"

import Image from "next/image"
import { Bus, Users, Plane, MapPin, ArrowUpRight } from "lucide-react"
import { useScrollAnimate } from "@/hooks/use-scroll-animate"
import { cn } from "@/lib/utils"

const capabilities = [
  {
    icon: Bus,
    title: "Urban Mobility",
    desc: "Turning digital mobility goals into citizen-friendly, on-ground impact across Varanasi.",
    gradient: "from-primary/20 to-primary/5",
  },
  {
    icon: Users,
    title: "Community Ops",
    desc: "Building community-driven solutions through direct engagement and local outreach.",
    gradient: "from-primary/15 to-primary/5",
  },
  {
    icon: Plane,
    title: "Travel & Events",
    desc: "Tour planning, event execution, and seamless guest experiences from end to end.",
    gradient: "from-primary/10 to-primary/5",
  },
]

export function AboutSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimate()
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimate()

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section label */}
        <div
          ref={sectionRef}
          className={cn(
            "mb-16 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Who I Am
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            A people-first operator
            <br />
            <span className="text-muted-foreground">shaping smart cities.</span>
          </h2>
        </div>

        {/* Two column: Image + Text */}
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Portrait with accent frame */}
          <div
            className={cn(
              "relative transition-all duration-700 delay-150",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            )}
          >
            <div className="relative overflow-hidden rounded-2xl border border-border/50 shadow-xl">
              <Image
                src="/images/img2.jpg"
                alt="Rahul Singh Yadav"
                width={800}
                height={1000}
                className="h-auto w-full transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />

              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-xl border border-border/50 bg-card/80 p-4 backdrop-blur-xl">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary animate-pulse-glow">
                  <MapPin className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Varanasi, India</p>
                  <p className="text-xs text-muted-foreground">Smart City Varanasi Project</p>
                </div>
              </div>
            </div>

            {/* Decorative accent line */}
            <div className="absolute -right-4 top-8 bottom-8 w-1 rounded-full bg-gradient-to-b from-primary/60 via-primary/20 to-transparent hidden lg:block" />
          </div>

          {/* Text content */}
          <div
            className={cn(
              "transition-all duration-700 delay-300",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            )}
          >
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed">
              I manage on-ground operations for <span className="text-foreground font-semibold">BehtarWay</span> under the Smart City Varanasi initiative -- driving urban mobility, coordinating field teams, and building community engagement from the streets up.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed">
              With a postgraduate background in Tourism & Travel Management, I bring diverse field experience from <span className="text-foreground font-semibold">IRCTC train operations</span>, <span className="text-foreground font-semibold">hospitality events</span>, <span className="text-foreground font-semibold">social audits</span>, and travel logistics.
            </p>

            {/* Quick facts */}
            <div className="mt-8 flex flex-wrap gap-3">
              {["Smart City Ops", "Field Execution", "Community Building", "Travel & Tourism"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-secondary/50 px-4 py-2 text-xs font-medium text-foreground transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="#experience"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-300 hover:gap-3"
            >
              See my journey
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Capability cards (bento-style) */}
        <div
          ref={cardsRef}
          className={cn(
            "mt-20 grid gap-4 md:grid-cols-3 stagger-children",
            cardsVisible && "is-visible"
          )}
        >
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:border-primary/30 hover-tilt glow-border"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cap.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
              <div className="relative z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
                  <cap.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
