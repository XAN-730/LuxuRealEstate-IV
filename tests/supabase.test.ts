import { describe, it, expect, vi } from 'vitest'
import { createClient } from '../lib/supabase/client'
import { createClient as createServerClient } from '../lib/supabase/server'

vi.mock('next/headers', () => ({
  cookies: vi.fn(() => ({
    getAll: vi.fn(() => []),
    set: vi.fn(),
  })),
}))

describe('Supabase Client', () => {
  it('should export a client-side createClient function', () => {
    expect(createClient).toBeDefined()
    const client = createClient()
    expect(client).toBeDefined()
  })

  it('should export a server-side createClient function', async () => {
    expect(createServerClient).toBeDefined()
    const client = await createServerClient()
    expect(client).toBeDefined()
  })
})
