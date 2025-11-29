<script lang="ts">
	import AppMenu from '$lib/components/layout/app-menu.svelte';
	import ProfileImage from '$lib/components/layout/profile-image.svelte';
	import type { LayoutData } from '../$types';

	let { children, data }: { children: any; data: LayoutData } = $props();
</script>

<div class="min-h-screen grid grid-rows-[auto_1fr]">
	<header class="flex items-center py-4 pr-4 justify-between w-full">
		<AppMenu {data} />
		<ProfileImage {data} />
	</header>
	{@render children()}
</div>
