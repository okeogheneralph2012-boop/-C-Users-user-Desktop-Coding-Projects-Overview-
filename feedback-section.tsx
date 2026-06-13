"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Section, Subsection } from "@/components/showcase/section"
import { DemoBlock } from "@/components/showcase/demo-block"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Info, CheckCircle2, Sparkles, Minus, Plus } from "lucide-react"

export function FeedbackSection() {
  const [progress, setProgress] = useState(60)

  return (
    <Section
      id="feedback"
      eyebrow="Communication"
      title="Feedback"
      description="Gentle ways to let people know what's happening — without ever feeling jarring."
    >
      <div className="flex flex-col gap-10">
        <Subsection title="Badges">
          <DemoBlock>
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="secondary">
              <Sparkles className="size-3" />
              Featured
            </Badge>
          </DemoBlock>
        </Subsection>

        <Subsection title="Alerts">
          <div className="flex flex-col gap-4">
            <Alert>
              <Info />
              <AlertTitle>Heads up!</AlertTitle>
              <AlertDescription>
                This is a friendly informational message to keep you in the loop.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <CheckCircle2 />
              <AlertTitle>Something needs attention</AlertTitle>
              <AlertDescription>
                Don&apos;t worry — we&apos;ll help you sort it out in no time.
              </AlertDescription>
            </Alert>
          </div>
        </Subsection>

        <Subsection title="Progress">
          <DemoBlock className="flex-col items-stretch gap-4">
            <Progress value={progress} />
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setProgress((p) => Math.max(0, p - 10))}
                aria-label="Decrease"
              >
                <Minus />
              </Button>
              <span className="min-w-12 text-center text-sm font-medium tabular-nums">
                {progress}%
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setProgress((p) => Math.min(100, p + 10))}
                aria-label="Increase"
              >
                <Plus />
              </Button>
            </div>
          </DemoBlock>
        </Subsection>

        <Subsection title="Toasts & tooltips">
          <DemoBlock>
            <Button
              onClick={() =>
                toast.success("Saved!", {
                  description: "Your changes are cozy and safe.",
                })
              }
            >
              Show toast
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast("Reminder", {
                  description: "Don't forget to take a warm break.",
                })
              }
            >
              Show reminder
            </Button>
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline">Hover me</Button>} />
              <TooltipContent>A warm little hint</TooltipContent>
            </Tooltip>
          </DemoBlock>
        </Subsection>
      </div>
    </Section>
  )
}
