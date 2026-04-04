import { Suspense } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { PropertyGrid } from "@/components/property-grid"
import { FeaturedSection } from "@/components/featured-section"
import { PropertyCardSkeleton } from "@/components/property-skeleton"
import { getPaginatedProperties } from "@/lib/properties"
import { createClient } from "@/lib/supabase/server"

function FeaturedSectionSkeleton() {
  return (
    <section className="container mx-auto px-4 py-16 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold tracking-tight mb-2">Featured Collections</h2>
          <p className="text-muted-foreground">Curated properties for the discerning eye.</p>
        </div>
        <div className="h-6 w-20 bg-muted animate-pulse rounded" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <PropertyCardSkeleton variant="featured" />
        <PropertyCardSkeleton variant="featured" />
      </div>
    </section>
  )
}

export default async function Home() {
  const supabase = await createClient()
  
  // Fetch initial batch of 8 properties for "New in Market"
  const { data: initialProperties, total: totalCount } = await getPaginatedProperties(supabase, 1, 8)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <Hero />
        
        {/* Featured Collections */}
        <Suspense fallback={<FeaturedSectionSkeleton />}>
          <FeaturedSection />
        </Suspense>

        {/* New in Market */}
        <PropertyGrid initialProperties={initialProperties} totalCount={totalCount} />
      </main>

      <Footer />
    </div>
  )
}
