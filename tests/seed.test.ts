import { describe, it, expect } from 'vitest'
import { createClient } from '../lib/supabase/client'

describe('Database Seeding', () => {
  it('should have properties in the database', async () => {
    const supabase = createClient()
    const { data, error } = await supabase.from('properties').select('id')
    
    expect(error).toBeNull()
    expect(data?.length).toBeGreaterThan(0)
  })

  it('should have at least 25 properties in the database', async () => {
    const supabase = createClient()
    const { data, error } = await supabase.from('properties').select('id')
    
    expect(error).toBeNull()
    expect(data?.length).toBeGreaterThanOrEqual(25)
  })

  it('should have at least 25 properties with 25 images each', async () => {
    const supabase = createClient()
    const { data, error } = await supabase.from('properties').select('title, images')
    
    expect(error).toBeNull()
    const propertiesWithEnoughImages = data?.filter(p => (p.images?.length || 0) >= 25)
    expect(propertiesWithEnoughImages?.length).toBeGreaterThanOrEqual(25)
  })
})
