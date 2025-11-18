<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import QueryClientProviders from '$lib/providers/query-client-providers.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<QueryClientProviders>
	{@render children()}
</QueryClientProviders>
