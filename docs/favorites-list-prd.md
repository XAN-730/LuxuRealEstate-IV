# Product Requirements Document: Your Favorites (Saved Homes)

## 1. Problem Statement
Users need a centralized location to manage properties they are interested in. This screen must be performant, reflect real-time changes, and encourage discovery when the list is small.

## 2. Technical Stack
- **Framework**: Next.js 15+ (App Router)
- **Database**: Supabase (Postgres)
- **UI Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React
- **Styling**: Tailwind CSS

## 3. Data Model

### 3.1 Saved Properties Table
```sql
CREATE TABLE public.saved_properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(user_id, property_id)
);
```

### 3.2 TypeScript Interfaces
```typescript
export interface FavoriteProperty extends Property {
  saved_id: string;
  saved_at: string;
  old_price?: number; // Calculated or from a price_history table if implemented
}
```

## 4. Functional Requirements

### 4.1 Header & Stats
- Display "Your Favorites" as main title.
- Dynamic subtitle: "You have X saved properties waiting for you."
- Subtitle should update instantly when a property is removed.

### 4.2 View & Sort Controls
- **Sort Options**:
  - `Date Added` (Default)
  - `Price: Low to High`
  - `Price: High to Low`
- **View Toggle**:
  - `Grid View` (3 columns on desktop, 1 on mobile)
  - `List View` (Full width cards with horizontal layout)

### 4.3 Property Cards
- **Visuals**: Primary image, Title, Price, Address, Specs (Beds, Baths, Area).
- **Badges**:
  - `NEW LISTING`: If `created_at` < 7 days.
  - `PRICE DROP`: If `old_price` > `current_price`.
- **Interaction**:
  - Active heart button to remove from favorites.
  - "Book Visit" button for `sale` type.
  - "Schedule Tour" button for `rent` type.

### 4.4 Discover More Card
- Visual placeholder card at the end of the list.
- Only visible if `totalCount % columns != 0` or if `totalCount < 3`.
- Redirects to `/` (Browse Listings).

## 5. Implementation Strategy

### 5.1 Data Fetching
- Use a Server Component for the initial page load to fetch the list of favorites for the authenticated user.
- Use a join query: `saved_properties -> properties`.

### 5.2 State Management
- Use `useState` to manage the local list of favorites on the client.
- Implement an `onRemove` callback that:
  1. Removes the item from local state (Optimistic).
  2. Calls Supabase to delete the record.
  3. Reverts local state and shows a toast if the API fails.

### 5.3 shadcn Components to Install
- `npx shadcn@latest add select toggle-group card badge button toast`
