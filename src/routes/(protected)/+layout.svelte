<script lang="ts">
	import AppMenu from '$lib/components/layout/app-menu.svelte';
	import type { LayoutData } from './$types';

	let { children, data }: { children: any; data: LayoutData } = $props();
</script>

<div class="min-h-screen grid grid-rows-[auto_1fr]">
	<AppMenu {data} />
	{@render children()}
</div>
