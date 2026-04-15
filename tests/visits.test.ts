import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createVisit, getAgentAvailability, getUserVisits, isSlotAvailable } from '../lib/visits'
import { SupabaseClient } from '@supabase/supabase-js'

describe('Visits Data Access Layer', () => {
  const mockSupabase = {
    auth: {
      getUser: vi.fn(),
    },
    from: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    single: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    neq: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
  } as unknown as SupabaseClient

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should correctly determine if a slot is available', () => {
    const bookedSlots = ['10:00:00', '11:30:00']
    
    expect(isSlotAvailable(bookedSlots, '10:00')).toBe(false)
    expect(isSlotAvailable(bookedSlots, '11:00')).toBe(true)
    expect(isSlotAvailable(bookedSlots, '11:30')).toBe(false)
    expect(isSlotAvailable(bookedSlots, '09:00')).toBe(true)
  })

  it('should create a visit successfully', async () => {
    const mockUser = { id: 'user-123' }
    const visitInput = {
      propertyId: 'prop-123',
      agentId: 'agent-123',
      visitDate: '2026-04-15',
      visitTime: '10:00',
      message: 'Hello',
    }
    const mockCreatedVisit = { id: 'visit-123', ...visitInput, user_id: mockUser.id, status: 'Pending' }

    vi.mocked(mockSupabase.auth.getUser).mockResolvedValue({ data: { user: mockUser } } as any)
    vi.mocked(mockSupabase.from).mockReturnThis()
    vi.mocked(mockSupabase.insert).mockReturnThis()
    vi.mocked(mockSupabase.select).mockReturnThis()
    vi.mocked(mockSupabase.single).mockResolvedValue({ data: mockCreatedVisit, error: null } as any)

    const result = await createVisit(visitInput, mockSupabase)

    expect(result.success).toBe(true)
    expect(result.data).toEqual(mockCreatedVisit)
    expect(mockSupabase.from).toHaveBeenCalledWith('visits')
  })

  it('should fail to create a visit if user is not authenticated', async () => {
    vi.mocked(mockSupabase.auth.getUser).mockResolvedValue({ data: { user: null } } as any)

    const result = await createVisit({} as any, mockSupabase)

    expect(result.success).toBe(false)
    expect(result.error?.message).toBe('User not authenticated')
  })

  it('should fetch agent availability', async () => {
    const mockBookedSlots = [{ visit_time: '10:00' }, { visit_time: '11:00' }]
    
    vi.mocked(mockSupabase.from).mockReturnThis()
    vi.mocked(mockSupabase.select).mockReturnThis()
    vi.mocked(mockSupabase.eq).mockReturnThis()
    vi.mocked(mockSupabase.neq).mockResolvedValue({ data: mockBookedSlots, error: null } as any)

    const result = await getAgentAvailability('agent-123', '2026-04-15', mockSupabase)

    expect(result.success).toBe(true)
    expect(result.bookedSlots).toEqual(['10:00', '11:00'])
  })

  it('should fetch user visits', async () => {
    const mockUser = { id: 'user-123' }
    const mockVisits = [
      { id: 'v1', visit_date: '2026-04-15', property: { title: 'Prop 1' } },
      { id: 'v2', visit_date: '2026-04-16', property: { title: 'Prop 2' } },
    ]

    vi.mocked(mockSupabase.auth.getUser).mockResolvedValue({ data: { user: mockUser } } as any)
    vi.mocked(mockSupabase.from).mockReturnThis()
    vi.mocked(mockSupabase.select).mockReturnThis()
    vi.mocked(mockSupabase.eq).mockReturnThis()
    vi.mocked(mockSupabase.order).mockResolvedValue({ data: mockVisits, error: null } as any)

    const result = await getUserVisits(mockSupabase)

    expect(result.success).toBe(true)
    expect(result.data).toEqual(mockVisits)
  })
})
