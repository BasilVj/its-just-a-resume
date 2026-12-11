"use client"

import { Code, List } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export type EditorMode = "tex" | "form"

type EditorModeSwitchProps = {
  mode: EditorMode
  onModeChange: (mode: EditorMode) => void
}

const itemClassName =
  "h-6 gap-1.5 rounded-sm border border-transparent px-2.5 text-xs font-medium text-neutral-500 hover:bg-transparent hover:text-[#0c0d0e] aria-pressed:border-transparent aria-pressed:bg-white aria-pressed:text-[#0c0d0e] aria-pressed:shadow-subtle data-pressed:border-transparent data-pressed:bg-white data-pressed:text-[#0c0d0e] data-pressed:shadow-subtle [&_svg]:text-[#0c0d0e] aria-pressed:[&_svg]:text-brand data-pressed:[&_svg]:text-brand"

export const EditorModeSwitch = ({ mode, onModeChange }: EditorModeSwitchProps) => {
  return (
    <ToggleGroup
      value={[mode]}
      spacing={1}
      aria-label="Editor mode"
      className="h-8 w-auto shrink-0 items-center rounded-md border border-neutral-200/80 bg-neutral-100 p-0.5 shadow-subtle"
      onValueChange={(next) => {
        const picked = next.find((value) => value !== mode)
        if (picked === "tex" || picked === "form") onModeChange(picked)
      }}
    >
      <ToggleGroupItem
        value="tex"
        onClick={() => onModeChange("tex")}
        className={itemClassName}
      >
        <Code className="size-3.5" />
        Raw .tex
      </ToggleGroupItem>
      <ToggleGroupItem
        value="form"
        onClick={() => onModeChange("form")}
        className={itemClassName}
      >
        <List className="size-3.5" />
        Guided Form
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
