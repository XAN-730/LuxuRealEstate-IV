import { describe, it, expect } from 'vitest'
import { createClient } from '../lib/supabase/client'

describe('RLS Policies', () => {
  it('should only show non-draft properties to public users', async () => {
    const supabase = createClient()
    
    // We expect this to only return properties where is_draft = false
    const { data, error } = await supabase
      .from('properties')
      .select('id, title, is_draft')

    expect(error).toBeNull()
    if (data && data.length > 0) {
      data.forEach(p => {
        expect(p.is_draft).toBe(false)
      })
    }
  })
})
