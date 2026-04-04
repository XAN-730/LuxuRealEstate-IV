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

type FilterType = "all" | "sale" | "rent"

export function PropertyGrid({ initialProperties, totalCount }: PropertyGridProps) {
  const [properties, setProperties] = useState<Property[]>(initialProperties)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(totalCount)
  const [filter, setFilter] = useState<FilterType>("all")
  const [hasMore, setHasMore] = useState(initialProperties.length < totalCount)
  const limit = 8

  const fetchProperties = async (pageNum: number, currentFilter: FilterType, append: boolean = true) => {
    setLoading(true)
    const supabase = createClient()
    const type = currentFilter === "all" ? undefined : currentFilter
    
    try {
      const { data, total: newTotal } = await getPaginatedProperties(supabase, pageNum, limit, type)
      
      if (append) {
        const newProperties = [...properties, ...data]
        setProperties(newProperties)
        setHasMore(newProperties.length < newTotal)
      } else {
        setProperties(data)
        setTotal(newTotal)
        setHasMore(data.length < newTotal)
      }
      setPage(pageNum)
    } catch (error) {
      console.error("Error fetching properties:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadMore = () => {
    if (loading || !hasMore) return
    fetchProperties(page + 1, filter, true)
  }

  const handleFilterChange = (newFilter: FilterType) => {
    if (newFilter === filter || loading) return
    setFilter(newFilter)
    setPage(1)
    fetchProperties(1, newFilter, false)
  }

  return (
    <section className="container mx-auto px-4 py-16 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold tracking-tight mb-2">New in Market</h2>
          <p className="text-muted-foreground">Fresh opportunities added this week.</p>
        </div>
        <div className="flex items-center gap-2 p-1 bg-muted/50 rounded-lg">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`rounded-md text-xs font-bold px-4 ${filter === 'all' ? 'bg-white shadow-sm' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            All
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`rounded-md text-xs font-bold px-4 ${filter === 'sale' ? 'bg-white shadow-sm' : ''}`}
            onClick={() => handleFilterChange('sale')}
          >
            Buy
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`rounded-md text-xs font-bold px-4 ${filter === 'rent' ? 'bg-white shadow-sm' : ''}`}
            onClick={() => handleFilterChange('rent')}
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
