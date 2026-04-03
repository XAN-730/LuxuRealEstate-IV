import { describe, it, expect } from 'vitest'
import { createClient } from '../lib/supabase/client'

describe('Slug Generation', () => {
  it('should automatically generate a slug from the title', async () => {
    const supabase = createClient()
    const timestamp = Date.now()
    const title = `Modern Villa with Ocean View ${timestamp}`
    const expectedSlug = `modern-villa-with-ocean-view-${timestamp}`
    
    // Insert a property with a null or empty slug
    const { data, error } = await supabase
      .from('properties')
      .insert({
        title,
        slug: '', // Trigger should override this if it's empty
        price: 1500000,
        type: 'sale'
      })
      .select()
      .single()
    
    if (error) {
      console.error(error)
    }
    
    expect(error).toBeNull()
    expect(data.slug).toBe(expectedSlug)
    
    // Cleanup
    if (data) {
      await supabase.from('properties').delete().eq('id', data.id)
    }
  }, 30000)
})
