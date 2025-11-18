import type {
	MenuContext,
	MenuGroup,
	MenuItem,
	MenuObserver,
	MenuClickEvent
} from './menu-types.js';
import { MenuStrategyRegistry } from './menu-strategy.js';
import { MenuObserverManager } from './menu-observers.js';

/**
 * Main menu manager coordinating Strategy, Command, and Observer patterns
 */
export class MenuManager {
	private strategyRegistry: MenuStrategyRegistry;
	private observerManager: MenuObserverManager;

	constructor() {
		this.strategyRegistry = new MenuStrategyRegistry();
		this.observerManager = new MenuObserverManager();
	}

	/**
	 * Get all menu groups for a specific route
	 */
	getMenuGroups(route: string, context: MenuContext): MenuGroup[] {
		return this.strategyRegistry.getMenuGroups(route);
	}

	/**
	 * Get menu items for a specific menu group
	 */
	getMenuItemsForGroup(group: MenuGroup, context: MenuContext): MenuItem[] {
		return group.strategy.generateMenuItems(context);
	}

	/**
	 * Handle menu item click: execute command and notify observers
	 */
	async handleMenuClick(
		item: MenuItem,
		group: MenuGroup,
		context: MenuContext
	): Promise<void> {
		// Execute the command
		await item.command.execute(context);

		// Create click event
		const event: MenuClickEvent = {
			menuItemId: item.id,
			command: item.command,
			context,
			parentGroupId: group.id
		};

		// Notify observers
		await this.observerManager.notify(event);
	}

	/**
	 * Register menu groups for a route
	 */
	registerMenuGroup(route: string, group: MenuGroup): void {
		const existingGroups = this.strategyRegistry.getMenuGroups(route);
		// Check if group already exists
		if (!existingGroups.find((g) => g.id === group.id)) {
			existingGroups.push(group);
			this.strategyRegistry.registerMenuGroups(route, existingGroups);
		}
	}

	/**
	 * Register multiple menu groups for a route
	 */
	registerMenuGroups(route: string, groups: MenuGroup[]): void {
		this.strategyRegistry.registerMenuGroups(route, groups);
	}

	/**
	 * Register an observer for menu click events
	 */
	registerObserver(observer: MenuObserver, groupIds?: string[]): void {
		this.observerManager.subscribe(observer, groupIds);
	}

	/**
	 * Unregister an observer
	 */
	unregisterObserver(observer: MenuObserver): void {
		this.observerManager.unsubscribe(observer);
	}

	/**
	 * Get the strategy registry (for advanced usage)
	 */
	getStrategyRegistry(): MenuStrategyRegistry {
		return this.strategyRegistry;
	}

	/**
	 * Get the observer manager (for advanced usage)
	 */
	getObserverManager(): MenuObserverManager {
		return this.observerManager;
	}
}

