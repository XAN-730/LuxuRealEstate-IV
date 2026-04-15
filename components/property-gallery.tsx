"use client"

import * as React from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Grid, Maximize2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface PropertyGalleryProps {
  images: string[]
  isPremium?: boolean
  isNew?: boolean
}

export function PropertyGallery({ images, isPremium, isNew }: PropertyGalleryProps) {
  const [activeImage, setActiveImage] = React.useState(0)

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative overflow-hidden rounded-xl shadow-sm group">
        <AspectRatio ratio={16 / 10}>
          <Image
            src={images[activeImage]}
            alt="Property view"
            fill
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </AspectRatio>
        
        {/* Badges Overlay */}
        <div className="absolute top-4 left-4 flex gap-2">
          {isPremium && (
            <Badge className="bg-[#006655] text-white border-none px-3 py-1.5 rounded-full uppercase text-[10px] font-bold tracking-widest shadow-sm">
              Premium
            </Badge>
          )}
          {isNew && (
            <Badge className="bg-white/90 backdrop-blur text-[#19322F] border-none px-3 py-1.5 rounded-full uppercase text-[10px] font-bold tracking-widest shadow-sm">
              New
            </Badge>
          )}
        </div>

        <Button 
          variant="secondary" 
          className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-[#19322F] h-10 px-4 rounded-lg text-sm font-semibold shadow-lg backdrop-blur transition-all gap-2"
        >
          <Grid className="size-4" />
          View All Photos
        </Button>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 snap-x">
        {images.map((image, index) => (
          <button
            key={image}
            onClick={() => setActiveImage(index)}
            className={cn(
              "flex-none w-48 aspect-[4/3] rounded-lg overflow-hidden transition-all snap-start border-2",
              activeImage === index 
                ? "border-[#006655] ring-2 ring-[#006655]/20 ring-offset-2" 
                : "border-transparent opacity-70 hover:opacity-100"
            )}
          >
            <div className="relative w-full h-full">
              <Image
                src={image}
                alt={`Thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
