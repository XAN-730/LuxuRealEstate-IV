"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Bed, Bath, Move, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Property } from "@/lib/types"

interface PropertyCardProps {
  property: Property;
  variant?: "featured" | "standard";
}

export function PropertyCard({ property, variant = "standard" }: PropertyCardProps) {
  const isFeatured = variant === "featured"
  const [imgSrc, setImgSrc] = React.useState(property.images?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1470&auto=format&fit=crop')

  return (
    <div className={`group relative bg-white overflow-hidden rounded-2xl border border-border shadow-sm hover:shadow-md transition-all duration-300 ${isFeatured ? 'flex flex-col md:flex-row h-full' : 'h-full flex flex-col'}`}>
      {/* Image Section */}
      <div className={`relative ${isFeatured ? 'w-full md:w-2/3 aspect-[4/3] md:aspect-auto' : 'aspect-[4/3] w-full'}`}>
        <Link href={`/properties/${property.slug}`} className="block w-full h-full">
          <Image 
            src={imgSrc} 
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized={imgSrc.includes('unsplash.com')}
            onError={() => {
              setImgSrc('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1470&auto=format&fit=crop')
            }}
          />
        </Link>
        <div className="absolute top-4 left-4 flex gap-2 pointer-events-none">
          <Badge className={`uppercase text-[10px] font-bold tracking-widest px-3 py-1 ${
            property.status === 'Exclusive' || property.isFeatured ? 'bg-black/40 text-white backdrop-blur-md' : 
            property.status === 'New Arrival' ? 'bg-black/40 text-white backdrop-blur-md' :
            property.status === 'For Sale' ? 'bg-primary/80 text-white' : 'bg-accent-mint text-primary'
          }`}>
            {property.isFeatured ? 'Exclusive' : property.status}
          </Badge>
        </div>
        <Button 
          variant="secondary" 
          size="icon" 
          className="absolute top-4 right-4 rounded-full bg-white/60 backdrop-blur-md hover:bg-white text-foreground z-10"
          onClick={(e) => {
            e.preventDefault();
            // Favorite logic here
          }}
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>

      {/* Content Section */}
      <Link href={`/properties/${property.slug}`} className={`p-6 flex flex-col justify-between ${isFeatured ? 'w-full md:w-1/3' : 'flex-1'} hover:bg-slate-50/50 transition-colors`}>
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-serif font-bold tracking-tight text-foreground line-clamp-1 group-hover:text-primary transition-colors">{property.title}</h3>
            <p className="text-xl font-bold text-primary">
              ${(property.price || 0).toLocaleString()}
              {property.pricePerMonth && <span className="text-sm font-normal text-muted-foreground">/mo</span>}
            </p>
          </div>
          <p className="text-sm text-muted-foreground mb-6 flex items-center gap-1">
            <span className="inline-block w-1 h-1 rounded-full bg-muted-foreground/40"></span>
            {property.location || property.address}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border/60">
          <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
            <span className="flex items-center gap-1.5"><Bed className="h-4 w-4" /> {property.beds || 0} <span className="hidden sm:inline">Beds</span></span>
            <span className="flex items-center gap-1.5"><Bath className="h-4 w-4" /> {property.baths || 0} <span className="hidden sm:inline">Baths</span></span>
            <span className="flex items-center gap-1.5"><Move className="h-4 w-4" /> {(property.area || 0).toLocaleString()} m²</span>
          </div>
        </div>
      </Link>
    </div>
  )
}
