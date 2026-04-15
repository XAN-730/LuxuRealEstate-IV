import { SupabaseClient } from '@supabase/supabase-js'
import { createClient as createBrowserClient } from './supabase/client'
import { Property, PropertyStatus, PropertyCategory, PropertyInput, ManagementStatus, PropertyFilters } from './types'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapDbToProperty(dbProp: any): Property {
  // Determine status from tags or fallback
  const status = (dbProp.tags && dbProp.tags.length > 0) 
    ? (dbProp.tags.filter((t: string) => t !== 'Featured')[0] as PropertyStatus)
    : (dbProp.type === 'rent' ? 'For Rent' : 'For Sale') as PropertyStatus

  const isFeatured = dbProp.is_featured || dbProp.tags?.includes('Featured')

  return {
    id: dbProp.id,
    title: dbProp.title,
    slug: dbProp.slug,
    address: dbProp.address || '',
    city: dbProp.city,
    state: dbProp.state,
    location: dbProp.address || `${dbProp.city || ''}, ${dbProp.state || ''}`.trim().replace(/, $/, '').replace(/^, /, ''),
    price: dbProp.price,
    oldPrice: dbProp.old_price,
    pricePerMonth: dbProp.type === 'rent' ? dbProp.price : undefined,
    beds: dbProp.beds,
    baths: dbProp.baths,
    area: dbProp.sqm,
    images: dbProp.images || [],
    status: status,
    category: dbProp.category as PropertyCategory,
    managementStatus: (dbProp.management_status as ManagementStatus) || 'Active',
    description: dbProp.description || '',
    garage: dbProp.garage,
    yearBuilt: dbProp.year_built,
    amenities: dbProp.amenities || [],
    isFeatured: isFeatured,
    isDraft: dbProp.is_draft,
    createdAt: dbProp.created_at,
    agent: dbProp.profiles ? {
      id: dbProp.profiles.id,
      full_name: dbProp.profiles.full_name,
      email: dbProp.profiles.email,
      avatar_url: dbProp.profiles.avatar_url,
      role: dbProp.profiles.role,
      status: dbProp.profiles.status,
      properties_assigned: dbProp.profiles.properties_assigned,
      sales_ytd: Number(dbProp.profiles.sales_ytd),
      created_at: dbProp.profiles.created_at
    } : undefined
  }
}

export async function getProperties(client?: SupabaseClient) {
  const supabase = client || createBrowserClient()

  const { data, error } = await supabase
    .from('properties')
    .select('*, profiles(*)')
    .order('created_at', { ascending: false })
    .order('id', { ascending: true })

  if (error) {
    // If relationship doesn't exist (PGRST200) or RLS error, try basic select
    if (error.code === 'PGRST200' || error.code === '42501') {
      const { data: basicData, error: basicError } = await supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false })
    .order('id', { ascending: true })
      
      if (basicError) {
        console.error('Error fetching properties (basic):', basicError)
        return []
      }
      
      // Map to properties and try to populate agents manually for each
      const properties = basicData.map(mapDbToProperty)
      
      // This might be inefficient for many properties, but it's a fallback
      // For a better implementation, we'd fetch all relevant profiles in one go
      const agentIds = basicData.map((p: any) => p.agent_id).filter(Boolean)
      if (agentIds.length > 0) {
        const { data: profiles } = await supabase
          .from('profiles')
          .select('*')
          .in('id', agentIds)
        
        if (profiles) {
          properties.forEach((p, idx) => {
            const agentId = basicData[idx].agent_id
            const profile = profiles.find((prof: any) => prof.id === agentId)
            if (profile) {
              p.agent = {
                id: profile.id,
                full_name: profile.full_name,
                email: profile.email,
                avatar_url: profile.avatar_url,
                role: profile.role,
                status: profile.status,
                properties_assigned: profile.properties_assigned,
                sales_ytd: Number(profile.sales_ytd),
                created_at: profile.created_at
              }
            }
          })
        }
      }
      
      return properties
    }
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
    .select('*, profiles(*)', { count: 'exact' })
    .order('created_at', { ascending: false })
    .order('id', { ascending: true })

  if (type) {
    query = query.eq('type', type)
  }

  const { data, error, count } = await query.range(from, to)

  if (error) {
    // Fallback for PGRST200, 42501 (RLS) or PGRST303 (JWT expired)
    if (error.code === 'PGRST200' || error.code === '42501' || error.code === 'PGRST303') {
      console.warn(`Fallback triggered for getPaginatedProperties: ${error.code}`)
      let basicQuery = supabase
        .from('properties')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
    .order('id', { ascending: true })

      if (type) {
        basicQuery = basicQuery.eq('type', type)
      }

      const { data: basicData, error: basicError, count: basicCount } = await basicQuery.range(from, to)

      if (basicError) {
        // If it still fails with JWT expired, there's nothing we can do but return empty
        console.error('Error fetching paginated properties (basic):', basicError)
        return { data: [], total: 0 }
      }

      const properties = basicData.map(mapDbToProperty)
      const agentIds = basicData.map((p: any) => p.agent_id).filter(Boolean)
      
      if (agentIds.length > 0) {
        const { data: profiles } = await supabase
          .from('profiles')
          .select('*')
          .in('id', agentIds)
        
        if (profiles) {
          properties.forEach((p, idx) => {
            const agentId = basicData[idx].agent_id
            const profile = profiles.find((prof: any) => prof.id === agentId)
            if (profile) {
              p.agent = {
                id: profile.id,
                full_name: profile.full_name,
                email: profile.email,
                avatar_url: profile.avatar_url,
                role: profile.role,
                status: profile.status,
                properties_assigned: profile.properties_assigned,
                sales_ytd: Number(profile.sales_ytd),
                created_at: profile.created_at
              }
            }
          })
        }
      }

      return {
        data: properties,
        total: basicCount || 0
      }
    }
    console.error('Error fetching paginated properties:', JSON.stringify(error, null, 2))
    return { data: [], total: 0 }
  }

  return { 
    data: data.map(mapDbToProperty),
    total: count || 0
  }
}

