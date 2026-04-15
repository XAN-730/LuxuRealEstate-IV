import { describe, it, expect } from 'vitest'
import { createClient } from '../lib/supabase/client'

describe('Supabase Storage', () => {
  it('should be able to access the properties bucket', async () => {
    const supabase = createClient()
    
    // We try to list files in the bucket (should work even if empty)
    const { data, error } = await supabase.storage.from('properties').list()

    if (error) {
       console.log('Error listing bucket contents:', error.message)
    }

    // If bucket doesn't exist, we expect a 404 or specific error
    expect(error).toBeNull()
    expect(data).toBeDefined()
  })
})
