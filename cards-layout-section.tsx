"use client"

import { Section, Subsection } from "@/components/showcase/section"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardAction,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Check, Cloud, Sparkles } from "lucide-react"

export function CardsLayoutSection() {
  return (
    <Section
      id="cards-layout"
      eyebrow="Structure"
      title="Cards & Layout"
      description="Containers that group content into soft, friendly panels with plenty of breathing room."
    >
      <div className="flex flex-col gap-10">
        <Subsection title="Content card">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardAction>
                  <Badge variant="secondary">
                    <Sparkles className="size-3" />
                    New
                  </Badge>
                </CardAction>
                <CardTitle>Cozy Plan</CardTitle>
                <CardDescription>
                  Everything you need to get warm and started.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex items-baseline gap-1">
                  <span className="font-heading text-4xl font-bold">$12</span>
                  <span className="text-sm text-muted-foreground">/month</span>
                </div>
                <Separator />
                <ul className="flex flex-col gap-2 text-sm">
                  {["Unlimited components", "Light & dark themes", "Priority hugs"].map(
                    (f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="flex size-5 items-center justify-center rounded-full bg-accent text-accent-foreground">
                          <Check className="size-3" />
                        </span>
                        {f}
                      </li>
                    ),
                  )}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Choose plan</Button>
              </CardFooter>
            </Card>

            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>Today&apos;s weather</CardTitle>
                <CardDescription>Soft and partly cloudy</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-4">
                <div className="flex size-16 items-center justify-center rounded-3xl bg-accent text-accent-foreground">
                  <Cloud className="size-8" />
                </div>
                <div>
                  <p className="font-heading text-3xl font-bold">72°</p>
                  <p className="text-sm text-muted-foreground">
                    Feels like a warm blanket
                  </p>
                </div>
              </CardContent>
              <CardFooter className="gap-3">
                <Button variant="outline" className="flex-1">
                  Hourly
                </Button>
                <Button variant="secondary" className="flex-1">
                  Weekly
                </Button>
              </CardFooter>
            </Card>
          </div>
        </Subsection>

        <Subsection title="Profile panel">
          <Card>
            <CardContent className="flex flex-col items-center gap-4 pt-6 text-center sm:flex-row sm:text-left">
              <Avatar className="size-16">
                <AvatarImage src="/diverse-avatars.png" alt="" />
                <AvatarFallback>MM</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-heading text-lg font-semibold">
                  Marsha Mallow
                </h3>
                <p className="text-sm text-muted-foreground">
                  Product Designer · Sweet Studio
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Message
                </Button>
                <Button size="sm">Follow</Button>
              </div>
            </CardContent>
          </Card>
        </Subsection>

        <Subsection title="Stat panels">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Components", value: "48" },
              { label: "Downloads", value: "12.4k" },
              { label: "Happy devs", value: "99%" },
            ].map((s) => (
              <Card key={s.label}>
                <CardContent className="flex flex-col gap-1 pt-6">
                  <span className="font-heading text-3xl font-bold">
                    {s.value}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {s.label}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </Subsection>
      </div>
    </Section>
  )
}
