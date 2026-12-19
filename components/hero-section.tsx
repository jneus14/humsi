import { ArrowDown } from "lucide-react"
import type { HeroContent } from "@/lib/content"

interface HeroSectionProps {
  content: HeroContent
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="The US-Mexico border wall at Playas de Tijuana covered in murals and messages of hope, extending into the Pacific Ocean"
          className="h-full w-full object-cover grayscale contrast-[1.08] brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-40">
        {/* The name in the serif, one plain color, as on hiproject.org's
            masthead (Dec 11 2026); the gradient is gone. */}
        <h1 className="max-w-3xl text-[2.6rem] font-medium leading-[1.05] tracking-[-0.015em] text-neutral-50 md:text-6xl lg:text-7xl text-balance">
          {content.title}
        </h1>
        <p className="masthead-font mt-5 max-w-2xl text-lg leading-snug text-neutral-300 md:text-[1.35rem]">
          {content.subtitle}
        </p>
        {content.highlight && (
          <p className="mt-4 max-w-xl border-t border-white/15 pt-4 text-sm leading-relaxed text-neutral-400 md:text-[15px]">
            {content.highlight}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a
            href="https://hiproject.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-neutral-100 px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-neutral-300"
          >
            Explore the Human Impact Project
            <span aria-hidden="true">&rarr;</span>
          </a>
          <a
            href={content.ctaLink}
            className="inline-flex items-center gap-2 rounded-sm border border-white/40 px-4 py-2 text-sm font-semibold text-neutral-100 transition-colors hover:border-white hover:bg-white/10"
          >
            {content.ctaText}
          </a>
        </div>
        <a
          href="#mission"
          className="mt-16 inline-flex items-center gap-2 text-foreground/50 transition-colors hover:text-foreground/80"
          aria-label="Scroll to mission section"
        >
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
