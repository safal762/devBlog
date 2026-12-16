import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { forwardRef } from "react"

function InputField(
{  label,
  type="text",
  placeholder,
  error,
  ref,
  ...props}
  
) {
  return (
    <Field>
      <FieldLabel htmlFor="input-field-username">{label}</FieldLabel>
      <Input
        id="input-field-username"
        type={type}
        placeholder={placeholder}
        ref={ref}
        {...props}
      />
      <FieldDescription>
        {error}
      </FieldDescription>
    </Field>
  )
}
export default forwardRef(InputField)