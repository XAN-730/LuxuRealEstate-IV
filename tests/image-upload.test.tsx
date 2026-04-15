import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { ImageUpload } from '../components/admin/property-form/image-upload'
import { Form } from '../components/ui/form'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { propertyFormSchema } from '../lib/validations/property'
import React from 'react'

import { createClient } from '../lib/supabase/client'

// Mock the supabase client
vi.mock('../lib/supabase/client', () => ({
  createClient: vi.fn(() => ({
    storage: {
      from: vi.fn(() => ({
        upload: vi.fn().mockResolvedValue({ data: { path: 'test.png' }, error: null }),
        getPublicUrl: vi.fn(() => ({ data: { publicUrl: 'https://example.com/test.png' } })),
      })),
    },
  })),
}))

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
      <ImageUpload />
    </Form>
  )
}

describe('ImageUpload', () => {
  it('renders the dropzone area', () => {
    render(<TestFormWrapper />)
    
    // Check for the text in the dropzone specifically
    const dropzoneText = screen.getAllByText(/Drag & drop images/i)
    expect(dropzoneText.length).toBeGreaterThan(0)
    
    const clickToSelectText = screen.getAllByText(/or click to select/i)
    expect(clickToSelectText.length).toBeGreaterThan(0)
  })

  it('changes state when dragging over', () => {
    render(<TestFormWrapper />)
    const dropzone = screen.getAllByText(/Drag & drop images/i)[0].parentElement?.parentElement
    if (!dropzone) throw new Error('Dropzone not found')
    
    fireEvent.dragOver(dropzone)
    expect(dropzone.className).toContain('border-primary')
    
    fireEvent.dragLeave(dropzone)
    expect(dropzone.className).not.toContain('border-primary')
  })

  it('triggers file selection and upload when input changes', async () => {
    const { container } = render(<TestFormWrapper />)
    const input = container.querySelector('input[type="file"]')
    if (!input) throw new Error('File input not found')
    
    fireEvent.change(input, {
      target: {
        files: [new File(['dummy'], 'test.png', { type: 'image/png' })]
      }
    })
    
    // We expect the image to be uploaded and displayed
    // Wait for the image to appear in the DOM
    const image = await screen.findByAltText(/Property image 1/i)
    expect(image).toBeDefined()
    expect(image.getAttribute('src')).toBe('https://example.com/test.png')
  })

  it('triggers drop event and upload', async () => {
    const { container } = render(<TestFormWrapper />)
    const dropzone = screen.getAllByText(/Drag & drop images/i)[0].parentElement?.parentElement
    if (!dropzone) throw new Error('Dropzone not found')
    
    fireEvent.drop(dropzone, {
      dataTransfer: {
        files: [new File(['dummy'], 'test.png', { type: 'image/png' })]
      }
    })
    
    const image = await screen.findByAltText(/Property image 1/i)
    expect(image).toBeDefined()
  })

  it('shows error when too many files are uploaded', async () => {
    // We can't easily test toast without mocking it, but let's see if we can trigger the logic
  })
})

import { toast } from 'sonner'
vi.mock('sonner', () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}))

describe('ImageUpload with limits', () => {
  it('shows error when too many files are selected', async () => {
    render(<TestFormWrapper />)
    const { container } = render(<TestFormWrapper />)
    const input = container.querySelector('input[type="file"]')
    if (!input) throw new Error('File input not found')
    
    // Select 11 files (limit is 10)
    const files = Array.from({ length: 11 }, (_, i) => new File(['dummy'], `test${i}.png`, { type: 'image/png' }))
    
    fireEvent.change(input, {
      target: {
        files
      }
    })
    
    expect(toast.error).toHaveBeenCalledWith('You can only upload up to 10 images.')
  })
})

function TestFormWrapperWithImages() {
  const form = useForm({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: {
      images: ['https://example.com/image1.jpg'],
    },
  })

  return (
    <Form {...form}>
      <ImageUpload />
    </Form>
  )
}

describe('ImageUpload with multiple images', () => {
  it('sets an image as main when the star icon is clicked', () => {
    const images = ['https://example.com/image1.jpg', 'https://example.com/image2.jpg']
    const TestFormWrapperWithMultipleImages = () => {
      const form = useForm({
        resolver: zodResolver(propertyFormSchema),
        defaultValues: {
          images,
        },
      })

      return (
        <Form {...form}>
          <ImageUpload />
        </Form>
      )
    }

    render(<TestFormWrapperWithMultipleImages />)
    
    // Check that image 2 is second
    expect(screen.getByAltText(/Property image 2/i)).toBeDefined()
    
    // Find "Set as main" button for image 2
    const setMainButton = screen.getByLabelText(/Set image 2 as main/i)
    fireEvent.click(setMainButton)
    
    // Now image 2 should be at index 1 (displayed as "Property image 1")
    expect(screen.getByAltText(/Property image 1/i).getAttribute('src')).toBe('https://example.com/image2.jpg')
  })
})
