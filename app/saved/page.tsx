"use client"

import * as React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FavoriteCard } from "@/components/favorite-card"
import { DiscoverMoreCard } from "@/components/discover-more-card"
import { LayoutGrid, List, SlidersHorizontal, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FavoriteProperty, getFavorites, toggleFavorite } from "@/lib/favorites"
import { toast } from "sonner"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export default function FavoritesPage() {
  const [favorites, setFavorites] = React.useState<FavoriteProperty[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [view, setView] = React.useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = React.useState("date-added")
  
  // For development/demo, we'll use a fixed user ID if not authenticated
  // In a real app, this comes from useUser() or a server component
  const userId = "00000000-0000-0000-0000-000000000000" // Placeholder

  React.useEffect(() => {
    async function loadFavorites() {
      setIsLoading(true)
      try {
        const data = await getFavorites(userId)
        setFavorites(data)
      } catch (error) {
        console.error("Failed to load favorites:", error)
        toast.error("Could not load your saved properties")
      } finally {
        setIsLoading(false)
      }
    }
    loadFavorites()
  }, [userId])

  const handleRemove = async (propertyId: string) => {
    // Optimistic Update
    const previousFavorites = [...favorites]
    setFavorites(prev => prev.filter(p => p.id !== propertyId))
    
    try {
      const { success, error } = await toggleFavorite(userId, propertyId, true)
      if (!success) throw error
      toast.success("Property removed from favorites")
    } catch (error) {
      setFavorites(previousFavorites)
      toast.error("Failed to remove from favorites")
    }
  }

  const sortedFavorites = React.useMemo(() => {
    return [...favorites].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price
      if (sortBy === "price-desc") return b.price - a.price
      return new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
    })
  }, [favorites, sortBy])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12 md:py-20 max-w-7xl">
        {/* Header Section */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-slate-900 mb-3">
            Saved Homes
          </h1>
          <div className="text-lg text-slate-500">
            {isLoading ? (
              <Skeleton className="h-6 w-64" />
            ) : favorites.length === 0 ? (
              "Your sanctuary list is waiting to be filled."
            ) : (
              `You have ${favorites.length} saved ${favorites.length === 1 ? 'property' : 'properties'} waiting for you.`
            )}
          </div>
        </div>

        {/* Controls Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 bg-white p-2 rounded-2xl border shadow-sm">
          <div className="flex items-center gap-2 px-4 py-2">
            <ArrowUpDown className="h-4 w-4 text-slate-400" />
            <span className="text-sm font-medium text-slate-600 mr-2">Sort by:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px] border-none shadow-none focus:ring-0 font-semibold text-slate-900 h-auto p-0">
                <SelectValue placeholder="Date Added" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-added">Date Added</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-4 px-2">
            <Separator orientation="vertical" className="h-8 hidden sm:block" />
            <ToggleGroup type="single" value={view} onValueChange={(v) => v && setView(v as any)}>
              <ToggleGroupItem value="grid" aria-label="Grid View" className="rounded-full size-10">
                <LayoutGrid className="h-4 w-4" />
              </ToggleGroupItem>
              <ToggleGroupItem value="list" aria-label="List View" className="rounded-full size-10">
                <List className="h-4 w-4" />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>

        {/* Favorites Grid/List */}
        <div className={cn(
          "grid gap-8",
          view === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
        )}>
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-4">
                <Skeleton className="aspect-[4/3] rounded-2xl w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : (
            <>
              {sortedFavorites.map((property) => (
                <FavoriteCard 
                  key={property.id} 
                  property={property} 
                  view={view} 
                  onRemove={handleRemove}
                  savedAt={property.savedAt}
                />
              ))}
              <DiscoverMoreCard />
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
