/**
 * Example usage of the Infinity AI tab navigation system.
 * Demonstrates how to create and interact with the navigation.
 */

import { createTabNavigation } from './navigation.js';

// Create a navigation instance with default tabs
const navigation = createTabNavigation();

console.log('Infinity AI - Tab Navigation System');
console.log('===================================\n');

// Display all available tabs
console.log('Available tabs:');
navigation.getTabs().forEach((tab, index) => {
  const isActive = navigation.isTabActive(tab.id);
  console.log(`${index + 1}. ${tab.label}${isActive ? ' (active)' : ''}`);
});

console.log('\n--- Navigating to "wow test" tab ---\n');

// Navigate to the "wow test" tab
navigation.setActiveTab('wow-test');

console.log('Active tab:', navigation.getActiveTab().label);
console.log('Is "wow test" active?', navigation.isTabActive('wow-test'));

console.log('\n--- Tab information ---\n');

// Get specific tab information
const wowTestTab = navigation.getTabById('wow-test');
if (wowTestTab) {
  console.log('Tab ID:', wowTestTab.id);
  console.log('Tab Label:', wowTestTab.label);
}

// Demonstrate error handling
console.log('\n--- Error handling example ---\n');
try {
  navigation.setActiveTab('non-existent-tab');
} catch (error) {
  console.log('Caught error:', (error as Error).message);
}

console.log('\n✓ Navigation system working correctly!');
