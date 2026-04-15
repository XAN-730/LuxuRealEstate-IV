import { UserProfile } from './user-types';

export type PropertyStatus = "Exclusive" | "New Arrival" | "For Sale" | "For Rent";

export type PropertyCategory = "House" | "Apartment" | "Villa" | "Penthouse";

export type ManagementStatus = "Active" | "Pending" | "Sold";

export interface Property {
  id: string;
  title: string;
  slug: string;
  address: string;
  city?: string;
  state?: string;
  location?: string;
  price: number;
  oldPrice?: number; // Added for "Price Drop" functionality
  pricePerMonth?: number;
  beds: number;
  baths: number;
  area: number;
  garage?: number;
  yearBuilt?: number;
  images: string[];
  status: PropertyStatus;
  category: PropertyCategory;
  managementStatus: ManagementStatus;
  description: string;
  amenities?: string[];
  isFeatured?: boolean;
  isDraft?: boolean;
  createdAt: string; // Added for "New Listing" functionality
  agent?: UserProfile; // Added for Property Details functionality
}

export type PropertyInput = Omit<Property, 'id' | 'slug'>;

export interface PropertyFilters {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  category?: PropertyCategory | "Any Type";
  beds?: number;
  baths?: number;
  amenities?: string[];
  status?: PropertyStatus | "all";
}
