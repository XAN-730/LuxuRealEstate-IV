# Product Requirements Document (PRD): My Properties Dashboard

## 1. Problem Statement
Agents currently lack a centralized view to manage their property listings, track performance through KPIs (Total, Active, Pending), and perform quick actions like editing or deleting properties. This dashboard is essential for operational efficiency in Haven/LuxeEstate.

## 2. Success Criteria
- Agents can view a paginated list (5 per page) of ONLY their assigned properties.
- Three real-time KPIs accurately reflect the agent's portfolio state.
- CRUD operations (Read, Edit redirect, Delete with confirmation) are functional and respect RLS.
- Visual consistency with shadcn/ui and established design tokens.

## 3. Target Users
- **Real Estate Agents**: Need to manage their inventory quickly and track their sales funnel (Active -> Pending -> Sold).

## 4. Technical Constraints
- **Framework**: Next.js (App Router).
- **Database**: Supabase (Postgres).
- **Auth/Security**: Row-Level Security (RLS) must enforce that agents only see their own properties.
- **UI**: shadcn/ui components (Table, Card, Badge, Pagination, AlertDialog).
- **Icons**: Lucide React (project default).

## 5. Functional Requirements

### 5.1. Summary Cards (KPIs)
- **Total Listings**: Count of all properties assigned to the agent.
- **Active Properties**: Count of properties with status `Active`.
- **Pending Sale**: Count of properties with status `Pending`.
- *Note*: Values must update dynamically based on the database state.

### 5.2. Management Table
- **Columns**:
    - **Property Details**: Thumbnail image, Title, Address, and Meta (beds/baths/sqft).
    - **Price**: Sale price and/or Monthly rent.
    - **Status**: Visual Badges:
        - `Active`: Green/Emerald.
        - `Pending`: Yellow/Amber.
        - `Sold`: Gray/Muted.
    - **Actions**:
        - **Edit**: Redirects to `/admin/properties/edit/[id]`.
        - **Delete**: Opens confirmation modal before removal.

### 5.3. Navigation & Filtering
- **Search/Filter**: Placeholder for future filtering (Status, Price range).
- **Add New**: Primary button redirecting to the property creation form.
- **Pagination**: 5 items per page with "Showing X to Y of Z" counter and Previous/Next buttons.

## 6. Implementation Strategy

### Phase 1: Data Layer & Schema
- Add `management_status` column to `properties` table.
- Update `Property` TypeScript interface.
- Enhance `lib/properties.ts` with agent-specific fetch functions.

### Phase 2: UI Components
- Build `AdminStatsCards` component.
- Build `AdminPropertyTable` using shadcn `Table` primitives.
- Integrate `Pagination` logic with URL search params.

### Phase 3: Logic & Actions
- Implement `deleteProperty` Server Action.
- Connect Edit/Delete triggers in the table rows.

## 7. Testing Plan
- **RLS Test**: Verify that Agent A cannot see Agent B's properties via API or Dashboard.
- **Pagination Test**: Ensure "Next" loads the correct subset and counter updates.
- **CRUD Test**: Verify deletion removes the record from Supabase and UI updates.
