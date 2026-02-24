"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowDown, Sparkles } from "lucide-react"
import { useCountUp } from "@/hooks/use-count-up"

const roles = [
  "Operations Manager",
  "Community Builder",
  "Urban Mobility Lead",
  "Field Strategist",
]

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  const cities = useCountUp(1, 1800, mounted)
  const projects = useCountUp(6, 2200, mounted)
  const years = useCountUp(3, 1600, mounted)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20 pb-20 md:pb-32"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-primary/5 blur-[120px] animate-float" />
      <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-primary/5 blur-[100px] animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Text Content - Left */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Status pill */}
            <div
              className={`flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-2 backdrop-blur-sm transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-xs font-semibold tracking-wider text-primary uppercase">
                Available for Opportunities
              </span>
            </div>

            {/* Name */}
            <h1
              className={`mt-8 text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-8xl transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
            >
              Rahul Singh
              <br />
              <span className="text-primary">Yadav</span>
            </h1>

            {/* Animated role switcher */}
            <div
              className={`mt-6 h-10 flex items-center transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              <Sparkles className="mr-2 h-4 w-4 text-primary" />
              <span
                key={roleIndex}
                className="text-lg font-medium text-muted-foreground animate-fade-up md:text-xl"
              >
                {roles[roleIndex]}
              </span>
            </div>

            {/* Tagline */}
            <p
              className={`mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              Driving urban mobility and community impact for Smart City Varanasi through field-first operations at BehtarWay.
            </p>

            {/* Stats row */}
            <div
              className={`mt-12 flex items-center gap-8 transition-all duration-700 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
            >
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-3xl font-bold text-foreground md:text-4xl">{cities}</span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">City</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-3xl font-bold text-foreground md:text-4xl">{projects}+</span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Roles</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-3xl font-bold text-foreground md:text-4xl">{years}+</span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Exp</span>
              </div>
            </div>

            {/* CTA */}
            <div
              className={`mt-12 mt-4 flex flex-wrap items-center justify-center gap-4 lg:justify-start transition-all duration-700 delay-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              <a
                href="#about"
                className="group flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 hover:scale-105"
              >
                Explore Story
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="rounded-full border border-border bg-secondary/30 px-8 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-secondary/60"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Hero Image - Right */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${mounted ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-12 scale-95"
              }`}
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-border/50 bg-card p-2 shadow-2xl">
              <div className="overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/img1.jpg"
                  alt="Rahul Singh Yadav"
                  width={600}
                  height={800}
                  priority
                  className="h-auto w-full object-contain transition-transform duration-1000 hover:scale-[1.03]"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -left-4 -z-10 h-32 w-32 rounded-full bg-primary/20 blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-border/50 p-1.5">
          <div className="h-2 w-1 animate-bounce rounded-full bg-primary" />
        </div>
      </div>
    </section>
  )
}
