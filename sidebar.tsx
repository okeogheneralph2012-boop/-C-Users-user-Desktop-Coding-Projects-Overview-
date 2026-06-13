"use client"

import { cn } from "@/lib/utils"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {
  Sparkles,
  MousePointerClick,
  LayoutGrid,
  Compass,
  BellRing,
  Layers,
  Table2,
} from "lucide-react"

export type SectionId =
  | "intro"
  | "buttons-inputs"
  | "cards-layout"
  | "navigation"
  | "feedback"
  | "overlays"
  | "data-display"

export const navItems: {
  id: SectionId
  label: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: "intro", label: "Overview", icon: Sparkles },
  { id: "buttons-inputs", label: "Buttons & Inputs", icon: MousePointerClick },
  { id: "cards-layout", label: "Cards & Layout", icon: LayoutGrid },
  { id: "navigation", label: "Navigation", icon: Compass },
  { id: "feedback", label: "Feedback", icon: BellRing },
  { id: "overlays", label: "Overlays", icon: Layers },
  { id: "data-display", label: "Data Display", icon: Table2 },
]

function Brand() {
  return (
    <div className="flex items-center gap-3 px-2">
      <div className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
        <Sparkles className="size-5" />
      </div>
      <div className="leading-tight">
        <p className="font-heading text-base font-bold text-foreground">
          Marshmallow
        </p>
        <p className="text-xs text-muted-foreground">UI Component Library</p>
      </div>
    </div>
  )
}

function NavList({
  activeSection,
  onNavigate,
}: {
  activeSection: SectionId
  onNavigate: (id: SectionId) => void
}) {
  return (
    <nav className="flex flex-col gap-1 px-2">
      {navItems.map((item) => {
        const Icon = item.icon
        const active = item.id === activeSection
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground",
            )}
          >
            <Icon className="size-4 shrink-0" />
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}

export function ShowcaseSidebar({
  activeSection,
  onNavigate,
  mobileOpen,
  onMobileOpenChange,
}: {
  activeSection: SectionId
  onNavigate: (id: SectionId) => void
  mobileOpen: boolean
  onMobileOpenChange: (open: boolean) => void
}) {
  return (
    <>
      {/* Desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col gap-6 border-r border-border bg-sidebar py-6 lg:flex">
        <Brand />
        <NavList activeSection={activeSection} onNavigate={onNavigate} />
        <div className="mt-auto px-4">
          <div className="rounded-2xl bg-secondary p-4">
            <p className="text-sm font-semibold text-secondary-foreground">
              Made with care
            </p>
            <p className="mt-1 text-xs text-muted-foreground text-pretty">
              Every component is rounded, warm, and ready to drop into your next
              project.
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile */}
      <Sheet open={mobileOpen} onOpenChange={onMobileOpenChange}>
        <SheetContent side="left" className="w-72 bg-sidebar p-0">
          <SheetHeader className="px-4 pt-6">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <Brand />
          </SheetHeader>
          <div className="mt-6">
            <NavList activeSection={activeSection} onNavigate={onNavigate} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
