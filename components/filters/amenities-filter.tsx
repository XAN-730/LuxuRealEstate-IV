"use client"

import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const AMENITIES = [
  "Swimming Pool",
  "Gym",
  "Parking",
  "Air Conditioning",
  "High-speed Wifi",
  "Patio / Terrace"
]

interface AmenitiesFilterProps {
  selectedAmenities: string[]
  onChange: (amenities: string[]) => void
}

export function AmenitiesFilter({ selectedAmenities, onChange }: AmenitiesFilterProps) {
  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      onChange(selectedAmenities.filter((a) => a !== amenity))
    } else {
      onChange([...selectedAmenities, amenity])
    }
  }

  return (
    <div className="space-y-4">
      <Label className="text-base font-medium">Amenities & Features</Label>
      <div className="flex flex-wrap gap-2">
        {AMENITIES.map((amenity) => {
          const isActive = selectedAmenities.includes(amenity)
          return (
            <button
              key={amenity}
              type="button"
              onClick={() => toggleAmenity(amenity)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200",
                isActive 
                  ? "border-primary bg-primary/5 text-primary" 
                  : "border-border bg-background text-muted-foreground hover:bg-muted"
              )}
            >
              {isActive && <span className="h-1.5 w-1.5 rounded-full bg-primary animate-in zoom-in" />}
              {amenity}
            </button>
          )
        })}
      </div>
    </div>
  )
}
