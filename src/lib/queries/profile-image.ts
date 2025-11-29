import { createQuery } from '@tanstack/svelte-query';

/**
 * Creates a query to fetch the user's profile image from Microsoft Graph API
 * @param getAccessToken - Function that returns the current access token
 * @returns TanStack Query instance
 */
export function createProfileImageQuery(getAccessToken: () => string | null | undefined) {
	return createQuery(() => ({
		queryKey: ['profile-image', getAccessToken()],
		queryFn: async () => {
			const token = getAccessToken();

			if (!token) {
				throw new Error('No access token available');
			}

			// Fetch profile photo from Microsoft Graph API
			const response = await fetch('https://graph.microsoft.com/v1.0/me/photo/$value', {
				headers: {
					Authorization: `Bearer ${token}`
				}
			});

			if (!response.ok) {
				throw new Error(`Failed to fetch profile image: ${response.statusText}`);
			}

			// Convert response to blob and create object URL
			const blob = await response.blob();
			return URL.createObjectURL(blob);
		},
		enabled: !!getAccessToken(),
		staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
		retry: 1 // Only retry once on failure
	}));
}
