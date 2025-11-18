<!-- fbb6cb85-0c9e-4088-adea-93d8f655e3f4 21feee7d-c2f5-46f9-9813-0d5ccff0251e -->
# Menu System with Hybrid Design Patterns

## Architecture Overview

A flexible menu system using **Strategy + Command + Observer** patterns:

- **Strategy Pattern**: Menu group strategies that generate hierarchical menu items per route
- **Command Pattern**: Encapsulates menu click actions (not navigation-focused)
- **Observer Pattern**: Notifies listeners of menu click events
- **Hierarchical Structure**: Support for parent menu items with sub-menus
- Route-based: Menus change dynamically based on current route

## Key Requirements

1. Menus are NOT navigation items - they are action-based menu groups
2. Multiple menu groups per route (e.g., "User" menu, "About" menu)
3. Hierarchical structure: any menu item can have sub-items
4. Route-based: menus appear/disappear based on route changes
5. No active state tracking needed

## File Structure

```
src/lib/menu/
├── menu-types.ts           # TypeScript interfaces and types
├── menu-strategy.ts        # Strategy pattern: menu group strategies
├── menu-command.ts         # Command pattern: click action encapsulation
├── menu-observers.ts       # Observer pattern: click event notifications
├── menu-manager.ts         # Main menu manager coordinating patterns
├── menu-config.ts          # Menu configurations and route mappings
└── index.ts                # Public API exports
```

## Implementation Details

### 1. Type Definitions (`menu-types.ts`)

- `MenuItem` interface: 
  - id, label, icon (optional), visible, enabled
  - command: MenuCommand (action to execute)
  - children?: MenuItem[] (sub-menu items for hierarchical structure)
- `MenuGroup` interface: 
  - id, label, strategy: MenuStrategy
  - Represents a top-level menu group (e.g., "User", "About")
- `MenuStrategy` interface: `generateMenuItems(context: MenuContext): MenuItem[]`
- `MenuCommand` interface: `execute(context: MenuContext): Promise<void> | void`
- `MenuContext` interface: route, user, timestamp, currentPath
- `MenuClickEvent` interface: menuItemId, command, context, parentGroupId
- `MenuObserver` interface: `onMenuClick(event: MenuClickEvent): void`

### 2. Strategy Pattern (`menu-strategy.ts`)

- `MenuStrategy` abstract class/interface
- Each strategy generates menu items for a specific menu group
- Example strategies:
  - `UserMenuStrategy`: Generates "User" menu group with "Sign-Out" sub-item
  - `AboutMenuStrategy`: Generates "About" menu group with "Developer", "version" sub-items
- Multiple strategies can be registered per route
- Strategy registry: route -> MenuGroup[] (multiple groups per route)

### 3. Command Pattern (`menu-command.ts`)

- `MenuCommand` abstract class: execute(), undo() (optional)
- Concrete commands:
  - `ActionCommand`: Handles custom actions (e.g., sign out, show version)
  - `NavigateCommand`: Handles navigation (if needed, but not primary use)
  - `CompositeCommand`: Combines multiple commands
- Commands are action-focused, not navigation-focused

### 4. Observer Pattern (`menu-observers.ts`)

- `MenuObserverManager` class: subscribe, unsubscribe, notify
- Supports multiple observers
- Async observer support
- Event filtering capabilities
- Observers can listen to specific menu groups or all groups

### 5. Menu Manager (`menu-manager.ts`)

- `MenuManager` class coordinating all patterns:
  - `getMenuGroups(route: string, context: MenuContext): MenuGroup[]` - Returns all menu groups for route
  - `handleMenuClick(item: MenuItem, group: MenuGroup, context: MenuContext): void` - Executes Command, notifies Observers
  - `registerMenuGroup(route: string, group: MenuGroup): void` - Register menu group for route
  - `registerObserver(observer: MenuObserver): void`
  - `getMenuItemsForGroup(group: MenuGroup, context: MenuContext): MenuItem[]` - Get items from strategy

### 6. Menu Configuration (`menu-config.ts`)

- Route-to-menu-group mappings
- Example configuration for route '/':
  - UserMenuGroup with UserMenuStrategy
  - AboutMenuGroup with AboutMenuStrategy
- Command factory configurations
- Example: SignOutCommand, ShowDeveloperCommand, ShowVersionCommand

### 7. Integration (`app-menu.svelte`)

- Use `page` from `$app/state` to access current route pathname: `$page.url.pathname`
- Initialize MenuManager with menu group configurations
- Subscribe observers if needed
- Render menu groups and hierarchical menu items
- Handle route changes reactively using Svelte's reactivity with `$app/state`

### 8. Protected Layout Integration (`(protected)/+layout.svelte`)

- Import and render `AppMenu` component
- Pass user context from layout server load
- Menu automatically updates when route changes

## Design Patterns Used

1. **Strategy Pattern**: Different menu group strategies per route
2. **Command Pattern**: Encapsulates click actions (sign out, show info, etc.)
3. **Observer Pattern**: Loose coupling for click event notifications
4. **Factory Pattern** (implicit): Command and menu group creation

## Key Features

- Route-based menu groups (menus appear/disappear based on route)
- Hierarchical menu structure (parent items with sub-items)
- Multiple menu groups per route
- Action-based commands (not navigation-focused)
- No active state tracking
- Easy to extend: add new strategies, commands, observers
- Type-safe with TypeScript
- Simple API: `getMenuGroups(route, context)` and `handleMenuClick(item, group, context)`
- Reactive to route changes

## Example Usage

For route '/':

- UserMenuGroup (UserMenuStrategy)
  - Sign-Out (SignOutCommand)
- AboutMenuGroup (AboutMenuStrategy)
  - Developer (ShowDeveloperCommand)
  - version (ShowVersionCommand)

### To-dos

- [ ] Create menu-types.ts with MenuItem, MenuState, MenuClickEvent, and MenuObserver interfaces
- [ ] Implement MenuObserverManager class with subscribe/unsubscribe/notify methods
- [ ] Implement MenuStateMachine class with state management, route-to-state mapping, and click handling
- [ ] Create menu-config.ts with default menu states and route mappings for protected routes
- [ ] Create index.ts to export public API (MenuStateMachine, types, observer manager)
- [ ] Update app-menu.svelte to use state machine, get current route, and render menu items
- [x] Integrate AppMenu component into (protected)/+layout.svelte