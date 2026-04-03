export type PropertyStatus = "Exclusive" | "New Arrival" | "For Sale" | "For Rent";

export type PropertyCategory = "House" | "Apartment" | "Villa" | "Penthouse";

export interface Property {
  id: string;
  title: string;
  slug: string;
  location: string;
  price: number;
  pricePerMonth?: number; // for rent
  beds: number;
  baths: number;
  area: number; // in m²
  images: string[];
  status: PropertyStatus;
  category: PropertyCategory;
  description: string;
  isFeatured?: boolean;
}
