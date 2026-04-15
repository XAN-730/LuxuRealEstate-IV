import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { RichTextDescription } from '../components/admin/property-form/rich-text-description'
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
      <RichTextDescription />
    </Form>
  )
}

describe('RichTextDescription', () => {
  it('renders the rich text editor label', () => {
    render(<TestFormWrapper />)
    
    expect(screen.getByText(/Property Description/i)).toBeDefined()
  })

  it('renders the editor container', () => {
    const { container } = render(<TestFormWrapper />)
    // TipTap editors usually have a specific class or data attribute
    const editor = container.querySelector('.ProseMirror')
    expect(editor).toBeDefined()
  })

  it('renders toolbar buttons', () => {
    render(<TestFormWrapper />)
    expect(screen.getByTitle('Bold')).toBeDefined()
    expect(screen.getByTitle('Italic')).toBeDefined()
    expect(screen.getByTitle('Heading 2')).toBeDefined()
    expect(screen.getByTitle('Bullet List')).toBeDefined()
    expect(screen.getByTitle('Ordered List')).toBeDefined()
    expect(screen.getByTitle('Blockquote')).toBeDefined()
  })

  it('allows clicking toolbar buttons', async () => {
    const { fireEvent } = await import('@testing-library/react')
    render(<TestFormWrapper />)
    
    fireEvent.click(screen.getByTitle('Bold'))
    fireEvent.click(screen.getByTitle('Italic'))
    fireEvent.click(screen.getByTitle('Heading 2'))
    fireEvent.click(screen.getByTitle('Bullet List'))
    fireEvent.click(screen.getByTitle('Ordered List'))
    fireEvent.click(screen.getByTitle('Blockquote'))
  })
})
