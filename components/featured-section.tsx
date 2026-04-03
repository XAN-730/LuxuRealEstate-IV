import { Button } from "@/components/ui/button"
import { PropertyCard } from "@/components/property-card"
import { getRandomFeaturedProperties } from "@/lib/properties"
import { createClient } from "@/lib/supabase/server"

export async function FeaturedSection() {
  const supabase = await createClient()
  const featuredProperties = await getRandomFeaturedProperties(supabase, 2)

  return (
    <section className="container mx-auto px-4 py-16 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold tracking-tight mb-2">Featured Collections</h2>
          <p className="text-muted-foreground">Curated properties for the discerning eye.</p>
        </div>
        <Button variant="link" className="text-primary font-medium hover:underline flex items-center gap-1 group">
          View all <span className="transition-transform group-hover:translate-x-1">→</span>
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {featuredProperties.length > 0 ? (
          featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} variant="featured" />
          ))
        ) : (
          <div className="text-muted-foreground col-span-2 text-center py-12 bg-muted/20 rounded-xl border border-dashed">
            No featured properties available at the moment.
          </div>
        )}
      </div>
    </section>
  )
}
