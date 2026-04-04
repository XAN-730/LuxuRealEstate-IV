"use client"

import { useState } from "react"
import { PropertyCard } from "@/components/property-card"
import { PropertyCardSkeleton } from "@/components/property-skeleton"
import { Button } from "@/components/ui/button"
import { Property } from "@/lib/types"
import { getPaginatedProperties } from "@/lib/properties"
import { createClient } from "@/lib/supabase/client"

interface PropertyGridProps {
  initialProperties: Property[];
  totalCount: number;
}

export function PropertyGrid({ initialProperties, totalCount }: PropertyGridProps) {
  const [properties, setProperties] = useState<Property[]>(initialProperties)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(initialProperties.length < totalCount)
  const limit = 8

  const loadMore = async () => {
    if (loading || !hasMore) return
    
    setLoading(true)
    const nextPage = page + 1
    const supabase = createClient()
    
    try {
      const { data, total } = await getPaginatedProperties(supabase, nextPage, limit)
      
      if (data.length > 0) {
        const newProperties = [...properties, ...data]
        setProperties(newProperties)
        setPage(nextPage)
        setHasMore(newProperties.length < total)
      } else {
        setHasMore(false)
      }
    } catch (error) {
      console.error("Error loading more properties:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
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
    </>
  )
}
