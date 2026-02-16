/**
 * Represents a navigation tab in the Infinity AI system.
 */
export interface Tab {
  /** Unique identifier for the tab */
  id: string;
  /** Display label for the tab */
  label: string;
}

/**
 * Tab navigation system for the Infinity AI application.
 * Manages tabs and active tab state in the left navigation.
 */
export interface TabNavigation {
  /** Array of all available tabs */
  tabs: Tab[];
  /** ID of the currently active tab */
  activeTabId: string;

  /**
   * Gets the currently active tab.
   * @returns The active tab object
   */
  getActiveTab(): Tab;

  /**
   * Sets the active tab by ID.
   * @param tabId - The ID of the tab to activate
   * @throws Error if the tab ID is invalid
   */
  setActiveTab(tabId: string): void;

  /**
   * Gets all available tabs.
   * @returns A copy of the tabs array
   */
  getTabs(): Tab[];

  /**
   * Checks if a tab is currently active.
   * @param tabId - The ID of the tab to check
   * @returns True if the tab is active, false otherwise
   */
  isTabActive(tabId: string): boolean;

  /**
   * Gets a tab by its ID.
   * @param tabId - The ID of the tab to retrieve
   * @returns The tab object or undefined if not found
   */
  getTabById(tabId: string): Tab | undefined;
}

/**
 * Default tabs for the Infinity AI system.
 * Includes the 'wow test' tab in the left navigation.
 *
 * @returns Array of default tab configurations
 */
export function getDefaultTabs(): Tab[] {
  return [
    {
      id: 'home',
      label: 'Home'
    },
    {
      id: 'wow-test',
      label: 'wow test'
    },
    {
      id: 'settings',
      label: 'Settings'
    }
  ];
}

/**
 * Validates that a tab ID exists in the provided tabs array.
 *
 * @param tabId - The tab ID to validate
 * @param tabs - Array of available tabs
 * @throws Error if the tab ID is invalid or empty
 */
function validateTabId(tabId: string, tabs: Tab[]): void {
  if (!tabId || tabId.trim().length === 0) {
    throw new Error('Invalid tab id: tab id cannot be empty');
  }

  const tabExists = tabs.some(tab => tab.id === tabId);
  if (!tabExists) {
    throw new Error(`Invalid tab id: "${tabId}" does not exist`);
  }
}

/**
 * Creates a new tab navigation instance for the Infinity AI system.
 *
 * @param initialActiveTabId - Optional ID of the tab to set as active initially.
 *                             If not provided, the first tab will be active.
 * @returns A new TabNavigation instance
 * @throws Error if the initial tab ID is invalid
 *
 * @example
 * ```typescript
 * // Create navigation with first tab active
 * const nav = createTabNavigation();
 *
 * // Create navigation with 'wow test' tab active
 * const navWithWowTest = createTabNavigation('wow-test');
 * ```
 */
export function createTabNavigation(initialActiveTabId?: string): TabNavigation {
  const tabs = getDefaultTabs();
  const activeTabId = initialActiveTabId ?? tabs[0].id;

  // Validate the initial active tab ID
  validateTabId(activeTabId, tabs);

  let currentActiveTabId = activeTabId;

  return {
    tabs,
    activeTabId: currentActiveTabId,

    getActiveTab(): Tab {
      const activeTab = tabs.find(tab => tab.id === currentActiveTabId);
      // This should never happen if validation is working correctly
      if (!activeTab) {
        throw new Error(`Active tab "${currentActiveTabId}" not found`);
      }
      return activeTab;
    },

    setActiveTab(tabId: string): void {
      validateTabId(tabId, tabs);
      currentActiveTabId = tabId;
      this.activeTabId = tabId;
    },

    getTabs(): Tab[] {
      // Return a copy to prevent external mutation
      return [...tabs];
    },

    isTabActive(tabId: string): boolean {
      return currentActiveTabId === tabId;
    },

    getTabById(tabId: string): Tab | undefined {
      return tabs.find(tab => tab.id === tabId);
    }
  };
}
