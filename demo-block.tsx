import { cn } from "@/lib/utils"

export function DemoBlock({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-6",
        className,
      )}
    >
      {children}
    </div>
  )
}
