"use client"

import Image from "next/image"
import { useScrollAnimate } from "@/hooks/use-scroll-animate"
import { cn } from "@/lib/utils"

interface ImageSectionProps {
    src: string
    alt?: string
    priority?: boolean
}

export function ImageSection({ src, alt = "Section Image", priority = false }: ImageSectionProps) {
    const { ref, isVisible } = useScrollAnimate()

    return (
        <section className="relative overflow-hidden py-12 md:py-20">
            <div
                ref={ref}
                className={cn(
                    "mx-auto max-w-[1200px] px-6 transition-all duration-1000 ease-out-expo",
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                )}
            >
                <div className="group relative overflow-hidden rounded-3xl border border-border/50 bg-muted shadow-2xl">
                    <Image
                        src={src}
                        alt={alt}
                        width={1200}
                        height={675}
                        priority={priority}
                        className="h-auto w-full transition-transform duration-1000 group-hover:scale-[1.02]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
            </div>
        </section>
    )
}
