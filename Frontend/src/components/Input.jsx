import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

function InputField(
{  label,
  type="text",
  placeholder,
  error,
  id,
  ref,
  ...props}
  
) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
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
export default InputField