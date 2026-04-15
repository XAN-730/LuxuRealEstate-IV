"use client"

import * as React from "react"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface PriceRangeFilterProps {
  minPrice: number
  maxPrice: number
  onChange: (values: [number, number]) => void
}

export function PriceRangeFilter({ minPrice, maxPrice, onChange }: PriceRangeFilterProps) {
  const [localValues, setLocalValues] = React.useState<[number, number]>([minPrice, maxPrice])

  React.useEffect(() => {
    setLocalValues([minPrice, maxPrice])
  }, [minPrice, maxPrice])

  const handleSliderChange = (values: number[]) => {
    const newValues: [number, number] = [values[0], values[1]]
    setLocalValues(newValues)
    onChange(newValues)
  }

  const handleMinInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value.replace(/[^0-9]/g, "")) || 0
    const newValues: [number, number] = [val, localValues[1]]
    setLocalValues(newValues)
    onChange(newValues)
  }

  const handleMaxInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value.replace(/[^0-9]/g, "")) || 10000000
    const newValues: [number, number] = [localValues[0], val]
    setLocalValues(newValues)
    onChange(newValues)
  }

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <Label className="text-base font-medium">Price Range</Label>
        <div className="pt-6 pb-2 px-2">
          <Slider
            defaultValue={[0, 10000000]}
            max={10000000}
            step={50000}
            value={[localValues[0], localValues[1]]}
            onValueChange={handleSliderChange}
            className="w-full"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="min-price" className="text-xs text-muted-foreground uppercase font-bold">Min Price</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
            <Input
              id="min-price"
              type="text"
              value={localValues[0].toLocaleString()}
              onChange={handleMinInputChange}
              className="pl-7"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="max-price" className="text-xs text-muted-foreground uppercase font-bold">Max Price</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
            <Input
              id="max-price"
              type="text"
              value={localValues[1].toLocaleString()}
              onChange={handleMaxInputChange}
              className="pl-7"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
