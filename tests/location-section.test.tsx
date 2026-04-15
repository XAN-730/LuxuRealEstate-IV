import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { LocationSection } from '../components/admin/property-form/location-section'
import { Form } from '../components/ui/form'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { propertyFormSchema } from '../lib/validations/property'
import React from 'react'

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
      <LocationSection />
    </Form>
  )
}

describe('LocationSection', () => {
  it('renders the address field', () => {
    render(<TestFormWrapper />)
    
    expect(screen.getByText('Location')).toBeDefined()
    expect(screen.getByLabelText(/Property Address/i)).toBeDefined()
  })

  it('renders a map placeholder', () => {
    render(<TestFormWrapper />)
    
    expect(screen.getByText(/Map Placeholder/i)).toBeDefined()
  })
})
