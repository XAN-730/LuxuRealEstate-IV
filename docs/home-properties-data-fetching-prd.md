# PRD: Home Properties Data Fetching & Pagination

## Problem Statement
The Home page currently uses mock data for properties and lacks pagination. We need to integrate the real Supabase database and implement a "Load More" mechanism for properties, with a requirement to show 2 random featured properties.

## Success Criteria
- Home page fetches data from the `properties` table in Supabase.
- "Featured Collections" displays exactly 2 random properties from the database.
- "New in Market" displays properties with a pagination of 8 items per batch.
- A "Load more" button successfully fetches the next batch of properties without reloading the page.
- Loading states are gracefully handled using shadcn skeletons.

## Proposed Solution

### 1. Data Layer (`lib/properties.ts`)
- Update existing functions to accept an optional Supabase client to support both Server and Client Components.
- Implement `getPaginatedProperties(client, page, limit)` using `range(from, to)`.
- Implement `getRandomFeaturedProperties(client, count)` to fetch all featured properties and pick `count` randomly on the JS side (for now, assuming small table size).

### 2. UI Components
- **`PropertyGrid` (New Client Component)**: Will manage the list of "New in Market" properties, current page state, and "Load More" logic.
- **`FeaturedSection` (New Server Component)**: Will fetch 2 random featured properties and display them.
- **Skeleton loading**: Implement skeletons for `PropertyCard` for use in the client-side pagination.

### 3. Home Page (`app/page.tsx`)
- Convert the "Featured Collections" section to use the new server component.
- Replace the "New in Market" section with the `PropertyGrid` client component, passing the initial 8 properties fetched on the server.

## Implementation Steps

1. **Research & Analysis**: Already done. Identified schema and existing components.
2. **Setup**: Install `skeleton` shadcn component if missing.
3. **Data Layer**: Modify `lib/properties.ts` to support pagination and random selection.
4. **Components**:
   - Create `components/property-grid.tsx` for pagination.
   - Create `components/property-skeleton.tsx`.
5. **Integration**: Update `app/page.tsx` to fetch initial data and use new components.
6. **Validation**: Verify with `npm test` and manual checking.
