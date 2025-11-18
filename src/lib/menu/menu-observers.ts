import type { MenuObserver, MenuClickEvent, MenuGroup } from './menu-types.js';

/**
 * Observer manager for menu click events
 * Supports multiple observers and async operations
 */
export class MenuObserverManager {
	private observers: Set<MenuObserver> = new Set();
	private groupFilters: Map<MenuObserver, Set<string>> = new Map();

	/**
	 * Subscribe an observer to menu click events
	 * @param observer - The observer to subscribe
	 * @param groupIds - Optional: specific menu group IDs to listen to. If not provided, listens to all groups.
	 */
	subscribe(observer: MenuObserver, groupIds?: string[]): void {
		this.observers.add(observer);
		if (groupIds && groupIds.length > 0) {
			this.groupFilters.set(observer, new Set(groupIds));
		}
	}

	/**
	 * Unsubscribe an observer from menu click events
	 */
	unsubscribe(observer: MenuObserver): void {
		this.observers.delete(observer);
		this.groupFilters.delete(observer);
	}

	/**
	 * Notify all observers of a menu click event
	 */
	async notify(event: MenuClickEvent): Promise<void> {
		const promises: Promise<void>[] = [];

		for (const observer of this.observers) {
			// Check if observer has group filter
			const filter = this.groupFilters.get(observer);
			if (filter && !filter.has(event.parentGroupId)) {
				continue; // Skip this observer if it's filtered for a different group
			}

			// Notify observer (supports both sync and async)
			const result = observer.onMenuClick(event);
			if (result instanceof Promise) {
				promises.push(result);
			}
		}

		// Wait for all async observers to complete
		if (promises.length > 0) {
			await Promise.all(promises);
		}
	}

	/**
	 * Get the number of subscribed observers
	 */
	getObserverCount(): number {
		return this.observers.size;
	}

	/**
	 * Clear all observers
	 */
	clear(): void {
		this.observers.clear();
		this.groupFilters.clear();
	}
}

