"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, CalendarClock, Settings } from "lucide-react"

interface ProfileTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  children: React.ReactNode;
}

export function ProfileTabs({ activeTab, onTabChange, children }: ProfileTabsProps) {
  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <div className="container mx-auto px-4 mt-12 mb-8">
        <TabsList className="w-full max-w-2xl mx-auto flex h-14 bg-white/50 border p-1 rounded-2xl shadow-sm">
          <TabsTrigger 
            value="saved" 
            className="flex-1 rounded-xl gap-2 font-semibold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary"
          >
            <Heart className="size-4" />
            <span className="hidden sm:inline">Saved Properties</span>
            <span className="sm:hidden">Saved</span>
          </TabsTrigger>
          <TabsTrigger 
            value="visits" 
            className="flex-1 rounded-xl gap-2 font-semibold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary"
          >
            <CalendarClock className="size-4" />
            <span className="hidden sm:inline">Scheduled Visits</span>
            <span className="sm:hidden">Visits</span>
          </TabsTrigger>
          <TabsTrigger 
            value="preferences" 
            className="flex-1 rounded-xl gap-2 font-semibold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary"
          >
            <Settings className="size-4" />
            <span className="hidden sm:inline">Preferences & Settings</span>
            <span className="sm:hidden">Settings</span>
          </TabsTrigger>
        </TabsList>
      </div>
      
      <div className="container mx-auto px-4 pb-20">
        {children}
      </div>
    </Tabs>
  )
}
