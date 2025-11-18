import type { MenuContext, MenuCommand } from './menu-types.js';

/**
 * Abstract base class for menu commands
 */
export abstract class BaseMenuCommand implements MenuCommand {
	abstract execute(context: MenuContext): Promise<void> | void;
	undo?(context: MenuContext): Promise<void> | void;
}

/**
 * Action command for custom actions (e.g., sign out, show version, navigation)
 * For navigation, use ActionCommand with goto() from $app/navigation
 */
export class ActionCommand extends BaseMenuCommand {
	private action: (context: MenuContext) => Promise<void> | void;

	constructor(action: (context: MenuContext) => Promise<void> | void) {
		super();
		this.action = action;
	}

	execute(context: MenuContext): Promise<void> | void {
		return this.action(context);
	}
}

/**
 * Composite command that combines multiple commands
 */
export class CompositeCommand extends BaseMenuCommand {
	private commands: MenuCommand[];

	constructor(commands: MenuCommand[]) {
		super();
		this.commands = commands;
	}

	async execute(context: MenuContext): Promise<void> {
		for (const command of this.commands) {
			await command.execute(context);
		}
	}

	async undo(context: MenuContext): Promise<void> {
		// Execute undo in reverse order
		for (let i = this.commands.length - 1; i >= 0; i--) {
			const command = this.commands[i];
			if (command.undo) {
				await command.undo(context);
			}
		}
	}
}

/**
 * Command factory for creating commands
 */
export class MenuCommandFactory {
	/**
	 * Create an action command
	 * For navigation, pass a function that uses goto() from $app/navigation
	 */
	static createAction(action: (context: MenuContext) => Promise<void> | void): ActionCommand {
		return new ActionCommand(action);
	}

	/**
	 * Create a composite command
	 */
	static createComposite(commands: MenuCommand[]): CompositeCommand {
		return new CompositeCommand(commands);
	}
}

