import { describe, it, expect } from 'vitest'
import { propertyFormSchema } from '../lib/validations/property'

describe('Property Validation Schema', () => {
  it('should validate a correct property object', () => {
    const validData = {
      title: 'Luxury Mansion with Pool',
      price: 5000000,
      status: 'For Sale',
      category: 'Villa',
      description: 'A beautiful luxury mansion with a private infinity pool and stunning views.',
      address: '123 Luxury Ln, Beverly Hills, CA',
      area: 500,
      yearBuilt: 2022,
      beds: 5,
      baths: 4.5,
      garage: 3,
      amenities: ['Swimming Pool', 'Garden'],
      images: ['https://example.com/image1.jpg'],
      isFeatured: true,
      isDraft: false
    }

    const result = propertyFormSchema.safeParse(validData)
    expect(result.success).toBe(true)
  })

  it('should fail if required fields are missing', () => {
    const invalidData = {
      title: 'Short',
      // price missing
      status: 'Invalid Status',
      // description missing
    }

    const result = propertyFormSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
    if (!result.success) {
      // Access flatten() to get errors by path
      const formattedErrors = result.error.flatten().fieldErrors
      console.log('Formatted Errors:', formattedErrors)
      
      expect(formattedErrors).toHaveProperty('price')
      expect(formattedErrors).toHaveProperty('status')
      expect(formattedErrors).toHaveProperty('description')
    }
  })

  it('should coerce string numbers to numeric values', () => {
    const dataWithStrings = {
      title: 'Luxury Mansion with Pool',
      price: '5000000',
      status: 'For Sale',
      category: 'Villa',
      description: 'A beautiful luxury mansion with a private infinity pool and stunning views.',
      address: '123 Luxury Ln, Beverly Hills, CA',
      area: '500',
      yearBuilt: '2022',
      beds: '5',
      baths: '4.5',
      garage: '3',
      images: ['https://example.com/image1.jpg']
    }

    const result = propertyFormSchema.safeParse(dataWithStrings)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(typeof result.data.price).toBe('number')
      expect(result.data.price).toBe(5000000)
    }
  })
})
