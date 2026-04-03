import { describe, it, expect } from 'vitest'

describe('Environment Variables', () => {
  it('should have NEXT_PUBLIC_SUPABASE_URL defined', () => {
    expect(process.env.NEXT_PUBLIC_SUPABASE_URL).toBeDefined()
    expect(process.env.NEXT_PUBLIC_SUPABASE_URL).toMatch(/^https:\/\/.+/)
  })

  it('should have NEXT_PUBLIC_SUPABASE_ANON_KEY defined', () => {
    expect(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY).toBeDefined()
    expect(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY).not.toBe('')
  })
})
