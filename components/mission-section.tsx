import type { MissionContent } from "@/lib/content"

interface MissionSectionProps {
  content: MissionContent
}

export function MissionSection({ content }: MissionSectionProps) {
  return (
    <section id="mission" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          {content.title}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground md:text-xl">
          {content.description}
        </p>
      </div>
    </section>
  )
}
