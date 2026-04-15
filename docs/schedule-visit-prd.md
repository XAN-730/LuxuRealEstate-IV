# PRD: Schedule a Viewing

## Problem Statement
Implement a "Schedule a Viewing" feature for LuxeEstate, allowing potential buyers/renters to book appointments with agents for specific properties.

## Success Criteria
- [x] Users can navigate to a scheduling page for any property.
- [x] Users can see agent availability and select a date/time slot.
- [x] Successful bookings are stored in Supabase and associated with the user, agent, and property.
- [x] Overlapping appointments for the same agent are prevented.
- [x] RLS policies protect visit data.

## Target Users
- Potential property buyers and renters.
- Real estate agents managing their schedule.

## Technical Constraints
- **Framework**: Next.js 16 (App Router).
- **Database**: Supabase (PostgreSQL).
- **UI Components**: shadcn/ui (Calendar, Button, Card, Badge, Avatar).
- **Authentication**: Supabase Auth.

## Solution Architecture

### Data Model (`visits` table)
- `id`: UUID (Primary Key)
- `property_id`: UUID (FK to `properties`)
- `user_id`: UUID (FK to `auth.users`)
- `agent_id`: UUID (FK to `auth.users` via `profiles`)
- `visit_date`: DATE
- `visit_time`: TIME
- `message`: TEXT (Optional)
- `status`: ENUM ('Pending', 'Confirmed', 'Cancelled', 'Completed')
- `created_at`: TIMESTAMPTZ

### File Structure
- `luxe_real_estate/app/properties/[slug]/schedule/page.tsx`: Main scheduling page.
- `luxe_real_estate/app/properties/[slug]/schedule/components/scheduling-form.tsx`: Client component for date/time selection.
- `luxe_real_estate/lib/actions/visits.ts`: Server actions for availability and booking.
- `luxe_real_estate/lib/visits-types.ts`: TypeScript definitions for visits.
- `supabase/migrations/<timestamp>_create_visits_table.sql`: Database schema.

## Functional Requirements
- **Property Summary**: Display property image, price, details, and agent info.
- **Calendar**: Interactive monthly view for selecting dates.
- **Time Slots**: 30-minute intervals (e.g., 09:00 AM to 05:00 PM).
- **Availability Check**: Disable slots already booked for the agent on the selected date.
- **Booking**: Save visit record and redirect with confirmation.

## Non-Functional Requirements
- **Performance**: Optimized availability queries.
- **Security**: RLS ensuring users only see their own visits and agents see visits for their properties.
- **Responsiveness**: Mobile-friendly layout for scheduling.

## Edge Cases
- **Simultaneous Booking**: Handle race conditions for the same slot.
- **Agent No-Profile**: Handle properties without assigned agents.
- **Past Dates**: Prevent booking in the past.

## Testing Strategy
- **Unit tests**: Availability logic (isSlotAvailable).
- **Integration tests**: Booking flow from UI to database.
- **Manual testing**: Verify RLS and agent dashboard integration.
