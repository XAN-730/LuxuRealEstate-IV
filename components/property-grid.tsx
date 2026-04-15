"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { PropertyCard } from "@/components/property-card"
import { PropertyCardSkeleton } from "@/components/property-skeleton"
import { Button } from "@/components/ui/button"
import { Property, PropertyFilters, PropertyCategory, PropertyStatus } from "@/lib/types"
import { getFilteredProperties } from "@/lib/properties"
import { createClient } from "@/lib/supabase/client"

interface PropertyGridProps {
  initialProperties: Property[];
  totalCount: number;
}

export function PropertyGrid({ initialProperties, totalCount }: PropertyGridProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  
  const [properties, setProperties] = useState<Property[]>(initialProperties)
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(totalCount)
  const [hasMore, setHasMore] = useState(initialProperties.length < totalCount)
  
  const currentPage = useRef(1)
  const isFetching = useRef(false)
  const limit = 8

  // Helper to get filters from current URL
  const getFiltersFromParams = useCallback((): PropertyFilters => {
    return {
      location: searchParams.get("location") || undefined,
      minPrice: parseInt(searchParams.get("minPrice") || "0") || undefined,
      maxPrice: parseInt(searchParams.get("maxPrice") || "10000000") || undefined,
      category: (searchParams.get("category") as PropertyCategory) || undefined,
      beds: parseInt(searchParams.get("beds") || "0") || undefined,
      baths: parseInt(searchParams.get("baths") || "0") || undefined,
      amenities: searchParams.get("amenities")?.split(",").filter(Boolean) || undefined,
      status: (searchParams.get("status") as PropertyStatus) || "all",
    }
  }, [searchParams])

  const fetchProperties = useCallback(async (pageNum: number, append: boolean = true) => {
    if (isFetching.current) return
    
    isFetching.current = true
    setLoading(true)
    const supabase = createClient()
    const currentFilters = getFiltersFromParams()
    
    try {
      const { data, total: newTotal } = await getFilteredProperties(currentFilters, pageNum, limit, supabase)
      
      if (!data || data.length === 0) {
        setHasMore(false)
        if (!append) setProperties([])
        return
      }

      setProperties(prev => {
        if (append) {
          const existingIds = new Set(prev.map(p => p.id))
          const newData = data.filter(p => !existingIds.has(p.id))
          
          // CRITICAL: If no new items were found, stop searching
          if (newData.length === 0) {
            setHasMore(false)
            return prev
          }

          const combined = [...prev, ...newData]
          // If we got less than the limit, we've reached the end of the DB
          const reachedEnd = data.length < limit || combined.length >= newTotal
          setHasMore(!reachedEnd)
          return combined
        } else {
          setTotal(newTotal)
          setHasMore(data.length === limit && data.length < newTotal)
          return data
        }
      })
      
      currentPage.current = pageNum
    } catch (error) {
      console.error("Error fetching properties:", error)
      setHasMore(false)
    } finally {
      setLoading(false)
      isFetching.current = false
    }
  }, [getFiltersFromParams, limit])

  // Reset and fetch when search params change
  useEffect(() => {
    // Only fetch if it's NOT the first mount with default params
    // Next.js handles initial server-side data, so we only need to fetch 
    // when params actually change from the default or if we have filters.
    const hasActiveFilters = searchParams.toString() !== "" && searchParams.toString() !== "status=all"
    
    if (hasActiveFilters) {
      currentPage.current = 1
      fetchProperties(1, false)
    }
  }, [searchParams, fetchProperties])

  const loadMore = () => {
    if (loading || !hasMore || isFetching.current) return
    fetchProperties(currentPage.current + 1, true)
  }

  const handleStatusFilterChange = (newStatus: "all" | "sale" | "rent") => {
    const params = new URLSearchParams(searchParams.toString())
    if (newStatus === "all") {
      params.delete("status")
    } else {
      params.set("status", newStatus === "sale" ? "For Sale" : "For Rent")
    }
    
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const currentStatus = searchParams.get("status") === "For Rent" ? "rent" : 
                  searchParams.get("status") === "For Sale" ? "sale" : "all"

  return (
    <section className="container mx-auto px-4 py-16 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold tracking-tight mb-2">
            {searchParams.toString() && searchParams.toString() !== "status=all" ? "Filtered Results" : "New in Market"}
          </h2>
          <p className="text-muted-foreground">
            {searchParams.toString() && searchParams.toString() !== "status=all" ? `Showing ${total} properties matching your criteria.` : "Fresh opportunities added this week."}
          </p>
        </div>
        <div className="flex items-center gap-2 p-1 bg-muted/50 rounded-lg">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`rounded-md text-xs font-bold px-4 ${currentStatus === 'all' ? 'bg-white shadow-sm' : ''}`}
            onClick={() => handleStatusFilterChange('all')}
          >
            All
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`rounded-md text-xs font-bold px-4 ${currentStatus === 'sale' ? 'bg-white shadow-sm' : ''}`}
            onClick={() => handleStatusFilterChange('sale')}
          >
            Buy
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`rounded-md text-xs font-bold px-4 ${currentStatus === 'rent' ? 'bg-white shadow-sm' : ''}`}
            onClick={() => handleStatusFilterChange('rent')}
          >
            Rent
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} variant="standard" />
        ))}
        {loading && Array.from({ length: 4 }).map((_, i) => (
          <PropertyCardSkeleton key={`skeleton-${i}`} />
        ))}
      </div>
      
      {hasMore && (
        <div className="mt-16 flex justify-center">
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-full px-12 h-14 bg-white hover:bg-muted text-foreground font-medium border-border/60"
            onClick={loadMore}
            disabled={loading}
          >
            {loading ? "Loading..." : "Load more properties"}
          </Button>
        </div>
      )}
    </section>
  )
}
