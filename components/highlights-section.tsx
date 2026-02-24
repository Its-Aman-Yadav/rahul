"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ArrowUpRight, Globe, Compass, Map } from "lucide-react"
import { useScrollAnimate } from "@/hooks/use-scroll-animate"
import { cn } from "@/lib/utils"

const gallery = [
  {
    src: "/images/events.jpg",
    alt: "Tourism and Hospitality Expo in Varanasi",
    caption: "Tourism & Hospitality Expo",
    subcaption: "Varanasi, Dec 2025",
  },
  {
    src: "/images/varanasi-skyline.jpg",
    alt: "Varanasi cityscape along the Ganges",
    caption: "The City I Serve",
    subcaption: "Varanasi, Uttar Pradesh",
  },
  {
    src: "/images/fieldwork.jpg",
    alt: "Smart City field coordination",
    caption: "Field Coordination",
    subcaption: "Smart City Varanasi",
  },
]

const skills = [
  { icon: Globe, label: "Geographic Analysis", desc: "Understanding spatial patterns for urban planning" },
  { icon: Compass, label: "Spatial Awareness", desc: "Navigating complex field environments" },
  { icon: Map, label: "Map Reading", desc: "Translating geography into actionable strategies" },
]

export function HighlightsSection() {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimate()
  const { ref: galleryRef, isVisible: galleryVisible } = useScrollAnimate()
  const { ref: skillsRef, isVisible: skillsVisible } = useScrollAnimate()

  return (
    <>
      <section id="highlights" className="relative py-24 md:py-32">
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
              Impact & Skills
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              Moments that
              <br />
              <span className="text-muted-foreground">define the work.</span>
            </h2>
          </div>

          {/* Visual gallery - Bento layout */}
          <div
            ref={galleryRef}
            className={cn(
              "grid gap-4 md:grid-cols-2 md:grid-rows-2 stagger-children",
              galleryVisible && "is-visible"
            )}
          >
            {/* Large featured image */}
            <button
              onClick={() => setLightbox(0)}
              className="group relative overflow-hidden rounded-2xl border border-border md:row-span-2 aspect-[3/4] md:aspect-auto focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
            >
              <Image
                src={gallery[0].src}
                alt={gallery[0].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-lg font-bold text-foreground md:text-xl">{gallery[0].caption}</p>
                <p className="mt-1 text-sm text-muted-foreground">{gallery[0].subcaption}</p>
              </div>
              <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-card/60 backdrop-blur-sm text-foreground opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 scale-75">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </button>

            {/* Two smaller images */}
            {gallery.slice(1).map((item, i) => (
              <button
                key={i + 1}
                onClick={() => setLightbox(i + 1)}
                className="group relative overflow-hidden rounded-2xl border border-border aspect-[16/10] focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-sm font-bold text-foreground">{item.caption}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.subcaption}</p>
                </div>
                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/60 backdrop-blur-sm text-foreground opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 scale-75">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </button>
            ))}
          </div>

          {/* Skills - visual cards with interaction */}
          <div
            ref={skillsRef}
            className={cn(
              "mt-20 stagger-children",
              skillsVisible && "is-visible"
            )}
          >
            <h3 className="mb-8 text-xs font-bold uppercase tracking-[0.3em] text-primary">
              Core Skills
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {skills.map((skill) => (
                <div
                  key={skill.label}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:border-primary/30 hover-tilt glow-border"
                >
                  <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative z-10">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground group-hover:rounded-xl group-hover:scale-110">
                      <skill.icon className="h-7 w-7" />
                    </div>
                    <h4 className="mt-5 text-lg font-bold tracking-tight text-foreground">
                      {skill.label}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {skill.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox modal */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-2xl"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={gallery[lightbox].caption}
        >
          <button
            className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-300 hover:border-primary hover:text-primary hover:scale-110"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="relative mx-6 max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl border border-border animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={gallery[lightbox].src}
              alt={gallery[lightbox].alt}
              width={1400}
              height={900}
              className="h-auto max-h-[83vh] w-full object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-8">
              <p className="text-lg font-bold text-foreground">{gallery[lightbox].caption}</p>
              <p className="mt-1 text-sm text-muted-foreground">{gallery[lightbox].subcaption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
