import { describe, it, expect } from 'vitest'
import { createClient } from '../lib/supabase/client'

describe('New Schema Fields', () => {
  it('should have year_built and is_draft columns in properties table', async () => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('properties')
      .select('year_built, is_draft')
      .limit(1)

    // This should fail initially because these columns do not exist.
    if (error) {
      console.log('Expected error (Red Phase):', error.message)
    }
    
    expect(error).toBeNull()
    expect(data).toBeDefined()
  })
})
