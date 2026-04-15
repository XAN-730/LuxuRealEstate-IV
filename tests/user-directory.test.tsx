import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { UserDirectory } from '../components/admin/user-directory'
import { getUsers, updateUserRole } from '../lib/users'
import React from 'react'

// Mock dependencies
vi.mock('../lib/users', () => ({
  getUsers: vi.fn(),
  updateUserRole: vi.fn(),
}))

const mockUsers = [
  {
    id: '1',
    full_name: 'John Doe',
    email: 'john@example.com',
    role: 'Administrator',
    status: 'Active',
    properties_assigned: 5,
    sales_ytd: 1000000,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    full_name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'Agent',
    status: 'Away',
    properties_assigned: 3,
    sales_ytd: 500000,
    created_at: new Date().toISOString(),
  },
]

describe('UserDirectory Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(getUsers).mockResolvedValue({ data: mockUsers, total: 2 })
  })

  it('renders the directory title and headers', async () => {
    render(<UserDirectory />)
    
    expect(screen.getByText(/User Directory/i)).toBeDefined()
    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeDefined()
      expect(screen.getByText('Jane Smith')).toBeDefined()
    })
  })

  it('filters by search term', async () => {
    render(<UserDirectory />)
    
    const searchInput = screen.getByPlaceholderText(/Search by name or email/i)
    fireEvent.change(searchInput, { target: { value: 'John' } })

    await waitFor(() => {
      expect(getUsers).toHaveBeenCalledWith(expect.objectContaining({
        search: 'John'
      }))
    })
  })

  it('filters by role tab', async () => {
    render(<UserDirectory />)
    
    const agentTab = screen.getByText('Agents')
    fireEvent.click(agentTab)

    await waitFor(() => {
      expect(getUsers).toHaveBeenCalledWith(expect.objectContaining({
        role: 'Agent'
      }))
    })
  })

  it('shows empty state when no users found', async () => {
    vi.mocked(getUsers).mockResolvedValue({ data: [], total: 0 })
    render(<UserDirectory />)
    
    await waitFor(() => {
      expect(screen.getByText(/No users found/i)).toBeDefined()
    })
  })
})
