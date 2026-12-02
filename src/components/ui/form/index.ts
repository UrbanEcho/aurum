// Re-export React Hook Form types and functions for convenience
export {
  useForm,
  useFormContext,
  useController,
  useWatch,
  type UseFormProps,
  type UseFormReturn,
  type FieldValues,
  type FieldPath,
  type Control,
  type RegisterOptions,
  type FieldError,
  type FieldErrors,
} from "react-hook-form";

// Form components
export {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
} from "./form";
export { useFormField } from "./form-context";

// Input components
export { Input } from "./input";
export { Textarea } from "./textarea";
export { PhoneInput } from "./phone-input";
export { Select } from "./select";

// Selection components
export { Switch } from "./switch";
export { Radio, RadioGroup } from "./radio";

// Types
export type {
  FormFieldSize,
  FormFieldState,
  InputType,
  BaseFieldProps,
  InputProps,
  TextareaProps,
  SelectOption,
  SelectProps,
  Country,
  PhoneInputProps,
  CheckboxProps,
  RadioProps,
  RadioGroupProps,
  ValidationRule,
  FieldConfig,
  FormContextValue,
  FormProviderProps,
  FormFieldProps,
  FormItemProps,
  FormLabelProps,
  FormMessageProps,
} from "./types";
