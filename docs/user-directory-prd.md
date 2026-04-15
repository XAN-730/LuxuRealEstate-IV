# PRD: User Directory Admin Screen

## 1. Overview
The User Directory is an administrative tool for managing LuxeEstate personnel (Admins, Brokers, and Agents). It provides a high-level view of user performance, status management, and role assignment.

## 2. Success Criteria
- [ ] Administrators can search and filter users in real-time.
- [ ] User roles can be updated with a confirmation workflow.
- [ ] User status is clearly visible via color-coded badges.
- [ ] Pagination handles large datasets (5 users per page).
- [ ] Responsive design works across desktop and tablet.

## 3. Technical Constraints
- **Framework**: Next.js 15+ (App Router).
- **Database**: Supabase (PostgreSQL).
- **UI Library**: shadcn/ui (Tailwind CSS).
- **Icons**: Lucide React.
- **State Management**: React State + TanStack Query (or similar fetch pattern).

## 4. Requirement Analysis

### 4.1 Data Model (Supabase)
Table: `profiles` (managed via Auth or separate table)
| Field | Type | Note |
|-------|------|------|
| `id` | UUID | Primary Key (references auth.users.id) |
| `full_name` | TEXT | Display name |
| `email` | TEXT | Unique email |
| `avatar_url` | TEXT | URL to image |
| `role` | `user_role` | Enum: 'Administrator', 'Broker', 'Agent', 'Viewer' |
| `status` | `user_status`| Enum: 'Active', 'Away', 'Inactive', 'Suspended' |
| `properties_assigned` | INTEGER | Performance metric |
| `sales_ytd` | NUMERIC | Performance metric |

### 4.2 UI Sections
1. **Header**: 
   - Title: "User Directory"
   - Search: Input with search icon.
   - Action: "+ Add User" button.
2. **Filtering**: 
   - Tabs: All Users, Agents, Brokers, Admins.
3. **User Table**:
   - Columns: User Details, Role & Status, Performance, Actions.
   - Highlighting: Active/Editing row background change.
4. **Pagination**:
   - Controls: Previous, Next, Numbered pages.
   - Info: "Showing 1 to 5 of Z users".

## 5. Implementation Plan

### Phase 1: Database Setup
1. Create Enums for `user_role` and `user_status`.
2. Create `profiles` table with RLS policies.
3. Seed sample users for testing.

### Phase 2: API & Logic
1. Implement `getUsers` with filtering, search, and pagination.
2. Implement `updateUserRole` with Supabase update logic.
3. Type definitions using TypeScript Advanced Types for Roles and Statuses.

### Phase 3: UI Components
1. Install/Configure shadcn components (`table`, `tabs`, `dropdown-menu`, `alert-dialog`, `pagination`).
2. Build `UserTable` component.
3. Build `UserFilters` and `UserSearch`.

### Phase 4: Integration
1. Connect frontend state to Supabase queries.
2. Implement real-time filtering on tab/search change.
3. Final styling and accessibility checks.
