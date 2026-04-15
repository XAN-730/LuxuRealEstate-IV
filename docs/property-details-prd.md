# Product Requirements Document: Property Details Screen

## 1. Overview
The Property Details screen provides comprehensive information about a specific listing, including high-resolution visuals, agent contact details, property features, and financial estimations.

## 2. Technical Strategy
- **Framework**: Next.js App Router (Server Components for data fetching).
- **Route**: `/properties/[slug]` (using slugs for SEO).
- **Data Source**: Supabase `properties` table joined with `profiles` (for agent info).
- **Interactive Elements**: Framer Motion for gallery transitions and shadcn/ui for overlays.

## 3. Data Requirements

### 3.1 Enhanced Property Object
We need to ensure the `properties` query fetches:
- All images (array of strings from Supabase Storage).
- Agent details: `full_name`, `avatar_url`, `email`, `role`.
- Full amenities list.
- Location coordinates (lat/lng) for the map widget.

### 3.2 Mortgage Logic
- **Default Down Payment**: 20%.
- **Formula**: `(Principal * Interest) / (1 - (1 + Interest)^-n)`.
- UI should show the monthly breakdown.

## 4. UI Sections (shadcn/ui)

### 4.1 Visual Gallery
- **Primary**: `AspectRatio` (16:9 or 21:9).
- **Thumbnails**: Scrollable list of images.
- **Badges**: `PREMIUM` (if price > 5M) and `NEW` (if created_at < 7 days).

### 4.2 Sticky Sidebar
- **Pricing**: Large formatted price with "Price Drop" indicator if applicable.
- **Agent Widget**: `Avatar`, `Badge` ("Top Rated"), and Action buttons (`Button`).
- **Map**: Static map preview using coordinates.

### 4.3 Content Sections
- **Features Grid**: Icons for Sqm, Beds, Baths, and Garage using `lucide-react`.
- **Description**: Expandable text using a "Read more" toggle.
- **Amenities**: 2-column list with checkmark icons.

## 5. Implementation Steps
1. **Data Layer**: Modify `lib/properties.ts` to support fetching with agent profiles.
2. **Gallery Component**: Build the image viewer with thumbnail selection.
3. **Sidebar Component**: Create the sticky container with contact CTAs.
4. **Calculations**: Implement the mortgage calculator utility.
5. **Dynamic Page**: Assemble everything in `app/properties/[slug]/page.tsx`.
