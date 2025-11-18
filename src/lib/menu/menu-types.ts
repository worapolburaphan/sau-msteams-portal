import type { User } from '@supabase/supabase-js';

/**
 * Menu context containing route and user information
 */
export interface MenuContext {
	route: string;
	user: User | null;
	timestamp: number;
	currentPath: string;
}

/**
 * Menu command interface for executing menu actions
 */
export interface MenuCommand {
	execute(context: MenuContext): Promise<void> | void;
	undo?(context: MenuContext): Promise<void> | void;
}

/**
 * Menu item with hierarchical support (can have children)
 */
export interface MenuItem {
	id: string;
	label: string;
	icon?: string;
	visible: boolean;
	enabled: boolean;
	command: MenuCommand;
	children?: MenuItem[];
}

/**
 * Menu strategy interface for generating menu items
 */
export interface MenuStrategy {
	generateMenuItems(context: MenuContext): MenuItem[];
}

/**
 * Menu group representing a top-level menu (e.g., "User", "About")
 */
export interface MenuGroup {
	id: string;
	label: string;
	strategy: MenuStrategy;
}

/**
 * Menu click event for observer notifications
 */
export interface MenuClickEvent {
	menuItemId: string;
	command: MenuCommand;
	context: MenuContext;
	parentGroupId: string;
}

/**
 * Menu observer interface for listening to menu click events
 */
export interface MenuObserver {
	onMenuClick(event: MenuClickEvent): void | Promise<void>;
}

