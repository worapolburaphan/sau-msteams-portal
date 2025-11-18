<script lang="ts">
	import * as Menubar from '../ui/menubar';
	import { page } from '$app/state';
	import {
		MenuManager,
		initializeMenuConfig,
		type MenuGroup,
		type MenuItem,
		type MenuContext
	} from '$lib/menu';

	let { data }: { data: { user?: any } } = $props();

	// Initialize menu manager (singleton pattern)
	// Always create a new instance and initialize it
	// In the future, this could be shared via context if needed
	const menuManager = new MenuManager();
	initializeMenuConfig(menuManager);

	// Create menu context from current route and user data
	const menuContext = $derived<MenuContext>({
		route: page.url.pathname,
		user: data.user || null,
		timestamp: Date.now(),
		currentPath: page.url.pathname
	});

	// Get menu groups for current route reactively
	const menuGroups = $derived.by(() => menuManager.getMenuGroups(page.url.pathname, menuContext));

	// Handle menu item click
	async function handleMenuItemClick(item: MenuItem, group: MenuGroup) {
		if (!item.enabled) return;
		await menuManager.handleMenuClick(item, group, menuContext);
	}

	// Recursive function to render menu items (supports hierarchical structure)
	function renderMenuItem(
		item: MenuItem,
		group: MenuGroup
	): {
		item: MenuItem;
		group: MenuGroup;
		hasChildren: boolean;
		children?: Array<{ item: MenuItem; group: MenuGroup; hasChildren: boolean }>;
	} | null {
		if (!item.visible) return null;

		// If item has children, render as submenu
		if (item.children && item.children.length > 0) {
			return {
				item,
				group,
				hasChildren: true,
				children: item.children
					.filter((child) => child.visible)
					.map((child) => renderMenuItem(child, group))
					.filter((child): child is NonNullable<typeof child> => child !== null)
			};
		}

		// Regular menu item
		return {
			item,
			group,
			hasChildren: false
		};
	}
</script>

<div class="w-2/3 m-auto pt-8">
	<Menubar.Root>
		{#each menuGroups as group}
			{@const menuItems = menuManager.getMenuItemsForGroup(group, menuContext)}
			{#if menuItems.length > 0}
				<Menubar.Menu>
					<Menubar.Trigger>{group.label}</Menubar.Trigger>
					<Menubar.Content>
						{#each menuItems as menuItem}
							{@const rendered = renderMenuItem(menuItem, group)}
							{#if rendered}
								{#if rendered.hasChildren}
									<Menubar.Sub>
										<Menubar.SubTrigger>{rendered.item.label}</Menubar.SubTrigger>
										<Menubar.SubContent>
											{#each rendered.children as child}
												{#if child && !child.hasChildren}
													<Menubar.Item
														onclick={() => handleMenuItemClick(child.item, group)}
														disabled={!child.item.enabled}
													>
														{child.item.label}
													</Menubar.Item>
												{/if}
											{/each}
										</Menubar.SubContent>
									</Menubar.Sub>
								{:else}
									<Menubar.Item
										onclick={() => handleMenuItemClick(rendered.item, group)}
										disabled={!rendered.item.enabled}
									>
										{rendered.item.label}
									</Menubar.Item>
								{/if}
							{/if}
						{/each}
					</Menubar.Content>
				</Menubar.Menu>
			{/if}
		{/each}
	</Menubar.Root>
</div>
