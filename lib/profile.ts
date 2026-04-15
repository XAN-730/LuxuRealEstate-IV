import { SupabaseClient } from '@supabase/supabase-js'
import { createClient as createBrowserClient } from './supabase/client'
import { UserProfile, UserPreferences } from './user-types'

export interface ProfileCounters {
  saved: number;
  visits: number;
  sold: number;
}

export interface FullProfileData {
  profile: UserProfile;
  preferences: UserPreferences;
  counters: ProfileCounters;
}

export async function getProfileData(userId: string, client?: SupabaseClient): Promise<FullProfileData | null> {
  const supabase = client || createBrowserClient()

  // 1. Fetch Profile
  let { data: profileData, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  // Handle JWT expiration by attempting to refresh
  if (profileError && profileError.code === 'PGRST303') {
    console.warn('JWT expired in getProfileData, attempting to refresh...')
    const { data: { user: refreshedUser } } = await supabase.auth.getUser()
    if (refreshedUser) {
      // Retry once after refresh
      const { data: retriedData, error: retriedError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()
      
      profileData = retriedData
      profileError = retriedError
    }
  }

  if (profileError && profileError.code === 'PGRST116') {
    // Profile doesn't exist by ID, check if it exists by EMAIL
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      const { data: existingByEmail } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', user.email)
        .maybeSingle()

      if (existingByEmail) {
        // If it exists by email but different ID, update the ID to match auth.uid()
        // This handles cases where seed data used a different UUID
        const { data: updatedProfile, error: updateIdError } = await supabase
          .from('profiles')
          .update({ id: userId })
          .eq('email', user.email)
          .select()
          .single()
        
        if (!updateIdError) {
          profileData = updatedProfile
          profileError = null
        } else {
          console.error('Error syncing profile ID:', updateIdError.message)
          return null
        }
      } else {
        // Truly new profile, create it
        const { data: newProfile, error: createError } = await supabase
          .from('profiles')
          .insert({
            id: userId,
            full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'New User',
            email: user.email || '',
            avatar_url: user.user_metadata?.avatar_url || ''
          })
          .select()
          .single()
        
        if (!createError) {
          profileData = newProfile
          profileError = null
        } else {
          // Log as strings to ensure visibility
          console.error('FAILED TO CREATE PROFILE:', createError.message, createError.code, createError.details)
          return null
        }
      }
    }
  }

  if (profileError || !profileData) {
    console.error('Error fetching profile detail:', JSON.stringify(profileError, null, 2))
    return null
  }

  // 2. Fetch or initialize Preferences
  let { data: preferencesData, error: preferencesError } = await supabase
    .from('user_preferences')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (preferencesError && preferencesError.code === 'PGRST116') {
    // Preferences don't exist yet, create default
    const { data: newData, error: createError } = await supabase
      .from('user_preferences')
      .insert({ user_id: userId })
      .select()
      .single()
    
    if (!createError) {
      preferencesData = newData
    }
  }

  // 3. Fetch Counters
  // Saved properties count
  const { count: savedCount } = await supabase
    .from('saved_properties')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)

  // Visits count
  const { count: visitsCount } = await supabase
    .from('visits')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)

  // Sold count (if agent/broker)
  let soldCount = 0
  if (profileData.role === 'Agent' || profileData.role === 'Broker' || profileData.role === 'Administrator') {
    const { count } = await supabase
      .from('properties')
      .select('*', { count: 'exact', head: true })
      .eq('agent_id', userId)
      .eq('management_status', 'Sold')
    soldCount = count || 0
  }

  return {
    profile: {
      ...profileData,
      sales_ytd: Number(profileData.sales_ytd),
      properties_assigned: Number(profileData.properties_assigned)
    } as UserProfile,
    preferences: (preferencesData || {
      user_id: userId,
      new_property_alerts: true,
      visit_reminders: true,
      marketing_emails: false
    }) as UserPreferences,
    counters: {
      saved: savedCount || 0,
      visits: visitsCount || 0,
      sold: soldCount
    }
  }
}

export async function updateProfileAvatar(userId: string, avatarUrl: string, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  
  const { error } = await supabase
    .from('profiles')
    .update({ avatar_url: avatarUrl, updated_at: new Date().toISOString() })
    .eq('id', userId)

  return { success: !error, error }
}

export async function updateUserPreferences(userId: string, preferences: Partial<UserPreferences>, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  
  const { error } = await supabase
    .from('user_preferences')
    .update({ ...preferences, updated_at: new Date().toISOString() })
    .eq('user_id', userId)

  return { success: !error, error }
}
