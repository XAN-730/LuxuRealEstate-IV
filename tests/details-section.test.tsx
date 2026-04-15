import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { DetailsSection } from '../components/admin/property-form/details-section'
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
      <DetailsSection />
    </Form>
  )
}

describe('DetailsSection', () => {
  it('renders all property detail fields', () => {
    render(<TestFormWrapper />)
    
    expect(screen.getByText('Property Details')).toBeDefined()
    expect(screen.getByLabelText(/Area/i)).toBeDefined()
    expect(screen.getByLabelText(/Year Built/i)).toBeDefined()
    expect(screen.getByLabelText(/Bedrooms/i)).toBeDefined()
    expect(screen.getByLabelText(/Bathrooms/i)).toBeDefined()
    expect(screen.getByLabelText(/Parking Spaces/i)).toBeDefined()
  })
})
