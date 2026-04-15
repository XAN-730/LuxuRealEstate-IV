"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { MapPin, SlidersHorizontal, X, ArrowRight, RotateCcw } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PropertyFilters, PropertyCategory } from "@/lib/types"
import { getPropertiesCount } from "@/lib/properties"
import { PriceRangeFilter } from "./filters/price-range-filter"
import { CounterFilter } from "./filters/counter-filter"
import { AmenitiesFilter } from "./filters/amenities-filter"
import { useDebounce } from "@/lib/hooks/use-debounce"

export function SearchFiltersModal() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isOpen, setIsOpen] = React.useState(false)
  const [resultsCount, setResultsCount] = React.useState<number | null>(null)
  const [isLoadingCount, setIsLoadingCount] = React.useState(false)

  // Initialize filters from URL or defaults
  const [filters, setFilters] = React.useState<PropertyFilters>({
    location: searchParams.get("location") || "",
    minPrice: parseInt(searchParams.get("minPrice") || "0"),
    maxPrice: parseInt(searchParams.get("maxPrice") || "10000000"),
    category: (searchParams.get("category") as PropertyCategory) || "Any Type",
    beds: parseInt(searchParams.get("beds") || "0"),
    baths: parseInt(searchParams.get("baths") || "0"),
    amenities: searchParams.get("amenities")?.split(",").filter(Boolean) || [],
  })

  const debouncedFilters = useDebounce(filters, 500)

  // Fetch count when filters change
  React.useEffect(() => {
    const fetchCount = async () => {
      setIsLoadingCount(true)
      const count = await getPropertiesCount(debouncedFilters)
      setResultsCount(count)
      setIsLoadingCount(false)
    }
    
    if (isOpen) {
      fetchCount()
    }
  }, [debouncedFilters, isOpen])

  const clearFilters = () => {
    setFilters({
      location: "",
      minPrice: 0,
      maxPrice: 10000000,
      category: "Any Type",
      beds: 0,
      baths: 0,
      amenities: [],
    })
  }

  const applyFilters = () => {
    const params = new URLSearchParams()
    if (filters.location) params.set("location", filters.location)
    if (filters.minPrice && filters.minPrice > 0) params.set("minPrice", filters.minPrice.toString())
    if (filters.maxPrice && filters.maxPrice < 10000000) params.set("maxPrice", filters.maxPrice.toString())
    if (filters.category && filters.category !== "Any Type") params.set("category", filters.category)
    if (filters.beds && filters.beds > 0) params.set("beds", filters.beds.toString())
    if (filters.baths && filters.baths > 0) params.set("baths", filters.baths.toString())
    if (filters.amenities && filters.amenities.length > 0) params.set("amenities", filters.amenities.join(","))
    
    router.push(`/?${params.toString()}`)
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        className="rounded-full flex items-center gap-2 h-10 px-4 text-sm font-medium hover:bg-muted transition-colors"
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filters
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto sm:rounded-2xl p-0 gap-0">
        <DialogHeader className="p-6 border-b sticky top-0 bg-background z-10">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-serif">Filters</DialogTitle>
            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setIsOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="p-6 space-y-8 pb-32">
          {/* Location */}
          <div className="space-y-4">
            <Label className="text-base font-medium">Location</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="City, neighborhood, or ZIP..."
                className="pl-10 h-12 rounded-xl"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              />
            </div>
          </div>

          {/* Price Range */}
          <PriceRangeFilter
            minPrice={filters.minPrice || 0}
            maxPrice={filters.maxPrice || 10000000}
            onChange={([min, max]) => setFilters({ ...filters, minPrice: min, maxPrice: max })}
          />

          {/* Property Type */}
          <div className="space-y-4">
            <Label className="text-base font-medium">Property Type</Label>
            <Select
              value={filters.category}
              onValueChange={(val) => setFilters({ ...filters, category: val as any })}
            >
              <SelectTrigger className="h-12 rounded-xl">
                <SelectValue placeholder="Any Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Any Type">Any Type</SelectItem>
                <SelectItem value="House">House</SelectItem>
                <SelectItem value="Apartment">Apartment</SelectItem>
                <SelectItem value="Villa">Villa</SelectItem>
                <SelectItem value="Penthouse">Penthouse</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Beds & Baths */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <CounterFilter
              label="Bedrooms"
              value={filters.beds || 0}
              onChange={(val) => setFilters({ ...filters, beds: val })}
            />
            <CounterFilter
              label="Bathrooms"
              value={filters.baths || 0}
              onChange={(val) => setFilters({ ...filters, baths: val })}
            />
          </div>

          {/* Amenities */}
          <AmenitiesFilter
            selectedAmenities={filters.amenities || []}
            onChange={(amenities) => setFilters({ ...filters, amenities })}
          />
        </div>

        <DialogFooter className="p-6 border-t absolute bottom-0 w-full bg-background flex flex-row items-center justify-between gap-4">
          <Button variant="ghost" className="text-muted-foreground flex items-center gap-2 hover:bg-muted" onClick={clearFilters}>
            <RotateCcw className="h-4 w-4" />
            Clear all filters
          </Button>
          <Button className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 h-12 font-medium" onClick={applyFilters}>
            {isLoadingCount ? "Checking..." : `Show ${resultsCount ?? 0} Homes`}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
