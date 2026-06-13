"use client"

import { Section, Subsection } from "@/components/showcase/section"
import { DemoBlock } from "@/components/showcase/demo-block"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function OverlaysSection() {
  return (
    <Section
      id="overlays"
      eyebrow="Layered UI"
      title="Overlays"
      description="Dialogs, side panels, and popovers that float in softly when you need a little more space."
    >
      <div className="flex flex-col gap-10">
        <Subsection title="Dialog">
          <DemoBlock>
            <Dialog>
              <DialogTrigger render={<Button>Open dialog</Button>} />
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit your profile</DialogTitle>
                  <DialogDescription>
                    Make changes to your profile here. Click save when
                    you&apos;re done.
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="dlg-name">Name</FieldLabel>
                    <Input id="dlg-name" defaultValue="Marsha Mallow" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="dlg-handle">Username</FieldLabel>
                    <Input id="dlg-handle" defaultValue="@marsha" />
                  </Field>
                </FieldGroup>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline">Cancel</Button>} />
                  <DialogClose render={<Button>Save changes</Button>} />
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </DemoBlock>
        </Subsection>

        <Subsection title="Sheet">
          <DemoBlock>
            <Sheet>
              <SheetTrigger render={<Button variant="outline">Open panel</Button>} />
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Notifications</SheetTitle>
                  <SheetDescription>
                    Your latest updates, served warm.
                  </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-3 px-4">
                  {["Marsha liked your component", "New release: v2.0", "Welcome to the library!"].map(
                    (n) => (
                      <div
                        key={n}
                        className="rounded-2xl border border-border bg-secondary p-3 text-sm"
                      >
                        {n}
                      </div>
                    ),
                  )}
                </div>
                <SheetFooter>
                  <SheetClose render={<Button className="w-full">Mark all as read</Button>} />
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </DemoBlock>
        </Subsection>

        <Subsection title="Popover">
          <DemoBlock>
            <Popover>
              <PopoverTrigger render={<Button variant="secondary">Quick settings</Button>} />
              <PopoverContent className="w-72">
                <PopoverHeader>
                  <PopoverTitle>Dimensions</PopoverTitle>
                  <PopoverDescription>
                    Set the dimensions for the layer.
                  </PopoverDescription>
                </PopoverHeader>
                <FieldGroup className="mt-3">
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="pop-w" className="w-24">
                      Width
                    </FieldLabel>
                    <Input id="pop-w" defaultValue="100%" />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="pop-h" className="w-24">
                      Height
                    </FieldLabel>
                    <Input id="pop-h" defaultValue="24rem" />
                  </Field>
                </FieldGroup>
              </PopoverContent>
            </Popover>
          </DemoBlock>
        </Subsection>
      </div>
    </Section>
  )
}
