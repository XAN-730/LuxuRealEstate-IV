"use client"

import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface CounterFilterProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
}

export function CounterFilter({ label, value, onChange, min = 0 }: CounterFilterProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <Label className="text-base font-medium">{label}</Label>
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 rounded-full"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-8 text-center font-medium">
          {value === 0 ? "Any" : `${value}+`}
        </span>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 rounded-full"
          onClick={() => onChange(value + 1)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
