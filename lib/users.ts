import { SupabaseClient } from '@supabase/supabase-js'
import { createClient as createBrowserClient } from './supabase/client'
import { UserProfile, UserFilters, UserRole } from './user-types'

export async function getUsers(filters: UserFilters, client?: SupabaseClient) {
  // If no client is provided, we assume we're in the browser or use the browser-compatible client
  // which works on the server for non-auth requests too.
  const supabase = client || createBrowserClient()

  const { search, role, page, pageSize } = filters
  const from = (page - 1) * pageSize
  const to = from + pageSize - 1

  let query = supabase
    .from('profiles')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })

  if (search) {
    query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`)
  }

  if (role && role !== 'All') {
    query = query.eq('role', role)
  }

  const { data, error, count } = await query.range(from, to)

  if (error) {
    console.error('Error fetching users:', error)
    return { data: [], total: 0 }
  }

  return { 
    data: (data as any[]).map(d => ({
      ...d,
      sales_ytd: Number(d.sales_ytd),
      properties_assigned: Number(d.properties_assigned)
    })) as UserProfile[], 
    total: count || 0 
  }
}

export async function updateUserRole(userId: string, newRole: UserRole, client?: SupabaseClient) {
  const supabase = client || createBrowserClient()
  
  const { data, error } = await supabase
    .from('profiles')
    .update({ 
      role: newRole, 
      updated_at: new Date().toISOString() 
    })
    .eq('id', userId)
    .select()
    .single()

  if (error) {
    console.error('Error updating user role:', error)
    return { data: null, error }
  }

  return { data: data as UserProfile, error: null }
}
