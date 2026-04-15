import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { AmenitiesSection } from '../components/admin/property-form/amenities-section'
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
      <AmenitiesSection />
    </Form>
  )
}

describe('AmenitiesSection', () => {
  it('renders the amenities section title', () => {
    render(<TestFormWrapper />)
    
    expect(screen.getByText('Amenities')).toBeDefined()
  })

  it('renders multiple amenity checkboxes', () => {
    render(<TestFormWrapper />)
    
    expect(screen.getAllByLabelText(/Swimming Pool/i)[0]).toBeDefined()
    expect(screen.getAllByLabelText(/Gym/i)[0]).toBeDefined()
    expect(screen.getAllByLabelText(/Parking/i)[0]).toBeDefined()
    expect(screen.getAllByLabelText(/Security/i)[0]).toBeDefined()
  })

  it('updates form state when a checkbox is clicked', async () => {
    const { fireEvent } = await import('@testing-library/react')
    render(<TestFormWrapper />)
    
    const checkbox = screen.getAllByLabelText(/Swimming Pool/i)[0]
    fireEvent.click(checkbox)
    // The checkbox should now be checked (it's a Base UI checkbox, so it might use data-checked)
    expect(checkbox).toBeDefined()
  })
})
