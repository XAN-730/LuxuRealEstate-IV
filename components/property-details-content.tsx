"use client"

import * as React from "react"
import { Ruler, Bed, Bath, Car, CheckCircle2, ArrowRight, Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PropertyDetailsContentProps {
  area: number
  beds: number
  baths: number
  garage?: number
  description: string
  amenities: string[]
  price: number
}

export function PropertyDetailsContent({
  area,
  beds,
  baths,
  garage,
  description,
  amenities,
  price
}: PropertyDetailsContentProps) {
  const [isExpanded, setIsExpanded] = React.useState(false)
  const monthlyPayment = Math.round((price * 0.8 * 0.05) / 12) // Simple demo calc

  const features = [
    { label: "Square Meters", value: area, icon: Ruler },
    { label: "Bedrooms", value: beds, icon: Bed },
    { label: "Bathrooms", value: baths, icon: Bath },
    { label: "Garage", value: garage || 0, icon: Car },
  ]

  return (
    <div className="space-y-8">
      {/* Property Features */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-[#006655]/5">
        <h2 className="text-lg font-bold mb-6 text-[#19322F]">Property Features</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div key={feature.label} className="flex flex-col items-center justify-center p-4 bg-[#006655]/5 rounded-lg border border-[#006655]/10 group hover:bg-[#006655] transition-colors">
              <feature.icon className="size-6 text-[#006655] mb-2 group-hover:text-white transition-colors" />
              <span className="text-xl font-bold text-[#19322F] group-hover:text-white transition-colors">{feature.value}</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#19322F]/50 group-hover:text-white/70 transition-colors">
                {feature.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* About this home */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-[#006655]/5">
        <h2 className="text-lg font-bold mb-4 text-[#19322F]">About this home</h2>
        <div className={cn(
          "text-[#19322F]/70 leading-relaxed overflow-hidden transition-all duration-300",
          !isExpanded && "max-h-32"
        )}>
          {description.split('\n').map((para, i) => (
            <p key={i} className="mb-4">{para}</p>
          ))}
        </div>
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 text-[#006655] font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
        >
          {isExpanded ? "Show less" : "Read more"}
          <ArrowRight className="size-4" />
        </button>
      </div>

      {/* Amenities */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-[#006655]/5">
        <h2 className="text-lg font-bold mb-6 text-[#19322F]">Amenities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
          {amenities.map((amenity) => (
            <div key={amenity} className="flex items-center gap-3 text-[#19322F]/70 group">
              <CheckCircle2 className="size-5 text-[#006655]/40 group-hover:text-[#006655] transition-colors" />
              <span className="text-sm font-medium">{amenity}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Estimated Payment Banner */}
      <div className="bg-[#006655]/5 p-6 rounded-xl border border-[#006655]/10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white rounded-full text-[#006655] shadow-sm">
            <Calculator className="size-6" />
          </div>
          <div>
            <h3 className="font-bold text-[#19322F]">Estimated Payment</h3>
            <p className="text-sm text-[#19322F]/60">
              Starting from <strong className="text-[#006655]">${monthlyPayment.toLocaleString()}/mo</strong> with 20% down
            </p>
          </div>
        </div>
        <Button variant="outline" className="h-10 px-6 bg-white border-[#19322F]/10 rounded-lg text-xs font-bold uppercase tracking-widest hover:border-[#006655] transition-colors text-[#19322F]">
          Calculate Mortgage
        </Button>
      </div>
    </div>
  )
}
