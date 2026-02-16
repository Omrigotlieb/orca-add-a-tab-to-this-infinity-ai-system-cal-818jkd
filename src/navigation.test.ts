import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  TabNavigation,
  Tab,
  getDefaultTabs,
  createTabNavigation
} from './navigation.js';

describe('TabNavigation', () => {
  describe('Tab structure', () => {
    it('should have required tab properties', () => {
      const tabs = getDefaultTabs();
      assert.ok(tabs.length > 0, 'Should have at least one tab');

      tabs.forEach((tab) => {
        assert.ok(tab.id, 'Tab should have an id');
        assert.ok(tab.label, 'Tab should have a label');
        assert.strictEqual(typeof tab.id, 'string', 'Tab id should be a string');
        assert.strictEqual(typeof tab.label, 'string', 'Tab label should be a string');
      });
    });

    it('should include "wow test" tab', () => {
      const tabs = getDefaultTabs();
      const wowTestTab = tabs.find((tab) => tab.label === 'wow test');

      assert.ok(wowTestTab, 'Should have a tab with label "wow test"');
      if (wowTestTab) {
        assert.strictEqual(wowTestTab.id, 'wow-test', 'wow test tab should have id "wow-test"');
      }
    });

    it('should have unique tab ids', () => {
      const tabs = getDefaultTabs();
      const ids = tabs.map((tab) => tab.id);
      const uniqueIds = new Set(ids);

      assert.strictEqual(ids.length, uniqueIds.size, 'All tab ids should be unique');
    });
  });

  describe('TabNavigation creation', () => {
    it('should create navigation with default tabs', () => {
      const nav = createTabNavigation();

      assert.ok(nav, 'Should create navigation object');
      assert.ok(Array.isArray(nav.tabs), 'Navigation should have tabs array');
      assert.ok(nav.tabs.length > 0, 'Navigation should have at least one tab');
    });

    it('should set first tab as active by default', () => {
      const nav = createTabNavigation();

      assert.ok(nav.activeTabId, 'Should have an active tab');
      assert.strictEqual(nav.activeTabId, nav.tabs[0].id, 'First tab should be active by default');
    });

    it('should allow custom initial active tab', () => {
      const nav = createTabNavigation('wow-test');

      assert.strictEqual(nav.activeTabId, 'wow-test', 'Should set custom active tab');
    });

    it('should throw error for invalid initial tab id', () => {
      assert.throws(
        () => createTabNavigation('non-existent-tab'),
        /Invalid tab id/,
        'Should throw error for invalid tab id'
      );
    });
  });

  describe('Tab navigation methods', () => {
    it('should get active tab', () => {
      const nav = createTabNavigation();
      const activeTab = nav.getActiveTab();

      assert.ok(activeTab, 'Should return active tab');
      assert.strictEqual(activeTab.id, nav.activeTabId, 'Active tab id should match');
    });

    it('should set active tab by id', () => {
      const nav = createTabNavigation();
      const wowTestTab = nav.tabs.find((tab) => tab.id === 'wow-test');
      assert.ok(wowTestTab, 'wow-test tab should exist');

      nav.setActiveTab('wow-test');

      assert.strictEqual(nav.activeTabId, 'wow-test', 'Active tab should be updated');
      assert.strictEqual(nav.getActiveTab().id, 'wow-test', 'getActiveTab should return wow-test');
    });

    it('should throw error when setting invalid tab id', () => {
      const nav = createTabNavigation();

      assert.throws(
        () => nav.setActiveTab('invalid-id'),
        /Invalid tab id/,
        'Should throw error for invalid tab id'
      );
    });

    it('should not change active tab on error', () => {
      const nav = createTabNavigation();
      const originalActiveId = nav.activeTabId;

      try {
        nav.setActiveTab('invalid-id');
      } catch (error) {
        // Expected error
      }

      assert.strictEqual(nav.activeTabId, originalActiveId, 'Active tab should remain unchanged after error');
    });

    it('should get all tabs', () => {
      const nav = createTabNavigation();
      const tabs = nav.getTabs();

      assert.ok(Array.isArray(tabs), 'Should return array');
      assert.ok(tabs.length > 0, 'Should have tabs');
      assert.strictEqual(tabs.length, nav.tabs.length, 'Should return all tabs');
    });

    it('should return immutable tabs array', () => {
      const nav = createTabNavigation();
      const tabs1 = nav.getTabs();
      const tabs2 = nav.getTabs();

      assert.notStrictEqual(tabs1, tabs2, 'Should return new array each time');
      assert.deepStrictEqual(tabs1, tabs2, 'Arrays should have same content');
    });
  });

  describe('Tab content and rendering', () => {
    it('should check if tab is active', () => {
      const nav = createTabNavigation('wow-test');

      assert.strictEqual(nav.isTabActive('wow-test'), true, 'wow-test should be active');
      assert.strictEqual(nav.isTabActive(nav.tabs[0].id), false, 'First tab should not be active');
    });

    it('should return tab by id', () => {
      const nav = createTabNavigation();
      const tab = nav.getTabById('wow-test');

      assert.ok(tab, 'Should return tab');
      if (tab) {
        assert.strictEqual(tab.id, 'wow-test', 'Should return correct tab');
        assert.strictEqual(tab.label, 'wow test', 'Tab should have correct label');
      }
    });

    it('should return undefined for non-existent tab', () => {
      const nav = createTabNavigation();
      const tab = nav.getTabById('non-existent');

      assert.strictEqual(tab, undefined, 'Should return undefined for non-existent tab');
    });
  });

  describe('Edge cases and validation', () => {
    it('should handle empty string tab id', () => {
      const nav = createTabNavigation();

      assert.throws(
        () => nav.setActiveTab(''),
        /Invalid tab id/,
        'Should throw error for empty string'
      );
    });

    it('should validate tab structure', () => {
      const tabs = getDefaultTabs();

      tabs.forEach((tab) => {
        assert.ok(tab.id.length > 0, 'Tab id should not be empty');
        assert.ok(tab.label.length > 0, 'Tab label should not be empty');
      });
    });

    it('should have at least 2 tabs in default configuration', () => {
      const tabs = getDefaultTabs();

      assert.ok(tabs.length >= 2, 'Should have at least 2 tabs for navigation to be useful');
    });
  });
});
