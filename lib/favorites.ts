import { SupabaseClient } from '@supabase/supabase-js'
import { createClient as createBrowserClient } from './supabase/client'
import { Property } from './types'
import { mapDbToProperty } from './properties'

export interface FavoriteProperty extends Property {
  savedAt: string;
}

/**
 * Fetches all saved properties for a specific user.
 * Performs a join between saved_properties and properties tables.
 */
export async function getFavorites(userId: string, client?: SupabaseClient): Promise<FavoriteProperty[]> {
  const supabase = client || createBrowserClient()

  const { data, error } = await supabase
    .from('saved_properties')
    .select(`
      created_at,
      properties (*)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching favorites:', error)
    return []
  }

  return (data as any[]).map(item => ({
    ...mapDbToProperty(item.properties),
    savedAt: item.created_at
  }))
}

/**
 * Toggles the favorite status of a property for a user.
 * If it exists, removes it. If not, adds it.
 */
export async function toggleFavorite(
  userId: string, 
  propertyId: string, 
  isCurrentlyFavorite: boolean,
  client?: SupabaseClient
) {
  const supabase = client || createBrowserClient()

  if (isCurrentlyFavorite) {
    // Remove from favorites
    const { error } = await supabase
      .from('saved_properties')
      .delete()
      .eq('user_id', userId)
      .eq('property_id', propertyId)

    if (error) {
      console.error('Error removing favorite:', error)
      return { success: false, error }
    }
    return { success: true, action: 'removed' as const }
  } else {
    // Add to favorites
    const { error } = await supabase
      .from('saved_properties')
      .insert({
        user_id: userId,
        property_id: propertyId
      })

    if (error) {
      console.error('Error adding favorite:', error)
      return { success: false, error }
    }
    return { success: true, action: 'added' as const }
  }
}

/**
 * Checks if a specific property is favorited by a user.
 */
export async function isPropertyFavorite(userId: string, propertyId: string, client?: SupabaseClient): Promise<boolean> {
  const supabase = client || createBrowserClient()

  const { data, error } = await supabase
    .from('saved_properties')
    .select('id')
    .eq('user_id', userId)
    .eq('property_id', propertyId)
    .single()

  if (error && error.code !== 'PGRST116') { // PGRST116 is code for "no rows returned"
    console.error('Error checking favorite status:', error)
    return false
  }

  return !!data
}
