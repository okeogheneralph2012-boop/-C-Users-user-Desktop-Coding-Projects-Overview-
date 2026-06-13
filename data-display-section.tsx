"use client"

import { Section, Subsection } from "@/components/showcase/section"
import { DemoBlock } from "@/components/showcase/demo-block"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const people = [
  { name: "Marsha Mallow", role: "Designer", status: "Active", initials: "MM" },
  { name: "Cocoa Bean", role: "Engineer", status: "Active", initials: "CB" },
  { name: "Graham Cracker", role: "PM", status: "Away", initials: "GC" },
  { name: "Honey Combs", role: "Marketing", status: "Offline", initials: "HC" },
]

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  Active: "default",
  Away: "secondary",
  Offline: "outline",
}

export function DataDisplaySection() {
  return (
    <Section
      id="data-display"
      eyebrow="Information"
      title="Data Display"
      description="Present data clearly with tables, avatars, and badges that stay tidy and easy to read."
    >
      <div className="flex flex-col gap-10">
        <Subsection title="Avatars">
          <DemoBlock>
            <Avatar>
              <AvatarImage src="/diverse-avatars.png" alt="" />
              <AvatarFallback>MM</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>CB</AvatarFallback>
            </Avatar>
            <Avatar className="size-12">
              <AvatarFallback>GC</AvatarFallback>
            </Avatar>
            <div className="flex -space-x-3">
              {["MM", "CB", "GC", "HC"].map((i) => (
                <Avatar key={i} className="ring-2 ring-card">
                  <AvatarFallback>{i}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </DemoBlock>
        </Subsection>

        <Subsection title="Table">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {people.map((p) => (
                  <TableRow key={p.name}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-8">
                          <AvatarFallback className="text-xs">
                            {p.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{p.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {p.role}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant={statusVariant[p.status]}>{p.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Subsection>
      </div>
    </Section>
  )
}
