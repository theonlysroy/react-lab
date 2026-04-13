import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export const FieldArrayForm = () => {
  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader className="border-b">
        <CardTitle>Skills List</CardTitle>
        <CardDescription>Manage your skills.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldSet className="gap-4">
          <FieldLegend variant="label">Skills</FieldLegend>
          <FieldDescription>
            Add up to 3 skills and their years of experience.
          </FieldDescription>
          <SkillField />
        </FieldSet>
      </CardContent>
      <CardFooter className="border-t">
        <Field orientation="horizontal">
          <Button type="button" variant="outline">
            Reset
          </Button>
          <Button type="submit" form="form-rhf-array">
            Save
          </Button>
        </Field>
      </CardFooter>
    </Card>
  )
}

const SkillField = () => {
  return (
    <FieldGroup className="grid max-w-sm grid-cols-2">
      <Field>
        <FieldLabel>Tech</FieldLabel>
        <Input type="text" placeholder="nodejs, express..." />
      </Field>
      <Field>
        <FieldLabel>YoE</FieldLabel>
        <Input type="number" min={1} step={1} placeholder="6" />
      </Field>
    </FieldGroup>
  )
}
