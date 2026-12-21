"use client"

import * as React from "react"
import { Label as LabelPrimitive, Slot } from "radix-ui"
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"
import { CircleExclamationPoint, CircleCheck } from "lucide-react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

export const Form = FormProvider

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = { name: TName }

const FormFieldContext = React.createContext<FormFieldContextValue>({} as FormFieldContextValue)

export function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(props: ControllerProps<TFieldValues, TName>) {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

type FormItemContextValue = { id: string }
const FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue)

export function useFormField() {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  const { getFieldState } = useFormContext()
  const formState = useFormState({ name: fieldContext.name })
  const fieldState = getFieldState(fieldContext.name, formState)

  if (!fieldContext) throw new Error("useFormField should be used within <FormField>")

  const { id } = itemContext
  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  }
}

export function FormItem({ className, ...props }: React.ComponentProps<"div">) {
  const id = React.useId()
  return (
    <FormItemContext.Provider value={{ id }}>
      <div data-slot="form-item" className={cn("grid gap-2", className)} {...props} />
    </FormItemContext.Provider>
  )
}

export function FormLabel({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  const { error, formItemId } = useFormField()
  return (
    <Label
      data-slot="form-label"
      data-error={!!error}
      className={cn("data-[error=true]:text-destructive", className)}
      htmlFor={formItemId}
      {...props}
    />
  )
}

export function FormControl(props: React.ComponentProps<typeof Slot.Root>) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField()
  return (
    <Slot.Root
      data-slot="form-control"
      id={formItemId}
      aria-describedby={!error ? formDescriptionId : `${formDescriptionId} ${formMessageId}`}
      aria-invalid={!!error}
      {...props}
    />
  )
}

export function FormDescription({ className, ...props }: React.ComponentProps<"p">) {
  const { formDescriptionId } = useFormField()
  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn("text-[13px] leading-snug text-muted-foreground", className)}
      {...props}
    />
  )
}

/**
 * Error message slides in from 4px above with opacity only (no height
 * animation). A success variant confirms valid, touched fields.
 */
export function FormMessage({
  className,
  success,
  ...props
}: React.ComponentProps<"p"> & { success?: React.ReactNode }) {
  const { error, formMessageId, isTouched, invalid } = useFormField()
  const errorBody = error ? String(error?.message ?? "") : null
  const body = errorBody ?? (isTouched && !invalid && success ? success : props.children)
  if (!body) return null
  const isError = Boolean(errorBody)
  const isSuccess = !isError && isTouched && !invalid && Boolean(success)

  return (
    <p
      data-slot="form-message"
      id={formMessageId}
      role={isError ? "alert" : undefined}
      className={cn(
        "flex items-center gap-1.5 text-[13px] font-medium leading-snug",
        "animate-in fade-in-0 slide-in-from-top-1 duration-base ease-out-quint",
        isError && "text-destructive",
        isSuccess && "text-success",
        className
      )}
      {...props}
    >
      {isError && <CircleExclamationPoint className="size-3.5 shrink-0" aria-hidden="true" />}
      {isSuccess && <CircleCheck className="size-3.5 shrink-0" aria-hidden="true" />}
      {body}
    </p>
  )
}
