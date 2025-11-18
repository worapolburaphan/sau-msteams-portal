import type { MenuContext, MenuItem, MenuStrategy, MenuGroup } from './menu-types.js';

/**
 * Abstract base class for menu strategies
 */
export abstract class BaseMenuStrategy implements MenuStrategy {
	abstract generateMenuItems(context: MenuContext): MenuItem[];
}

/**
 * Strategy registry for managing route-to-menu-group mappings
 */
export class MenuStrategyRegistry {
	private routeGroups: Map<string, MenuGroup[]> = new Map();

	/**
	 * Register menu groups for a specific route
	 */
	registerMenuGroups(route: string, groups: MenuGroup[]): void {
		this.routeGroups.set(route, groups);
	}

	/**
	 * Get menu groups for a specific route
	 */
	getMenuGroups(route: string): MenuGroup[] {
		return this.routeGroups.get(route) || [];
	}

	/**
	 * Check if a route has registered menu groups
	 */
	hasRoute(route: string): boolean {
		return this.routeGroups.has(route);
	}

	/**
	 * Get all registered routes
	 */
	getRoutes(): string[] {
		return Array.from(this.routeGroups.keys());
	}

	/**
	 * Clear all registrations
	 */
	clear(): void {
		this.routeGroups.clear();
	}
}

