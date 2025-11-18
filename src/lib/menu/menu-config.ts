import type { MenuGroup, MenuItem } from './menu-types.js';
import { BaseMenuStrategy } from './menu-strategy.js';
import { MenuCommandFactory } from './menu-command.js';
import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import type { MenuContext } from './menu-types.js';
import type { MenuManager } from './menu-manager.js';

/**
 * Create Sign-Out command
 */
function createSignOutCommand() {
	return MenuCommandFactory.createAction(async () => {
		// Sign out logic - this will need to be adapted based on your auth setup
		// For now, we'll navigate to logout endpoint
		await goto(resolve('/auth/logout'));
	});
}

/**
 * Create Show Developer command
 */
function createShowDeveloperCommand() {
	return MenuCommandFactory.createAction(() => {
		// Show developer information
		console.log('Developer information');
		// You can implement a modal, toast, or other UI feedback here
		alert('Developer: Worapol Buraphan');
	});
}

/**
 * Create Show Version command
 */
function createShowVersionCommand() {
	return MenuCommandFactory.createAction(() => {
		// Show version information
		console.log('Version information');
		// You can implement a modal, toast, or other UI feedback here
		alert('Version: 1.0.0');
	});
}

/**
 * User menu strategy implementation
 */
class UserMenuStrategy extends BaseMenuStrategy {
	generateMenuItems(context: MenuContext): MenuItem[] {
		// Context is available for future use (e.g., user-based menu filtering)
		void context;
		return [
			{
				id: 'user-sign-out',
				label: 'Sign-Out',
				visible: true,
				enabled: true,
				command: createSignOutCommand()
			}
		];
	}
}

/**
 * About menu strategy implementation
 */
class AboutMenuStrategy extends BaseMenuStrategy {
	generateMenuItems(context: MenuContext): MenuItem[] {
		// Context is available for future use (e.g., user-based menu filtering)
		void context;
		return [
			{
				id: 'about-developer',
				label: 'Developer',
				visible: true,
				enabled: true,
				command: createShowDeveloperCommand()
			},
			{
				id: 'about-version',
				label: 'version',
				visible: true,
				enabled: true,
				command: createShowVersionCommand()
			}
		];
	}
}

/**
 * Create menu groups for route '/'
 */
export function createRootMenuGroups(): MenuGroup[] {
	return [
		{
			id: 'user-menu',
			label: 'User',
			strategy: new UserMenuStrategy()
		},
		{
			id: 'about-menu',
			label: 'About',
			strategy: new AboutMenuStrategy()
		}
	];
}

/**
 * Initialize menu configuration
 * This function sets up all route-to-menu-group mappings
 */
export function initializeMenuConfig(menuManager: MenuManager): void {
	// Register menu groups for route '/'
	menuManager.registerMenuGroups('/', createRootMenuGroups());

	// Add more route configurations here as needed
	// Example:
	// menuManager.registerMenuGroups('/dashboard', createDashboardMenuGroups());
}

