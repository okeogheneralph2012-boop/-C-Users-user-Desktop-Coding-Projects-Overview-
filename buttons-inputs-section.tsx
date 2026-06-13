"use client"

import { Section, Subsection } from "@/components/showcase/section"
import { DemoBlock } from "@/components/showcase/demo-block"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldSet,
  FieldLegend,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group"
import { Heart, Mail, Plus, AlignLeft, AlignCenter, AlignRight } from "lucide-react"

export function ButtonsInputsSection() {
  return (
    <Section
      id="buttons-inputs"
      eyebrow="Actions & forms"
      title="Buttons & Inputs"
      description="The building blocks of every interaction — soft, tactile buttons and inputs that invite people in."
    >
      <div className="flex flex-col gap-10">
        <Subsection title="Button variants">
          <DemoBlock>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </DemoBlock>
        </Subsection>

        <Subsection title="Sizes & icons">
          <DemoBlock>
            <Button size="sm">Small</Button>
            <Button>Default</Button>
            <Button size="lg">Large</Button>
            <Button>
              <Heart data-icon="inline-start" />
              With icon
            </Button>
            <Button size="icon" variant="secondary" aria-label="Add">
              <Plus />
            </Button>
            <Button disabled>Disabled</Button>
          </DemoBlock>
        </Subsection>

        <Subsection title="Text inputs">
          <DemoBlock className="flex-col items-stretch">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="demo-name">Full name</FieldLabel>
                <Input id="demo-name" placeholder="Marsha Mallow" />
              </Field>
              <Field>
                <FieldLabel htmlFor="demo-email">Email</FieldLabel>
                <InputGroup>
                  <InputGroupInput id="demo-email" placeholder="hello@example.com" />
                  <InputGroupAddon>
                    <Mail />
                  </InputGroupAddon>
                </InputGroup>
                <FieldDescription>We&apos;ll never share your email.</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="demo-bio">Bio</FieldLabel>
                <Textarea id="demo-bio" placeholder="Tell us a little about yourself..." />
              </Field>
              <Field>
                <FieldLabel htmlFor="demo-fav">Favorite treat</FieldLabel>
                <Select>
                  <SelectTrigger id="demo-fav" className="w-full">
                    <SelectValue placeholder="Pick one" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="marshmallow">Marshmallow</SelectItem>
                      <SelectItem value="cocoa">Hot cocoa</SelectItem>
                      <SelectItem value="cookie">Cookie</SelectItem>
                      <SelectItem value="caramel">Caramel</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </DemoBlock>
        </Subsection>

        <Subsection title="Selection controls">
          <DemoBlock className="flex-col items-stretch gap-6">
            <FieldGroup>
              <Field orientation="horizontal">
                <Checkbox id="demo-terms" defaultChecked />
                <FieldLabel htmlFor="demo-terms">
                  Subscribe to the cozy newsletter
                </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Switch id="demo-notify" defaultChecked />
                <FieldLabel htmlFor="demo-notify">
                  Enable push notifications
                </FieldLabel>
              </Field>
            </FieldGroup>

            <FieldSet>
              <FieldLegend variant="label">Preferred contact</FieldLegend>
              <RadioGroup defaultValue="email">
                <Field orientation="horizontal">
                  <RadioGroupItem value="email" id="r-email" />
                  <FieldLabel htmlFor="r-email">Email</FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <RadioGroupItem value="sms" id="r-sms" />
                  <FieldLabel htmlFor="r-sms">Text message</FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <RadioGroupItem value="none" id="r-none" />
                  <FieldLabel htmlFor="r-none">No thanks</FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">Text alignment</span>
              <ToggleGroup defaultValue={["left"]} variant="outline">
                <ToggleGroupItem value="left" aria-label="Align left">
                  <AlignLeft />
                </ToggleGroupItem>
                <ToggleGroupItem value="center" aria-label="Align center">
                  <AlignCenter />
                </ToggleGroupItem>
                <ToggleGroupItem value="right" aria-label="Align right">
                  <AlignRight />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </DemoBlock>
        </Subsection>
      </div>
    </Section>
  )
}
