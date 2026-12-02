/** Form component types and interfaces */
import type * as React from "react";
import type { ReactNode } from "react";

/** Available sizes for form fields */
export type FormFieldSize = "small" | "medium" | "large";

/** Visual states that form fields can be in */
export type FormFieldState =
  | "default"
  | "focus"
  | "hover"
  | "filled"
  | "disabled"
  | "invalid";

/** HTML input types supported by the Input component */
export type InputType =
  | "text"
  | "email"
  | "password"
  | "tel"
  | "url"
  | "number"
  | "search";

/** Base properties shared by all form field components */
export interface BaseFieldProps {
  id?: string;
  name?: string;
  size?: FormFieldSize;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  "data-testid"?: string;
}

/** Props for the Input component */
export interface InputProps extends BaseFieldProps {
  type?: InputType;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
  pattern?: string;
  autoComplete?: string;
  autoFocus?: boolean;
  readOnly?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  error?: string | boolean;
  success?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}

/** Props for the Textarea component */
export interface TextareaProps extends BaseFieldProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
  rows?: number;
  cols?: number;
  resize?: "none" | "both" | "horizontal" | "vertical";
  error?: string | boolean;
  success?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onFocus?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLTextAreaElement>) => void;
}

// Select/Dropdown option
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: ReactNode;
}

/** Props for the Select component */
export interface SelectProps extends BaseFieldProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  error?: string | boolean;
  success?: boolean;
  searchable?: boolean;
  clearable?: boolean;
  multiple?: boolean;
  onChange?: (value: string | string[]) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

/** Country information for phone input component */
export interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
}

/** Props for the PhoneInput component */
export interface PhoneInputProps extends BaseFieldProps {
  value?: string;
  defaultValue?: string;
  defaultCountry?: string;
  placeholder?: string;
  error?: string | boolean;
  success?: boolean;
  onChange?: (value: string, country: Country) => void;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
}

/** Props for the Checkbox component */
export interface CheckboxProps extends BaseFieldProps {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  value?: string;
  error?: boolean;
  onChange?: (
    checked: boolean,
    event: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  children?: ReactNode;
}

/** Props for the Radio component */
export interface RadioProps extends BaseFieldProps {
  checked?: boolean;
  defaultChecked?: boolean;
  value: string;
  error?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  children?: ReactNode;
}

/** Props for the RadioGroup component */
export interface RadioGroupProps extends BaseFieldProps {
  value?: string;
  defaultValue?: string;
  error?: string | boolean;
  orientation?: "horizontal" | "vertical";
  onChange?: (value: string) => void;
  children: ReactNode;
}

/** Form field validation rule configuration */
export interface ValidationRule {
  required?: boolean | string;
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
  pattern?: { value: RegExp; message: string };
  validate?: (value: unknown) => string | boolean;
  min?: { value: number; message: string };
  max?: { value: number; message: string };
}

/** Configuration for registering a form field */
export interface FieldConfig {
  name: string;
  rules?: ValidationRule;
  defaultValue?: unknown;
}

/** React Hook Form context value provided by form state */
export interface FormContextValue {
  register: (config: FieldConfig) => {
    name: string;
    onChange: (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => void;
    onBlur: (
      event: React.FocusEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => void;
    ref: (
      element:
        | HTMLInputElement
        | HTMLTextAreaElement
        | HTMLSelectElement
        | null,
    ) => void;
  };
  unregister: (name: string) => void;
  setValue: (name: string, value: unknown) => void;
  getValue: (name: string) => unknown;
  getValues: () => Record<string, unknown>;
  trigger: (name?: string | string[]) => Promise<boolean>;
  clearErrors: (name?: string | string[]) => void;
  setError: (name: string, error: { message: string }) => void;
  formState: {
    errors: Record<string, { message: string }>;
    isSubmitting: boolean;
    isValidating: boolean;
    isValid: boolean;
    isDirty: boolean;
    dirtyFields: Record<string, boolean>;
    touchedFields: Record<string, boolean>;
  };
  handleSubmit: (
    onSubmit: (data: Record<string, unknown>) => void,
  ) => (event?: React.SyntheticEvent<HTMLFormElement>) => Promise<void>;
  reset: (data?: Record<string, unknown>) => void;
  watch: (name?: string | string[]) => unknown;
}

/** Props for the FormProvider component */
export interface FormProviderProps {
  children: ReactNode;
  defaultValues?: Record<string, unknown>;
  mode?: "onChange" | "onBlur" | "onSubmit";
  reValidateMode?: "onChange" | "onBlur" | "onSubmit";
}

/** Props for the FormField wrapper component */
export interface FormFieldProps {
  name: string;
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  size?: FormFieldSize;
  className?: string;
}

/** Props for the FormItem layout component */
export interface FormItemProps {
  className?: string;
  children: ReactNode;
}

/** Props for the FormLabel component */
export interface FormLabelProps {
  htmlFor?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

/** Props for the FormMessage component (errors, descriptions, success messages) */
export interface FormMessageProps {
  className?: string;
  children: ReactNode;
  type?: "error" | "description" | "success";
}
