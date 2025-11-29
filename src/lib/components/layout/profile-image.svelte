<script lang="ts">
	import * as Avatar from '$lib/components/ui/avatar';
	import { createProfileImageQuery } from '$lib/queries/profile-image';
	import type { Session, User } from '@supabase/supabase-js';
	import { createQuery } from '@tanstack/svelte-query';
	import { onDestroy } from 'svelte';

	interface Props {
		data: {
			session?: Session | null;
			user?: User | null;
		};
	}

	let { data }: Props = $props();

	// Get provider token from session
	const accessToken = $derived(data.session?.provider_token);

	// Create query to fetch profile image
	const profileImageQuery = createProfileImageQuery(() => accessToken);

	// Generate fallback initials from user data
	const fallbackInitials = $derived(() => {
		const user = data.user;
		if (!user) return 'U';

		console.log(user);

		// Try to get name from user metadata or email
		const name =
			user.user_metadata?.full_name ||
			user.user_metadata?.name ||
			user.user_metadata?.display_name ||
			user.email?.split('@')[0] ||
			'U';

		// Extract initials (first letter of first word and first letter of last word, or first two letters)
		const parts = name.trim().split(/\s+/);
		if (parts.length >= 2) {
			return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
		}
		return name.substring(0, 2).toUpperCase();
	});

	// Store for image URL to track for cleanup
	let imageUrl: string | undefined = $state();

	// Reactive effect to track query result
	$effect(() => {
		// Access query result - createQuery returns a store-like object
		const result = profileImageQuery as any;
		if (result && typeof result.subscribe === 'function') {
			const unsubscribe = result.subscribe((value: { data?: string; isError?: boolean }) => {
				imageUrl = value.data;
			});
			return unsubscribe;
		}
	});

	// Clean up blob URL on component destroy
	onDestroy(() => {
		if (imageUrl) {
			URL.revokeObjectURL(imageUrl);
		}
	});
</script>

<div class="flex items-center justify-end p-2 pl-4">
	{#if data.user?.email}
		<span class="mr-4 text-sm text-gray-500">{data.user.email}</span>
	{/if}
	<Avatar.Root class="size-10">
		{#if imageUrl}
			<Avatar.Image src={imageUrl} alt="Profile" />
		{/if}
		<Avatar.Fallback>{fallbackInitials()}</Avatar.Fallback>
	</Avatar.Root>
</div>
