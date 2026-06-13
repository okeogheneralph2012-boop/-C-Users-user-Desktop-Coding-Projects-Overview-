"use client"

import { Section, Subsection } from "@/components/showcase/section"
import { DemoBlock } from "@/components/showcase/demo-block"
import { Button } from "@/components/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination"
import { ChevronDown, User, Settings, LogOut } from "lucide-react"

export function NavigationSection() {
  return (
    <Section
      id="navigation"
      eyebrow="Wayfinding"
      title="Navigation"
      description="Help people move through your app with tabs, menus, breadcrumbs, and pagination that stay out of the way."
    >
      <div className="flex flex-col gap-10">
        <Subsection title="Tabs">
          <DemoBlock className="flex-col items-stretch">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="pt-4 text-sm text-muted-foreground">
                A warm welcome and a summary of everything that matters most.
              </TabsContent>
              <TabsContent value="activity" className="pt-4 text-sm text-muted-foreground">
                Your recent activity, served fresh and cozy.
              </TabsContent>
              <TabsContent value="settings" className="pt-4 text-sm text-muted-foreground">
                Tweak your preferences until everything feels just right.
              </TabsContent>
            </Tabs>
          </DemoBlock>
        </Subsection>

        <Subsection title="Breadcrumb">
          <DemoBlock>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Components</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Navigation</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </DemoBlock>
        </Subsection>

        <Subsection title="Dropdown menu">
          <DemoBlock>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="outline">
                    My account
                    <ChevronDown data-icon="inline-end" />
                  </Button>
                }
              />
              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuLabel>Signed in as Marsha</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <User data-icon="inline-start" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings data-icon="inline-start" />
                    Settings
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  <LogOut data-icon="inline-start" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </DemoBlock>
        </Subsection>

        <Subsection title="Pagination">
          <DemoBlock>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">1</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" isActive>
                    2
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">3</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </DemoBlock>
        </Subsection>
      </div>
    </Section>
  )
}
