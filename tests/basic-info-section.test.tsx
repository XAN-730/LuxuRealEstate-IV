import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { BasicInfoSection } from '../components/admin/property-form/basic-info-section'
import { Form } from '../components/ui/form'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { propertyFormSchema } from '../lib/validations/property'
import React from 'react'

// Mock the UI components that might use complex animations or portals
vi.mock('@/components/ui/select', async () => {
  const actual = await vi.importActual('@/components/ui/select')
  return {
    ...actual,
    // Add custom mocks if needed for testing Select behavior
  }
})

function TestFormWrapper() {
  const form = useForm({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: {
      title: '',
      price: 0,
      status: 'For Sale',
      category: 'House',
      description: '',
      address: '',
      area: 0,
      yearBuilt: 2000,
      beds: 0,
      baths: 0,
      garage: 0,
      amenities: [],
      images: [],
    },
  })

  return (
    <Form {...form}>
      <BasicInfoSection />
    </Form>
  )
}

describe('BasicInfoSection', () => {
  it('renders all basic information fields', () => {
    render(<TestFormWrapper />)
    
    expect(screen.getByText('Basic Information')).toBeDefined()
    expect(screen.getByLabelText(/Property Title/i)).toBeDefined()
    expect(screen.getByLabelText(/Price/i)).toBeDefined()
    expect(screen.getByText(/Status/i)).toBeDefined()
    expect(screen.getByText(/Property Type/i)).toBeDefined()
  })
})
