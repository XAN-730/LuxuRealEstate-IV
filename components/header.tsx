"use client"

import Link from "next/link"
import { Search, Bell, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-serif font-bold tracking-tight text-primary">Luxe Real Estate</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/buy" className="text-sm font-medium hover:text-primary transition-colors border-b-2 border-primary pb-1">Buy</Link>
          <Link href="/rent" className="text-sm font-medium hover:text-primary transition-colors pb-1">Rent</Link>
          <Link href="/sell" className="text-sm font-medium hover:text-primary transition-colors pb-1">Sell</Link>
          <Link href="/saved" className="text-sm font-medium hover:text-primary transition-colors pb-1">Saved Homes</Link>
          <Link href="/admin/properties/add" className="text-sm font-semibold text-primary hover:opacity-80 transition-opacity pb-1 border-b-2 border-transparent">Admin</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Bell className="h-5 w-5" />
          </Button>
          <Link href="/profile">
            <Avatar className="h-9 w-9 border border-border cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all">
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1470&auto=format&fit=crop" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  )
}
