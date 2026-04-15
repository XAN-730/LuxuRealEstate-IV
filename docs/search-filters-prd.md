# PRD: Search Filters Modal

## Problem Statement
Users need a robust way to filter property listings in LuxeEstate based on location, price, property type, rooms, and specific amenities. The current implementation only allows filtering by "Buy" vs "Rent" and "Category" buttons on the Hero section, which is insufficient for a luxury real estate platform.

## Success Criteria
- [ ] Users can open a "Filters" modal from the Hero or Property Grid sections.
- [ ] Users can filter by:
    - Location (Text search with icon)
    - Price Range (Dual-point slider + synced inputs)
    - Property Type (Dropdown: House, Apartment, Villa, Penthouse)
    - Bedrooms/Bathrooms (Increment/Decrement controls with min values like "3+")
    - Amenities (Selectable chips with visual indicators)
- [ ] Results count updates in real-time within the modal as filters change.
- [ ] "Clear all" button resets all filters to defaults.
- [ ] Filters are persisted in the URL query parameters.
- [ ] Responsive design works on mobile and desktop.

## Technical Constraints
- **Framework**: Next.js 16 (App Router)
- **Database**: Supabase
- **UI Components**: shadcn/ui (Dialog, Slider, Select, Badge, Button, Input, Label, ToggleGroup)
- **Icons**: Lucide React
- **URL Management**: Next.js `useSearchParams`, `usePathname`, `useRouter`

## Solution Architecture

### Data Model & Filtering Logic
- New function `getFilteredProperties` in `lib/properties.ts` and `lib/actions/properties.ts`.
- Filters should support:
    - `address` / `city` / `state` (ilike search)
    - `price` (min/max range)
    - `category` (exact match)
    - `beds` (greater than or equal)
    - `baths` (greater than or equal)
    - `amenities` (array contains)

### Component Structure
- `luxe_real_estate/components/search-filters-modal.tsx`: Main modal component.
- `luxe_real_estate/components/filters/price-range-filter.tsx`: Price slider and inputs.
- `luxe_real_estate/components/filters/counter-filter.tsx`: Increment/decrement for beds/baths.
- `luxe_real_estate/components/filters/amenities-filter.tsx`: Selectable chips for features.

### State Management
- Use a local state object for the modal's current values.
- Debounce the Supabase count query to avoid excessive requests.
- Synchronize with URL query params on "Show X Homes" click.

## Functional Requirements
- **Location**: Input with MapPin icon.
- **Price Range**: Slider from $0 to $10M+. Values update as you slide.
- **Property Type**: Select with "Any Type" default.
- **Beds/Baths**: Minimum requirement selector (e.g., 2+ means 2 or more).
- **Amenities**: Multi-select chips. Active chips show a green accent dot.
- **Count Refresh**: Button text "Show 42 Homes" updates as filters change via a Supabase `count` query.

## Non-Functional Requirements
- **Performance**: Count queries should be optimized (use `count: 'estimated'` or `exact` depending on performance).
- **UX**: Modal should feel fast and reactive.
- **Aesthetics**: Follow the LuxeEstate clean, high-end design (serif fonts, ample whitespace).

## Edge Cases
- **No Results**: Show "Show 0 Homes" and disable the button or show a message.
- **Extreme Prices**: Handle very high price ranges gracefully.
- **Mobile View**: Ensure the modal is scrollable and usable on small screens.

## Testing Strategy
- **Unit tests**: Filter object to SQL query mapping logic.
- **Integration tests**: Modal state changes triggering Supabase count updates.
- **Manual testing**: Verify URL persistence and sharing of filtered links.
