import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { cn } from "cn"

export const guidedInputClass =
  "h-auto rounded-lg border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 shadow-none ring-0 placeholder:text-neutral-400 focus-visible:border-emerald-600 focus-visible:ring-3 focus-visible:ring-emerald-500/20 aria-invalid:border-red-600 aria-invalid:ring-0 focus-visible:aria-invalid:border-red-600 focus-visible:aria-invalid:ring-0"

export const guidedMonoInputClass = cn(guidedInputClass, "font-mono text-xs")

export const StepIntro = ({
  title,
  description,
}: {
  title: string
  description: string
}) => {
  return (
    <div className="mb-8">
      <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
        {title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-neutral-500">
        {description}
      </p>
    </div>
  )
}

export const GuidedField = ({
  label,
  htmlFor,
  required,
  error,
  children,
  className,
  action,
}: {
  label: string
  htmlFor?: string
  required?: boolean
  error?: string
  children: ReactNode
  className?: string
  action?: ReactNode
}) => {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <Label
          htmlFor={htmlFor}
          className="text-xs font-medium text-neutral-700"
        >
          {label}
          {required ? " *" : ""}
        </Label>
        {action}
      </div>
      {children}
      {error ? <p className="mt-1.5 text-xs text-red-600">{error}</p> : null}
    </div>
  )
}

export const AddEntryButton = ({
  children,
  onClick,
  className,
}: {
  children: ReactNode
  onClick: () => void
  className?: string
}) => {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      className={cn(
        "h-auto w-full rounded-xl border-2 border-dashed border-neutral-200 bg-transparent py-3.5 text-xs font-medium text-neutral-600 shadow-none hover:border-neutral-300 hover:bg-neutral-50/50 hover:text-neutral-900",
        className
      )}
    >
      {children}
    </Button>
  )
}
