<!-- 47bbca24-84c2-408a-80b2-9515bfacceca 56d7b4f6-9d70-45da-a48c-38153be0d21d -->
# Add Profile Image to Protected Layout

## Overview

Add a profile image component that displays the user's Microsoft profile photo at the top right of the protected layout. The image will be fetched from Microsoft Graph API using TanStack Query with the bearer token from Supabase session, using the shadcn Avatar component.

## Implementation Steps

### 1. Skip this Install Avatar Component

- Skip Install the shadcn Avatar component using: `bun x shadcn-svelte@latest add avatar` already installed
- This will create the avatar component files in `src/lib/components/ui/avatar/`

### 2. Update Server Load Function

- Modify `src/routes/(protected)/+layout.server.ts` to ensure the session includes the provider token (if needed)
- The session object should already contain `provider_token` for Azure OAuth, but verify it's accessible

### 3. Create Profile Image Query Function

- Create a new file `src/lib/queries/profile-image.ts` (or similar) that:
- Exports a query function using `useQuery` from `@tanstack/svelte-query`
- Fetches the image from `https://graph.microsoft.com/v1.0/me/photo/$value`
- Uses the bearer token from `data.session.provider_token`
- Returns the image as a blob URL
- Handles errors gracefully

### 4. Create Profile Image Component

- Create `src/lib/components/layout/profile-image.svelte`:
- Accepts `data` prop (LayoutData type)
- Uses the query function to fetch the profile image
- Uses shadcn Avatar component (`Avatar.Root`, `Avatar.Image`, `Avatar.Fallback`)
- Generates fallback initials from user data (e.g., first letter of name/email)
- Handles loading and error states

### 5. Update Protected Layout

- Modify `src/routes/(protected)/+layout.svelte`:
- Import the ProfileImage component
- Update the grid layout to include a header row with:
- AppMenu on the left
- ProfileImage on the right
- Adjust CSS classes to position elements correctly (e.g., `flex justify-between` or grid columns)

## Files to Modify/Create

- `src/routes/(protected)/+layout.svelte` - Add profile image component
- `src/lib/components/layout/profile-image.svelte` - New component for profile image
- `src/lib/queries/profile-image.ts` - New query function (or add to existing queries file)
- `src/routes/(protected)/+layout.server.ts` - Verify/update to include provider token if needed
- `src/lib/components/ui/avatar/` - Avatar component files (created by shadcn installation)

## Technical Details

- Use `@tanstack/svelte-query`'s `useQuery` hook
- The query key should include the token to ensure proper caching
- Convert the blob response to a URL using `URL.createObjectURL()`
- Clean up the blob URL on component destroy to prevent memory leaks
- Handle cases where `provider_token` might not be available
- Use shadcn Avatar component with `Avatar.Root`, `Avatar.Image`, and `Avatar.Fallback`
- Generate fallback initials from user's name or email if available

### To-dos

- [x] Verify that data.session.provider_token is available or update server load to include it
- [x] Create query function to fetch profile image from Microsoft Graph API using bearer token
- [x] Update protected layout to include ProfileImage component positioned at top right
- [ ] Create ProfileImage component with loading, error, and success states