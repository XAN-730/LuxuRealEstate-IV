import { notFound, redirect } from "next/navigation"
import { getPropertyBySlug } from "@/lib/properties"
import { createClient } from "@/lib/supabase/server"
import { SchedulingForm } from "./components/scheduling-form"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface SchedulePageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function SchedulePage({ params }: SchedulePageProps) {
  const { slug } = await params
  const supabase = await createClient()
  
  // Check authentication
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect(`/login?returnTo=/properties/${slug}/schedule`)
  }

  let property;

  // 1. Handle mock data first for consistency
  if (slug === 'luxury-penthouse' || slug === 'modern-villa') {
    property = {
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
      ],
      status: 'For Sale',
      category: 'Penthouse',
      description: 'Experience modern luxury in this architecturally stunning home.',
      amenities: ['Smart Home System', 'Swimming Pool'],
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
  } else {
    // 2. Otherwise try the database
    property = await getPropertyBySlug(slug, supabase)
  }

  if (!property) {
    notFound()
  }

  // Fallback if property has no agent assigned in DB
  if (!property.agent) {
    property.agent = {
      id: '00000000-0000-0000-0000-000000000001',
      full_name: 'Sarah Jenkins',
      email: 'sarah.j@luxe.com',
      avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1374&auto=format&fit=crop',
      role: 'Agent',
      status: 'Active',
      properties_assigned: 12,
      sales_ytd: 5400000,
      created_at: new Date().toISOString()
    }
  }

  return (
    <div className="container max-w-5xl py-10 px-4 md:px-6">
      <div className="mb-8">
        <Link href={`/properties/${slug}`} className="inline-block mb-4">
          <Button variant="ghost" size="sm" className="-ml-2 flex items-center gap-2">
            <ChevronLeft className="h-4 w-4" />
            Back to Property
          </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Schedule a Viewing</h1>
        <p className="text-muted-foreground mt-2">
          Fill out the form below to book an appointment with our agent.
        </p>
      </div>

      <SchedulingForm property={property} />
    </div>
  )
}
