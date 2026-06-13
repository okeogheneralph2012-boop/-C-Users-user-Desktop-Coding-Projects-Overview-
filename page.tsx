"use client"

import { useState } from "react"
import { ShowcaseSidebar, type SectionId } from "@/components/showcase/sidebar"
import { ShowcaseHeader } from "@/components/showcase/header"
import { IntroSection } from "@/components/showcase/sections/intro-section"
import { ButtonsInputsSection } from "@/components/showcase/sections/buttons-inputs-section"
import { CardsLayoutSection } from "@/components/showcase/sections/cards-layout-section"
import { NavigationSection } from "@/components/showcase/sections/navigation-section"
import { FeedbackSection } from "@/components/showcase/sections/feedback-section"
import { OverlaysSection } from "@/components/showcase/sections/overlays-section"
import { DataDisplaySection } from "@/components/showcase/sections/data-display-section"

export default function Page() {
  const [activeSection, setActiveSection] = useState<SectionId>("intro")
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ShowcaseSidebar
        activeSection={activeSection}
        onNavigate={(id) => {
          setActiveSection(id)
          setMobileNavOpen(false)
        }}
        mobileOpen={mobileNavOpen}
        onMobileOpenChange={setMobileNavOpen}
      />

      <div className="lg:pl-72">
        <ShowcaseHeader onOpenNav={() => setMobileNavOpen(true)} />

        <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
          <div className="flex flex-col gap-24">
            <IntroSection onNavigate={setActiveSection} />
            <ButtonsInputsSection />
            <CardsLayoutSection />
            <NavigationSection />
            <FeedbackSection />
            <OverlaysSection />
            <DataDisplaySection />
          </div>

          <footer className="mt-24 border-t border-border pt-8 pb-4 text-center text-sm text-muted-foreground">
            <p className="text-pretty">
              Marshmallow UI — a soft &amp; friendly component library. Built
              with shadcn/ui and Base UI.
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}
