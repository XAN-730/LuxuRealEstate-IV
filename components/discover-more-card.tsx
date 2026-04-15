"use client"

import Link from "next/link"
import { Search, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DiscoverMoreCard() {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl min-h-[240px] text-center group hover:bg-white hover:border-primary/30 transition-all duration-300">
      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
        <Plus className="h-8 w-8 text-primary/60" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">Discover More</h3>
      <p className="text-sm text-slate-500 max-w-[200px] mb-6">
        Keep exploring our curated collection and save your top picks.
      </p>
      <Link href="/">
        <Button variant="outline" className="rounded-full px-6 font-semibold gap-2">
          <Search className="h-4 w-4" />
          Browse Listings
        </Button>
      </Link>
    </div>
  )
}
