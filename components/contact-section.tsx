"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Send,
  ArrowUpRight,
  Heart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { useScrollAnimate } from "@/hooks/use-scroll-animate"
import { cn } from "@/lib/utils"

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "rahulsinghyadav5757@gmail.com",
    href: "mailto:rahulsinghyadav5757@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "9120025080",
    href: "tel:9120025080",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Varanasi, UP, India",
    href: undefined,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/rahul-singh-yadav-871518276/",
  },
]



export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimate()
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimate()

  function validate() {
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = "Name is required"
    if (!form.email.trim()) errs.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Invalid email address"
    if (!form.message.trim()) errs.message = "Message is required"
    return errs
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      toast("Message feature coming soon", {
        description: "Thank you for reaching out. This form will be connected shortly.",
      })
      setForm({ name: "", email: "", message: "" })
    }
  }

  return (
    
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background visual */}
      <div className="absolute inset-0 opacity-[0.03]">
        <Image
          src="/images/varanasi-skyline.jpg"
          alt=""
          fill
          className="object-cover"
        />
      </div>


      <div className="relative mx-auto max-w-[1200px] px-6">
        <div
          ref={headerRef}
          className={cn(
            "mb-16 text-center transition-all duration-700",
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Get in Touch
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {"Let's build something"}
            <br />
            <span className="text-primary">meaningful together.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
            Open to opportunities, collaborations, and conversations about urban mobility, community building, and field operations.
          </p>
        </div>

        <div
          ref={contentRef}
          className={cn(
            "grid gap-8 lg:grid-cols-5 transition-all duration-700 delay-200",
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          {/* Contact cards - left */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {contacts.map((c) => {
              const Wrapper = c.href ? "a" : "div"
              const linkProps = c.href
                ? {
                    href: c.href,
                    ...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {}),
                  }
                : {}

              return (
                <Wrapper
                  key={c.label}
                  {...linkProps}
                  className={cn(
                    "group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-500 hover-tilt glow-border",
                    c.href && "cursor-pointer hover:border-primary/30"
                  )}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {c.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground truncate">
                      {c.value}
                    </p>
                  </div>
                  {c.href && (
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </Wrapper>
              )
            })}
          </div>

          {/* Contact form - right */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card p-6 md:p-8"
              noValidate
            >
              <h3 className="text-lg font-bold tracking-tight text-foreground">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {"I'll get back to you as soon as possible."}
              </p>

              <div className="mt-6 flex flex-col gap-5">
                <div>
                  <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="mt-2 h-12 rounded-xl border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground/40 focus-visible:ring-primary focus-visible:border-primary/50"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className="mt-2 h-12 rounded-xl border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground/40 focus-visible:ring-primary focus-visible:border-primary/50"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about the opportunity..."
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    className="mt-2 resize-none rounded-xl border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground/40 focus-visible:ring-primary focus-visible:border-primary/50"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="mt-2 gap-2 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02]"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 border-t border-border pt-8 flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Built for field execution and city impact</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground/60">
            Made with
            <Heart className="h-3 w-3 text-primary" />
            in Varanasi
          </div>
        </div>
      </div>
    </section>
  )
}
