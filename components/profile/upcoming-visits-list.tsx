"use client"

import * as React from "react"
import Image from "next/image"
import { Calendar, Clock, MapPin, User, ExternalLink, CalendarCog, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Visit } from "@/lib/visits-types"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

interface UpcomingVisitsListProps {
  visits: Visit[];
  isLoading: boolean;
  onReschedule: (visit: Visit) => void;
}

export function UpcomingVisitsList({ visits, isLoading, onReschedule }: UpcomingVisitsListProps) {
  if (isLoading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex flex-col md:flex-row gap-6 p-6 rounded-3xl border bg-white shadow-sm">
            <Skeleton className="size-24 rounded-2xl shrink-0" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-1/4" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (visits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center px-4">
        <div className="size-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
          <Calendar className="size-10 text-slate-300" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">No upcoming visits</h3>
        <p className="text-slate-500 max-w-sm mb-8">
          You haven't scheduled any property tours yet. Find your dream home and book a visit today.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-serif font-bold text-slate-900 mb-8">
        Your Scheduled Tours
        <span className="ml-3 text-sm font-sans font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
          {visits.length}
        </span>
      </h2>

      <div className="space-y-6">
        {visits.map((visit) => (
          <div 
            key={visit.id} 
            className="group flex flex-col md:flex-row gap-6 p-6 rounded-[2rem] border bg-white shadow-sm hover:shadow-md transition-all duration-300"
          >
            {/* Property Image */}
            <div className="relative size-24 md:size-32 rounded-2xl overflow-hidden shrink-0 border shadow-sm">
              {visit.property?.images?.[0] ? (
                <Image 
                  src={visit.property.images[0]} 
                  alt={visit.property.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500" 
                />
              ) : (
                <div className="size-full bg-slate-100 flex items-center justify-center">
                  <MapPin className="size-6 text-slate-300" />
                </div>
              )}
            </div>

            {/* Visit Details */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-slate-900 line-clamp-1">
                    {visit.property?.title || 'Unknown Property'}
                  </h3>
                  <Badge className={cn(
                    "text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm",
                    visit.status === 'Confirmed' ? "bg-emerald-500 text-white" : 
                    visit.status === 'Pending' ? "bg-amber-500 text-white" : 
                    "bg-slate-500 text-white"
                  )}>
                    {visit.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 text-sm text-slate-500 font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar className="size-4 text-primary/70" />
                    <span>{new Date(visit.visitDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="size-4 text-primary/70" />
                    <span>{visit.visitTime.substring(0, 5)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="size-4 text-primary/70" />
                    <span>Agent: {visit.agent?.full_name || 'Assigned Agent'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="size-4 text-primary/70" />
                    <span className="line-clamp-1">{visit.property?.address || 'Property Address'}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 mt-6 pt-6 border-t border-slate-100">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="h-10 rounded-full px-5 font-semibold border-slate-200 hover:bg-slate-50 flex-1 sm:flex-none"
                  onClick={() => onReschedule(visit)}
                >
                  <CalendarCog className="size-4 mr-2" />
                  Reschedule
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="h-10 rounded-full px-5 font-semibold border-slate-200 hover:bg-slate-50 flex-1 sm:flex-none"
                  asChild
                >
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(visit.property?.address || '')}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="size-4 mr-2" />
                    Get Directions
                  </a>
                </Button>
                <div className="hidden sm:block flex-1" />
                <Button variant="ghost" size="icon" className="rounded-full size-10 text-slate-400">
                  <MoreVertical className="size-5" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
