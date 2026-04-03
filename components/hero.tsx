import { Search, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Hero() {
  const categories = ["All", "House", "Apartment", "Villa", "Penthouse"]

  return (
    <section className="container mx-auto px-4 py-16 lg:px-8">
      <div className="flex flex-col items-center text-center">
        <h1 className="mb-12 text-5xl md:text-6xl lg:text-7xl font-serif font-medium tracking-tight">
          Find your <span className="relative">
            sanctuary
            <span className="absolute bottom-2 left-0 h-2 w-full bg-accent-mint/40 -z-10"></span>
          </span>.
        </h1>

        <div className="relative w-full max-w-2xl group">
          <div className="flex items-center rounded-full bg-white px-3 py-2 shadow-lg border border-border focus-within:ring-2 focus-within:ring-primary/20 transition-all duration-300">
            <Search className="ml-3 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by city, neighborhood, or address..." 
              className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-base placeholder:text-muted-foreground/60 flex-1 h-12"
            />
            <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white font-medium px-8 h-12">
              Search
            </Button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === "All" ? "default" : "outline"}
              className={`rounded-full px-6 h-10 text-sm font-medium ${
                category === "All" ? "bg-foreground text-background" : "bg-white hover:bg-muted"
              }`}
            >
              {category}
            </Button>
          ))}
          <Button variant="ghost" className="rounded-full flex items-center gap-2 h-10 px-4 text-sm font-medium">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>
    </section>
  )
}
