"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { SectionId } from "@/components/showcase/sidebar"
import { navItems } from "@/components/showcase/sidebar"
import { ArrowRight, Heart, Palette, Accessibility } from "lucide-react"

const highlights = [
  {
    icon: Palette,
    title: "Warm by default",
    body: "A soft, rounded palette with gentle peach tones that feels approachable everywhere.",
  },
  {
    icon: Accessibility,
    title: "Accessible",
    body: "Built on Base UI primitives with focus states, ARIA, and keyboard support baked in.",
  },
  {
    icon: Heart,
    title: "Copy & paste",
    body: "Every component lives in your codebase. Tweak the tokens, own the source.",
  },
]

export function IntroSection({
  onNavigate,
}: {
  onNavigate: (id: SectionId) => void
}) {
  const showcaseItems = navItems.filter((i) => i.id !== "intro")

  return (
    <section id="intro" className="scroll-mt-24">
      <div className="flex flex-col gap-6">
        <Badge variant="secondary" className="w-fit gap-1.5">
          <Heart className="size-3.5" />
          Soft &amp; friendly design system
        </Badge>
        <h1 className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          A component library that feels like a warm hello.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Marshmallow UI is a living style guide of rounded, cozy components.
          Browse buttons, inputs, cards, navigation, overlays, and more — each
          one ready to drop into your next project.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" onClick={() => onNavigate("buttons-inputs")}>
            Explore components
            <ArrowRight data-icon="inline-end" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => onNavigate("cards-layout")}>
            View layout blocks
          </Button>
        </div>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {highlights.map((h) => {
          const Icon = h.icon
          return (
            <Card key={h.title}>
              <CardContent className="flex flex-col gap-3 pt-6">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-heading text-lg font-semibold">{h.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                  {h.body}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {showcaseItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  )
}
