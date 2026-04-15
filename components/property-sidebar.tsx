"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { MapPin, Star, MessageSquare, Phone, Calendar, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { UserProfile } from "@/lib/user-types"

interface PropertySidebarProps {
  price: number
  address: string
  agent?: UserProfile
  slug: string
}

export function PropertySidebar({ price, address, agent, slug }: PropertySidebarProps) {
  return (
    <div className="sticky top-28 space-y-6">
      {/* Price & Address Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-[#006655]/5">
        <div className="mb-4">
          <h1 className="text-4xl font-serif font-light text-[#19322F] mb-2">
            ${price.toLocaleString()}
          </h1>
          <p className="text-[#19322F]/60 font-medium flex items-center gap-1 text-sm">
            <MapPin className="size-4 text-[#006655]" />
            {address}
          </p>
        </div>

        <div className="h-px bg-slate-100 my-6"></div>

        {/* Agent Widget */}
        {agent && (
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="size-14 border-2 border-white shadow-sm">
              <AvatarImage src={agent.avatar_url} alt={agent.full_name} className="object-cover" />
              <AvatarFallback>{agent.full_name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-[#19322F]">{agent.full_name}</h3>
              <div className="flex items-center gap-1 text-xs text-[#006655] font-bold tracking-wider uppercase">
                <Star className="size-3 fill-current" />
                <span>Top Rated Agent</span>
              </div>
            </div>
            <div className="ml-auto flex gap-2">
              <Button size="icon" variant="secondary" className="rounded-full bg-[#006655]/10 text-[#006655] hover:bg-[#006655] hover:text-white transition-colors size-8">
                <MessageSquare className="size-4" />
              </Button>
              <Button size="icon" variant="secondary" className="rounded-full bg-[#006655]/10 text-[#006655] hover:bg-[#006655] hover:text-white transition-colors size-8">
                <Phone className="size-4" />
              </Button>
            </div>
          </div>
        )}

        {/* CTA Buttons */}
        <div className="space-y-3">
          <Link href={`/properties/${slug}/schedule`} className="block w-full">
            <Button className="w-full bg-[#006655] hover:bg-[#005544] text-white h-14 rounded-lg font-bold transition-all shadow-lg shadow-[#006655]/20 gap-2 group mb-3">
              <Calendar className="size-5 group-hover:scale-110 transition-transform" />
              Schedule Visit
            </Button>
          </Link>
          <Button variant="outline" className="w-full border-[#19322F]/10 hover:border-[#006655] text-[#19322F]/80 hover:text-[#006655] h-14 rounded-lg font-bold transition-all gap-2">
            <Mail className="size-5" />
            Contact Agent
          </Button>
        </div>
      </div>

      {/* Mini Map Widget */}
      <div className="bg-white p-2 rounded-xl shadow-sm border border-[#006655]/5">
        <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-100">
          <Image
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1474&auto=format&fit=crop"
            alt="Map location"
            fill
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-10 h-10 bg-[#006655] rounded-full border-4 border-white shadow-lg animate-bounce flex items-center justify-center">
              <MapPin className="text-white size-5 fill-current" />
            </div>
          </div>
          <Button variant="secondary" className="absolute bottom-2 right-2 bg-white/90 text-[10px] font-bold uppercase tracking-widest h-7 px-3 rounded shadow-sm text-[#19322F] hover:text-[#006655]">
            View on Map
          </Button>
        </div>
      </div>
    </div>
  )
}
