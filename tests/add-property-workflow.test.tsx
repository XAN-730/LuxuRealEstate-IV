import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { AddPropertyForm } from '../components/admin/property-form'
import { createProperty } from '../lib/properties'
import { useRouter } from 'next/navigation'
import React from 'react'

// Mock dependencies
vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    refresh: vi.fn(),
    back: vi.fn(),
  })),
}))

vi.mock('../lib/properties', () => ({
  createProperty: vi.fn(),
}))

vi.mock('../lib/supabase/client', () => ({
  createClient: vi.fn(() => ({
    storage: {
      from: vi.fn(() => ({
        upload: vi.fn(),
        getPublicUrl: vi.fn(() => ({ data: { publicUrl: 'test-url' } })),
      })),
    },
  })),
}))

// Mock RichTextDescription since it uses TipTap which might be complex to test here
vi.mock('../components/admin/property-form/rich-text-description', () => ({
  RichTextDescription: () => <div data-testid="rich-text-editor" />
}))

describe('AddPropertyForm Workflow', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders all sections of the form', () => {
    render(<AddPropertyForm />)
    
    expect(screen.getByText(/Basic Information/i)).toBeDefined()
    expect(screen.getByText(/Property Details/i)).toBeDefined()
    expect(screen.getByText(/Location/i)).toBeDefined()
    expect(screen.getByText(/Amenities/i)).toBeDefined()
    expect(screen.getByText(/Property Images/i)).toBeDefined()
    expect(screen.getByText(/Publish Property/i)).toBeDefined()
    expect(screen.getByText(/Save as Draft/i)).toBeDefined()
  })

  it('submits the form as a draft when "Save as Draft" is clicked', async () => {
    const mockPush = vi.fn()
    vi.mocked(useRouter).mockReturnValue({ push: mockPush, refresh: vi.fn(), back: vi.fn() } as any)
    vi.mocked(createProperty).mockResolvedValue({ data: { id: '1' }, error: null } as any)

    render(<AddPropertyForm />)
    
    // Fill in required fields
    fireEvent.change(screen.getByLabelText(/Property Title/i), { target: { value: 'Test Property' } })
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: '500000' } })
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: '123 Test St' } })
    fireEvent.change(screen.getByLabelText(/Area/i), { target: { value: '150' } })
    
    // Note: description is required by schema, but we mocked RichTextDescription.
    // Let's ensure the form is valid enough for submission or bypass validation in mock if needed.
    // For TDD purposes, let's assume valid enough or fix default values.

    const saveDraftButton = screen.getByText(/Save as Draft/i)
    fireEvent.click(saveDraftButton)

    await waitFor(() => {
      expect(createProperty).toHaveBeenCalled()
      // Check that it was sent as draft
      const calls = vi.mocked(createProperty).mock.calls
      expect(calls[0][0].isDraft).toBe(true)
    })
  })

  it('submits the form as published when "Publish Property" is clicked', async () => {
    vi.mocked(createProperty).mockResolvedValue({ data: { id: '1' }, error: null } as any)

    render(<AddPropertyForm />)
    
    fireEvent.change(screen.getByLabelText(/Property Title/i), { target: { value: 'Test Property' } })
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: '500000' } })
    fireEvent.change(screen.getByLabelText(/Address/i), { target: { value: '123 Test St' } })
    fireEvent.change(screen.getByLabelText(/Area/i), { target: { value: '150' } })

    const publishButton = screen.getByText(/Publish Property/i)
    fireEvent.click(publishButton)

    await waitFor(() => {
      expect(createProperty).toHaveBeenCalled()
      const calls = vi.mocked(createProperty).mock.calls
      expect(calls[0][0].isDraft).toBe(false)
    })
  })
})
