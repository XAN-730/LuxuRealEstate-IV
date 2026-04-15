# PRD: Welcome to LuxeEstate Social Login

## Problem Statement
Implement the "Welcome to LuxeEstate" authentication screen using Next.js App Router, Supabase Auth SSR, and shadcn/ui. The screen should allow users to sign in via Google and GitHub OAuth and provide route protection for sensitive areas like `/admin`.

## Success Criteria
- [ ] Functional login page at `/login` with branded UI.
- [ ] Integration with Google and GitHub OAuth using Supabase Auth SSR.
- [ ] Successful redirection to home (`/`) or `returnTo` after authentication.
- [ ] Middleware handles session refresh and protects `/admin` routes.
- [ ] Design matches "Welcome to LuxeEstate" branding: logo, title, subtitle, and footer links.

## Target Users
- Users wanting to access their saved properties.
- Administrators accessing the dashboard.

## Technical Constraints
- **Framework**: Next.js 16 (App Router).
- **Authentication**: Supabase Auth (@supabase/ssr).
- **UI Components**: shadcn/ui (Button, Card, Separator).
- **Styling**: Tailwind CSS.
- **Environment**: Configuration via `.env.local` for Supabase URL/Anon Key and OAuth settings.

## Solution Architecture

### File Structure
- `luxe_real_estate/app/login/page.tsx`: Server Component for the login page.
- `luxe_real_estate/app/login/components/login-view.tsx`: Branded UI for the login screen.
- `luxe_real_estate/app/login/components/oauth-buttons.tsx`: Client Component for Google/GitHub buttons.
- `luxe_real_estate/app/auth/callback/route.ts`: Server Route for OAuth callback.
- `luxe_real_estate/lib/actions/auth.ts`: Server Actions for `signInWithGoogle` and `signInWithGithub`.
- `luxe_real_estate/middleware.ts`: Middleware for session management and route protection.

### Implementation Plan

#### 1. Server Actions (`lib/actions/auth.ts`)
- `signInWithGoogle(returnTo?: string)`: Initiates OAuth flow for Google.
- `signInWithGithub(returnTo?: string)`: Initiates OAuth flow for GitHub.
- `signOut()`: Signs out the current user.

#### 2. OAuth Callback Route (`app/auth/callback/route.ts`)
- Exchanges the code from the redirect for a session.
- Handles the `next` or `returnTo` search param for redirection.

#### 3. Middleware (`middleware.ts`)
- Updates the session on every request if it exists.
- Protects `/admin` and potentially other private routes.
- Redirects unauthenticated users to `/login?next=<current_path>`.

#### 4. UI Components
- **`oauth-buttons.tsx`**: Integration with Lucide icons (or custom SVGs) for Google/GitHub.
- **`login-view.tsx`**: Centered card layout with logo, title, subtitle, OAuth buttons, "Sign up" link, and footer.

## Functional Requirements
- **OAuth Providers**: Support Google and GitHub.
- **Redirection**: Redirect to `/` or the `returnTo` path after login.
- **Middleware**: Ensure `/admin` is only accessible by authenticated users.
- **Branding**:
  - Logo (placeholder/SVG)
  - Title: "Welcome to LuxeEstate"
  - Subtitle: "Unlock exclusive properties worldwide."
  - Footer: Privacy Policy, Terms of Service, Help Center links.

## Non-Functional Requirements
- **Security**: Use `@supabase/ssr` to handle cookies securely.
- **Performance**: Use Server Components for initial rendering.
- **Accessibility**: Ensure buttons and links are accessible.

## Edge Cases
- **OAuth failure**: Handle errors during the OAuth flow (e.g., user cancels).
- **Missing environment variables**: Ensure clear error messages if Supabase variables are not set.
- **Session expiration**: Middleware should handle session refresh seamlessly.
- **Invalid `returnTo`**: Ensure redirection only to internal paths to prevent open redirects.

## Testing Strategy
- **Manual testing**:
  - Click "Continue with Google/GitHub" and verify login.
  - Attempt to access `/admin` without being logged in (should redirect to `/login`).
  - Verify redirection after login.
- **Unit tests**:
  - Mock Supabase client to test server actions and callback logic.
