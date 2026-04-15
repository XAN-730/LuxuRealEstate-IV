import * as z from "zod"

export const propertyFormSchema = z.object({
  title: z.string().min(5, {
    message: "Title must be at least 5 characters.",
  }).max(100),
  price: z.coerce.number().positive({
    message: "Price must be a positive number.",
  }),
  status: z.enum(["For Sale", "For Rent"], {
    required_error: "Please select a status.",
  }),
  category: z.enum(["Apartment", "House", "Villa", "Penthouse"], {
    required_error: "Please select a property type.",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }).max(2000, {
    message: "Description cannot exceed 2000 characters.",
  }),
  address: z.string().min(5, {
    message: "Address must be at least 5 characters.",
  }),
  area: z.coerce.number().positive({
    message: "Area must be a positive number.",
  }),
  yearBuilt: z.coerce.number().int().min(1800).max(new Date().getFullYear() + 5),
  beds: z.coerce.number().int().nonnegative(),
  baths: z.coerce.number().nonnegative(),
  garage: z.coerce.number().int().nonnegative().default(0),
  amenities: z.array(z.string()).default([]),
  images: z.array(z.string()).min(1, {
    message: "At least one image is required.",
  }),
  agentId: z.string().uuid({
    message: "Please select a valid agent.",
  }).optional().or(z.literal("")),
  isFeatured: z.boolean().default(false),
  isDraft: z.boolean().default(true),
})

export type PropertyFormValues = z.infer<typeof propertyFormSchema>
