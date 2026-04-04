import { describe, it, expect, vi, beforeEach } from 'vitest'
import { getProperties, getPropertyBySlug, getFeaturedProperties, getPaginatedProperties, getRandomFeaturedProperties } from '../lib/properties'
import { createClient } from '../lib/supabase/client'

// Mock the Supabase client
vi.mock('../lib/supabase/client', () => ({
  createClient: vi.fn()
}))

describe('Property Data Access Layer', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should fetch all properties', async () => {
    const mockData = [{ id: '1', title: 'Test', slug: 'test', tags: ['Exclusive'] }]
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      order: vi.fn().mockResolvedValue({ data: mockData, error: null })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const properties = await getProperties()
    expect(properties.length).toBe(1)
    expect(properties[0].title).toBe('Test')
  })

  it('should fetch paginated properties', async () => {
    const mockData = Array.from({ length: 8 }).map((_, i) => ({ id: `${i}`, title: `Prop ${i}`, slug: `prop-${i}` }))
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      range: vi.fn().mockResolvedValue({ data: mockData, error: null, count: 20 })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const result = await getPaginatedProperties(undefined, 1, 8)
    expect(result.data.length).toBe(8)
    expect(result.total).toBe(20)
  })

  it('should fetch paginated properties with 0-7 range', async () => {
    const mockData = Array.from({ length: 8 }).map((_, i) => ({ id: `${i}`, title: `Prop ${i}`, slug: `prop-${i}` }))
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      range: vi.fn().mockResolvedValue({ data: mockData, error: null, count: 20 })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const result = await getPaginatedProperties(undefined, 0, 7)
    expect(result.data.length).toBe(8)
    expect(mockSupabase.range).toHaveBeenCalledWith(0, 7)
  })

  it('should fetch a property by slug', async () => {
    const mockData = { id: '1', title: 'Test', slug: 'test', tags: [] }
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ data: mockData, error: null })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const property = await getPropertyBySlug('test')
    expect(property?.title).toBe('Test')
  })

  it('should fetch featured properties', async () => {
    const mockData = [{ id: '1', title: 'Featured', slug: 'feat', is_featured: true }]
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      limit: vi.fn().mockResolvedValue({ data: mockData, error: null })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const featured = await getFeaturedProperties()
    expect(featured.length).toBe(1)
    expect(featured[0].isFeatured).toBe(true)
  })

  it('should fetch random featured properties', async () => {
    const mockIds = [{ id: '1' }, { id: '2' }, { id: '3' }]
    const mockData = [
      { id: '1', title: 'F1', slug: 'f1', is_featured: true },
      { id: '2', title: 'F2', slug: 'f2', is_featured: true }
    ]
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockResolvedValue({ data: mockIds, error: null }),
      in: vi.fn().mockResolvedValue({ data: mockData, error: null })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const random = await getRandomFeaturedProperties(undefined, 2)
    expect(random.length).toBe(2)
  })

  it('should handle errors when fetching featured properties', async () => {
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      limit: vi.fn().mockResolvedValue({ data: null, error: { message: 'Error' } })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const featured = await getFeaturedProperties()
    expect(featured).toEqual([])
  })

  it('should handle errors when fetching all properties', async () => {
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      order: vi.fn().mockResolvedValue({ data: null, error: { message: 'Error' } })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const properties = await getProperties()
    expect(properties).toEqual([])
  })

  it('should handle errors when fetching paginated properties', async () => {
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      range: vi.fn().mockResolvedValue({ data: null, error: { message: 'Error' }, count: 0 })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const result = await getPaginatedProperties(undefined, 1, 8)
    expect(result.data).toEqual([])
    expect(result.total).toBe(0)
  })

  it('should handle errors when fetching property by slug', async () => {
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ data: null, error: { message: 'Error' } })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const property = await getPropertyBySlug('invalid')
    expect(property).toBeNull()
  })

  it('should handle errors when fetching random featured properties', async () => {
    const mockSupabase = {
      from: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockResolvedValue({ data: null, error: { message: 'Error' } })
    }
    vi.mocked(createClient).mockReturnValue(mockSupabase as any)

    const random = await getRandomFeaturedProperties(undefined, 2)
    expect(random).toEqual([])
  })
})
