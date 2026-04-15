import { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PropertyGallery } from "@/components/property-gallery"
import { PropertySidebar } from "@/components/property-sidebar"
import { PropertyDetailsContent } from "@/components/property-details-content"
import { getPropertyBySlug } from "@/lib/properties"
import { createClient } from "@/lib/supabase/server"

interface PropertyPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params
  
  // Handle mock metadata
  if (slug === 'luxury-penthouse' || slug === 'modern-villa') {
    return {
      title: 'Luxury Glass Penthouse | Luxe Estate',
      description: 'Experience modern luxury in this architecturally stunning home.',
    }
  }

  const property = await getPropertyBySlug(slug)
  if (!property) return { title: "Property Not Found" }

  return {
    title: `${property.title} | Luxe Estate`,
    description: property.description.substring(0, 160),
  }
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params

  // 1. Check for mock data FIRST to avoid unnecessary database errors during testing
  if (slug === 'luxury-penthouse' || slug === 'modern-villa') {
    const mockProperty = {
      id: 'mock-1',
      title: 'Luxury Glass Penthouse',
      slug: 'luxury-penthouse',
      price: 1250000,
      oldPrice: 1400000,
      address: '1234 Serenity Lane, Palo Alto, CA',
      beds: 4,
      baths: 3,
      area: 240,
      garage: 2,
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6199f7d009?q=80&w=1470&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1475&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1600607687940-c524774d398e?q=80&w=1470&auto=format&fit=crop'
      ],
      status: 'For Sale',
      category: 'Penthouse',
      description: 'Experience modern luxury in this architecturally stunning home located in the heart of Palo Alto. Designed with an emphasis on indoor-outdoor living, the residence features floor-to-ceiling glass walls that flood the interiors with natural light.\n\nThe open-concept kitchen is equipped with top-of-the-line appliances and custom cabinetry, perfect for culinary enthusiasts.',
      amenities: ['Smart Home System', 'Swimming Pool', 'Central Heating', 'Gym', 'Wine Cellar'],
      isFeatured: true,
      createdAt: new Date().toISOString(),
      agent: {
        id: '00000000-0000-0000-0000-000000000001',
        full_name: 'Sarah Jenkins',
        email: 'sarah.j@luxe.com',
        avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1374&auto=format&fit=crop',
        role: 'Broker',
        status: 'Active',
        properties_assigned: 12,
        sales_ytd: 5400000,
        created_at: new Date().toISOString()
      }
    } as any
    
    return renderPropertyPage(mockProperty)
  }

  // 2. If not a mock, try the database
  const supabase = await createClient()
  const property = await getPropertyBySlug(slug, supabase)

  if (!property) {
    notFound()
  }

  return renderPropertyPage(property)
}

// Helper to render the page content (to keep the main function clean)
function renderPropertyPage(property: any) {
  const isPremium = property.price > 5000000
  const isNew = new Date(property.createdAt).getTime() > new Date().getTime() - (7 * 24 * 60 * 60 * 1000)

  return (
    <div className="flex min-h-screen flex-col bg-[#EEF6F6]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* Main Visuals Area */}
          <div className="lg:col-span-8 space-y-4">
            <PropertyGallery 
              images={property.images} 
              isPremium={isPremium} 
              isNew={isNew} 
            />
          </div>

          {/* Sidebar CTA Area */}
          <div className="lg:col-span-4 relative">
            <PropertySidebar 
              price={property.price} 
              address={property.address} 
              agent={property.agent} 
              slug={property.slug}
            />
          </div>

          {/* Detailed Content Area */}
          <div className="lg:col-span-8 lg:row-start-2 -mt-4 lg:-mt-20 space-y-8">
            <PropertyDetailsContent 
              area={property.area}
              beds={property.beds}
              baths={property.baths}
              garage={property.garage}
              description={property.description}
              amenities={property.amenities || []}
              price={property.price}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