export async function getPropertyBySlug(slug: string, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  
  // Try with join first
  const { data, error } = await supabase
    .from('properties')
    .select('*, profiles(*)')
    .eq('slug', slug)
    .single()

  if (error) {
    // If relationship doesn't exist (PGRST200) or RLS error, try basic select
    if (error.code === 'PGRST200' || error.code === '42501') {
      const { data: basicData, error: basicError } = await supabase
        .from('properties')
        .select('*')
        .eq('slug', slug)
        .single()
      
      if (basicError) return null
      
      const property = mapDbToProperty(basicData)
      
      // If agent_id is present but profile wasn't joined, try to fetch it manually
      if (basicData.agent_id && !property.agent) {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', basicData.agent_id)
          .single()
        
        if (profileData) {
          property.agent = {
            id: profileData.id,
            full_name: profileData.full_name,
            email: profileData.email,
            avatar_url: profileData.avatar_url,
            role: profileData.role,
            status: profileData.status,
            properties_assigned: profileData.properties_assigned,
            sales_ytd: Number(profileData.sales_ytd),
            created_at: profileData.created_at
          }
        }
      }
      
      return property
    }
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
  let { data: allFeatured, error: fetchError } = await supabase
    .from('properties')
    .select('id')
    .eq('is_featured', true)

  // Handle JWT expiration
  if (fetchError && fetchError.code === 'PGRST303') {
    console.warn('JWT expired in getRandomFeaturedProperties, attempting to refresh...')
    await supabase.auth.getUser() // This refreshes the session
    const { data: retryData, error: retryError } = await supabase
      .from('properties')
      .select('id')
      .eq('is_featured', true)
    allFeatured = retryData
    fetchError = retryError
  }

  if (fetchError) {
    console.error('Error fetching featured IDs:', fetchError)
    return []
  }

  if (!allFeatured || allFeatured.length === 0) {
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

function parseLocationFromAddress(address: string) {
  const parts = address.split(',').map(p => p.trim())
  let city = ''
  let state = ''

  if (parts.length >= 2) {
    city = parts[parts.length - 2]
    const statePart = parts[parts.length - 1]
    // Try to get just the state code/name, removing zip code if present
    state = statePart.split(' ')[0]
  }

  return { city, state }
}

export async function createProperty(input: PropertyInput, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  
  const { city: parsedCity, state: parsedState } = parseLocationFromAddress(input.address)
  
  // Map input to DB schema
  const dbData = {
    title: input.title,
    price: input.price,
    beds: input.beds,
    baths: input.baths,
    sqm: input.area,
    garage: input.garage,
    year_built: input.yearBuilt,
    images: input.images,
    category: input.category,
    management_status: input.managementStatus || 'Active',
    description: input.description,
    amenities: input.amenities,
    is_featured: input.isFeatured,
    is_draft: input.isDraft,
    agent_id: (input as any).agentId || null,
    type: input.status === 'For Rent' ? 'rent' : 'sale',
    address: input.address,
    city: input.city || parsedCity,
    state: input.state || parsedState
  }

  const { data, error } = await supabase
    .from('properties')
    .insert(dbData)
    .select()
    .single()

  if (error) {
    console.error('Error creating property:', error)
    return { data: null, error }
  }

  return { data: mapDbToProperty(data), error: null }
}

export async function getAgentProperties(agentId: string, page: number = 1, limit: number = 5, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  const from = (page - 1) * limit
  const to = from + limit - 1

  const { data, error, count } = await supabase
    .from('properties')
    .select('*', { count: 'exact' })
    .eq('agent_id', agentId)
    .order('created_at', { ascending: false })
    .order('id', { ascending: true })
    .range(from, to)

  if (error) {
    console.error('Error fetching agent properties:', error)
    return { data: [], total: 0 }
  }

  return { 
    data: data.map(mapDbToProperty),
    total: count || 0
  }
}

export async function getAgentPropertiesStats(agentId: string, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  
  const { data, error } = await supabase
    .from('properties')
    .select('management_status')
    .eq('agent_id', agentId)

  if (error) {
    console.error('Error fetching agent stats:', error)
    return { total: 0, active: 0, pending: 0 }
  }

  return {
    total: data.length,
    active: data.filter(p => p.management_status === 'Active').length,
    pending: data.filter(p => p.management_status === 'Pending').length
  }
}

export async function deleteProperty(id: string, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  
  const { error } = await supabase
    .from('properties')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting property:', error)
    return { success: false, error }
  }

  return { success: true }
}

export async function getFilteredProperties(filters: PropertyFilters, page: number = 1, limit: number = 8, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  const from = (page - 1) * limit
  const to = from + limit - 1

  let query = supabase
    .from('properties')
    .select('*, profiles(*)', { count: 'exact' })

  query = applyFilters(query, filters)
  
  const { data, error, count } = await query
    .order('created_at', { ascending: false })
    .order('id', { ascending: true })
    .range(from, to)

  if (error) {
    // Fallback for PGRST200, 42501 or PGRST303 during join
    if (error.code === 'PGRST200' || error.code === '42501' || error.code === 'PGRST303') {
      console.warn(`Fallback triggered for getFilteredProperties: ${error.code}`)
      let basicQuery = supabase
        .from('properties')
        .select('*', { count: 'exact' })
      
      basicQuery = applyFilters(basicQuery, filters)
      
      const { data: basicData, error: basicError, count: basicCount } = await basicQuery
        .order('created_at', { ascending: false })
    .order('id', { ascending: true })
        .range(from, to)
      
      if (basicError) {
        console.error('Error fetching filtered properties (basic):', basicError)
        return { data: [], total: 0 }
      }

      const properties = basicData.map(mapDbToProperty)
      const agentIds = basicData.map((p: any) => p.agent_id).filter(Boolean)
      
      if (agentIds.length > 0) {
        const { data: profiles } = await supabase
          .from('profiles')
          .select('*')
          .in('id', agentIds)
        
        if (profiles) {
          properties.forEach((p, idx) => {
            const agentId = basicData[idx].agent_id
            const profile = profiles.find((prof: any) => prof.id === agentId)
            if (profile) {
              p.agent = {
                id: profile.id,
                full_name: profile.full_name,
                email: profile.email,
                avatar_url: profile.avatar_url,
                role: profile.role,
                status: profile.status,
                properties_assigned: profile.properties_assigned,
                sales_ytd: Number(profile.sales_ytd),
                created_at: profile.created_at
              }
            }
          })
        }
      }

      return {
        data: properties,
        total: basicCount || 0
      }
    }
    console.error('Error fetching filtered properties:', error)
    return { data: [], total: 0 }
  }

  return { 
    data: data.map(mapDbToProperty),
    total: count || 0
  }
}

export async function getPropertiesCount(filters: PropertyFilters, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  
  let query = supabase
    .from('properties')
    .select('id', { count: 'exact', head: true })

  query = applyFilters(query, filters)

  const { count, error } = await query

  if (error) {
    console.error('Error fetching properties count:', error)
    return 0
  }

  return count || 0
}

function applyFilters(query: any, filters: PropertyFilters) {
  let q = query

  if (filters.location) {
    q = q.or(`address.ilike.%${filters.location}%,city.ilike.%${filters.location}%,state.ilike.%${filters.location}%`)
  }

  if (filters.minPrice !== undefined) {
    q = q.gte('price', filters.minPrice)
  }

  if (filters.maxPrice !== undefined) {
    q = q.lte('price', filters.maxPrice)
  }

  if (filters.category && filters.category !== 'Any Type') {
    q = q.eq('category', filters.category)
  }

  if (filters.beds !== undefined && filters.beds > 0) {
    q = q.gte('beds', filters.beds)
  }

  if (filters.baths !== undefined && filters.baths > 0) {
    q = q.gte('baths', filters.baths)
  }

  if (filters.amenities && filters.amenities.length > 0) {
    // Using contains operator for array
    q = q.contains('amenities', filters.amenities)
  }

  if (filters.status && filters.status !== 'all') {
    const type = filters.status === 'For Rent' ? 'rent' : 'sale'
    q = q.eq('type', type)
  }

  return q
}
