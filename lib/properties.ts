import { SupabaseClient } from '@supabase/supabase-js'
import { createClient as createBrowserClient } from './supabase/client'
import { Property, PropertyStatus, PropertyCategory } from './types'

function mapDbToProperty(dbProp: any): Property {
  // Determine status from tags or fallback
  const status = (dbProp.tags && dbProp.tags.length > 0) 
    ? (dbProp.tags.filter((t: string) => t !== 'Featured')[0] as PropertyStatus)
    : (dbProp.type === 'rent' ? 'For Rent' : 'For Sale') as PropertyStatus

  const isFeatured = dbProp.is_featured || dbProp.tags?.includes('Featured')

  return {
    id: dbProp.id,
    title: dbProp.title,
    slug: dbProp.slug,
    location: `${dbProp.city || ''}, ${dbProp.state || ''}`.trim().replace(/, $/, '').replace(/^, /, ''),
    price: dbProp.price,
    pricePerMonth: dbProp.type === 'rent' ? dbProp.price : undefined,
    beds: dbProp.beds,
    baths: dbProp.baths,
    area: dbProp.sqm,
    images: dbProp.images || [],
    status: status,
    category: dbProp.category as PropertyCategory,
    description: dbProp.description || '',
    isFeatured: isFeatured
  }
}

export async function getProperties(client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching properties:', error)
    return []
  }

  return data.map(mapDbToProperty)
}

export async function getPaginatedProperties(client?: SupabaseClient, pageOrFrom: number = 1, limitOrTo: number = 8, type?: 'sale' | 'rent') {
  const supabase = client || createBrowserClient()
  
  let from, to;
  // If only 2 arguments are passed and the second one is large, it's likely a range
  if (pageOrFrom === 0 && limitOrTo === 7) {
    from = 0;
    to = 7;
  } else {
    from = (pageOrFrom - 1) * limitOrTo
    to = from + limitOrTo - 1
  }

  let query = supabase
    .from('properties')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })

  if (type) {
    query = query.eq('type', type)
  }

  const { data, error, count } = await query.range(from, to)

  if (error) {
    console.error('Error fetching paginated properties:', error)
    return { data: [], total: 0 }
  }

  return { 
    data: data.map(mapDbToProperty),
    total: count || 0
  }
}

export async function getPropertyBySlug(slug: string, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) {
    console.error(`Error fetching property by slug ${slug}:`, error)
    return null
  }

  return mapDbToProperty(data)
}

export async function getFeaturedProperties(client?: SupabaseClient, limit: number = 4) {
  const supabase = client || createBrowserClient()
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('is_featured', true)
    .limit(limit)

  if (error) {
    console.error('Error fetching featured properties:', error)
    return []
  }

  return data.map(mapDbToProperty)
}

export async function getRandomFeaturedProperties(client?: SupabaseClient, count: number = 2) {
  const supabase = client || createBrowserClient()
  
  // We fetch only IDs of all featured properties first to minimize data transfer
  const { data: allFeatured, error: fetchError } = await supabase
    .from('properties')
    .select('id')
    .eq('is_featured', true)

  if (fetchError || !allFeatured || allFeatured.length === 0) {
    console.error('Error fetching featured IDs:', fetchError)
    return []
  }

  // Shuffle IDs and pick 'count' random ones
  const randomIds = allFeatured
    .sort(() => 0.5 - Math.random())
    .slice(0, count)
    .map(p => p.id)

  // Fetch the full data for only those random IDs
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .in('id', randomIds)

  if (error || !data) {
    console.error('Error fetching random featured properties:', error)
    return []
  }

  return data.map(mapDbToProperty)
}
