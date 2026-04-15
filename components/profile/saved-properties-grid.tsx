"use client"

import * as React from "react"
import { FavoriteCard } from "@/components/favorite-card"
import { FavoriteProperty } from "@/lib/favorites"
import { Skeleton } from "@/components/ui/skeleton"
import { LayoutGrid, List, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

interface SavedPropertiesGridProps {
  favorites: FavoriteProperty[];
  isLoading: boolean;
  onRemove: (id: string) => void;
}

export function SavedPropertiesGrid({ favorites, isLoading, onRemove }: SavedPropertiesGridProps) {
  const [view, setView] = React.useState<"grid" | "list">("grid")

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-4">
            <Skeleton className="aspect-[4/3] rounded-2xl w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    )
  }

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center px-4">
        <div className="size-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
          <Search className="size-10 text-slate-300" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">No saved properties yet</h3>
        <p className="text-slate-500 max-w-sm mb-8">
          Explore our collection of luxury homes and save your favorites to view them here later.
        </p>
        <Button asChild className="rounded-full px-8 h-12 font-semibold">
          <a href="/">Browse Properties</a>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif font-bold text-slate-900">
          Your Sanctuary Collection
          <span className="ml-3 text-sm font-sans font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
            {favorites.length}
          </span>
        </h2>
        
        <ToggleGroup type="single" value={view} onValueChange={(v) => v && setView(v as any)}>
          <ToggleGroupItem value="grid" aria-label="Grid View" className="rounded-full size-10">
            <LayoutGrid className="size-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="list" aria-label="List View" className="rounded-full size-10">
            <List className="size-4" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className={cn(
        "grid gap-8",
        view === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
      )}>
        {favorites.map((property) => (
          <FavoriteCard 
            key={property.id} 
            property={property} 
            view={view} 
            onRemove={onRemove}
            savedAt={property.savedAt}
          />
        ))}
      </div>
    </div>
  )
}
