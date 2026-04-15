"use client"

import Image from "next/image"
import Link from "next/link"
import { Bed, Bath, Move, Heart, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Property } from "@/lib/types"
import { cn } from "@/lib/utils"

interface FavoriteCardProps {
  property: Property;
  view: "grid" | "list";
  onRemove: (id: string) => void;
  savedAt: string;
}

export function FavoriteCard({ property, view, onRemove, savedAt }: FavoriteCardProps) {
  const isGrid = view === "grid"
  const isNewListing = new Date(property.createdAt).getTime() > new Date().getTime() - (7 * 24 * 60 * 60 * 1000)
  const isPriceDrop = !!property.oldPrice && property.oldPrice > property.price

  return (
    <div className={cn(
      "group relative bg-white overflow-hidden rounded-2xl border border-border shadow-sm hover:shadow-md transition-all duration-300",
      isGrid ? "flex flex-col h-full" : "flex flex-col md:flex-row h-full md:h-[240px]"
    )}>
      {/* Image Section */}
      <div className={cn(
        "relative",
        isGrid ? "aspect-[4/3] w-full" : "w-full md:w-[320px] shrink-0"
      )}>
        <Image 
          src={property.images[0]} 
          alt={property.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badges Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {isNewListing && (
            <Badge className="bg-emerald-500 text-white border-none text-[10px] font-bold tracking-widest px-3 py-1 uppercase shadow-sm">
              New Listing
            </Badge>
          )}
          {isPriceDrop && (
            <Badge className="bg-amber-500 text-white border-none text-[10px] font-bold tracking-widest px-3 py-1 uppercase shadow-sm">
              Price Drop
            </Badge>
          )}
        </div>

        {/* Action Button: Remove Favorite */}
        <Button 
          variant="secondary" 
          size="icon" 
          onClick={() => onRemove(property.id)}
          className="absolute top-4 right-4 rounded-full bg-white/80 backdrop-blur-md hover:bg-white text-rose-600 transition-colors shadow-sm"
        >
          <Heart className="h-4 w-4 fill-rose-600" />
        </Button>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-xl font-serif font-bold tracking-tight text-foreground line-clamp-1">
              <Link href={`/properties/${property.slug}`} className="hover:underline">
                {property.title}
              </Link>
            </h3>
            <div className="text-right">
              <p className="text-xl font-bold text-primary">
                ${property.price.toLocaleString()}
                {property.pricePerMonth && <span className="text-sm font-normal text-muted-foreground">/mo</span>}
              </p>
              {isPriceDrop && (
                <p className="text-xs text-muted-foreground line-through decoration-rose-500/50">
                  ${property.oldPrice?.toLocaleString()}
                </p>
              )}
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground mb-4 flex items-center gap-1">
            {property.address}
          </p>

          <div className="flex items-center gap-4 text-xs font-medium text-slate-600 mb-4">
            <span className="flex items-center gap-1.5"><Bed className="h-4 w-4 text-slate-400" /> {property.beds} <span className="hidden sm:inline">Beds</span></span>
            <span className="flex items-center gap-1.5"><Bath className="h-4 w-4 text-slate-400" /> {property.baths} <span className="hidden sm:inline">Baths</span></span>
            <span className="flex items-center gap-1.5"><Move className="h-4 w-4 text-slate-400" /> {property.area.toLocaleString()} m²</span>
          </div>
        </div>

        {/* Footer actions and date */}
        <div className="flex items-center justify-between pt-4 border-t border-border/60 mt-auto">
          <div className="flex items-center gap-2 text-[10px] font-medium text-muted-foreground uppercase tracking-widest">
            <Calendar className="h-3 w-3" />
            Saved on {new Date(savedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </div>
          <Button size="sm" variant="outline" className="text-xs h-8 px-4 rounded-full font-semibold border-slate-200 hover:bg-slate-50">
            {property.status === "For Rent" ? "Schedule Tour" : "Book Visit"}
          </Button>
        </div>
      </div>
    </div>
  )
}
