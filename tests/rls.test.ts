import { describe, it, expect } from 'vitest'
import { createClient } from '../lib/supabase/client'

describe('Row Level Security (RLS)', () => {
  it('should allow public read access', async () => {
    const supabase = createClient()
    const { error } = await supabase.from('properties').select('*').limit(1)
    expect(error).toBeNull()
  })
})
