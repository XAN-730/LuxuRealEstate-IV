"use client"

import * as React from "react"
import { Camera, MapPin, Calendar, Heart, CalendarCheck, Home } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { UserProfile } from "@/lib/user-types"
import { ProfileCounters } from "@/lib/profile"
import { cn } from "@/lib/utils"

interface ProfileHeaderProps {
  profile: UserProfile;
  counters: ProfileCounters;
  onAvatarEdit?: () => void;
}

export function ProfileHeader({ profile, counters, onAvatarEdit }: ProfileHeaderProps) {
  const memberSince = new Date(profile.created_at).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  })

  return (
    <div className="relative">
      {/* Banner */}
      <div className="h-48 md:h-64 w-full bg-slate-100 rounded-b-[2.5rem] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-indigo-50/50" />
      </div>

      {/* Profile Info Container */}
      <div className="container mx-auto px-4 -mt-24 relative z-10">
        <div className="flex flex-col md:flex-row items-end gap-6 md:gap-8">
          {/* Avatar Section */}
          <div className="relative group">
            <Avatar className="size-32 md:size-40 border-4 border-white shadow-xl">
              <AvatarImage src={profile.avatar_url} alt={profile.full_name} className="object-cover" />
              <AvatarFallback className="text-4xl bg-slate-200 text-slate-600">
                {profile.full_name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <Button
              size="icon"
              variant="secondary"
              className="absolute bottom-2 right-2 rounded-full size-10 shadow-lg border-2 border-white hover:scale-110 transition-transform"
              onClick={onAvatarEdit}
            >
              <Camera className="size-5 text-slate-600" />
            </Button>
          </div>

          {/* User Details */}
          <div className="flex-1 pb-2 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-2">
              {profile.full_name}
            </h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-500 font-medium">
              <div className="flex items-center gap-1.5">
                <MapPin className="size-4 text-primary/70" />
                <span>Miami, FL</span> {/* Placeholder for location as it's not in profiles table yet */}
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="size-4 text-primary/70" />
                <span>Member since {memberSince}</span>
              </div>
            </div>
          </div>

          {/* Counters */}
          <div className="flex items-center gap-3 md:gap-6 pb-2 w-full md:w-auto justify-center md:justify-end">
            <CounterItem 
              icon={<Heart className="size-5 text-rose-500" />} 
              count={counters.saved} 
              label="Saved" 
              className="bg-rose-50 border-rose-100 text-rose-700"
            />
            <CounterItem 
              icon={<CalendarCheck className="size-5 text-indigo-500" />} 
              count={counters.visits} 
              label="Visits" 
              className="bg-indigo-50 border-indigo-100 text-indigo-700"
            />
            <CounterItem 
              icon={<Home className="size-5 text-emerald-500" />} 
              count={counters.sold} 
              label="Sold" 
              className="bg-emerald-50 border-emerald-100 text-emerald-700"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

interface CounterItemProps {
  icon: React.ReactNode;
  count: number;
  label: string;
  className?: string;
}

function CounterItem({ icon, count, label, className }: CounterItemProps) {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center min-w-[80px] md:min-w-[100px] py-3 px-4 rounded-2xl border transition-all hover:shadow-md",
      className
    )}>
      <div className="mb-1">{icon}</div>
      <span className="text-xl md:text-2xl font-bold leading-none mb-0.5">{count}</span>
      <span className="text-[10px] md:text-xs font-semibold uppercase tracking-wider opacity-70">{label}</span>
    </div>
  )
}
