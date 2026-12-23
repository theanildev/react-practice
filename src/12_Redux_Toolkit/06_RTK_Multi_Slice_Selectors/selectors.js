import { createSelector } from '@reduxjs/toolkit';

// Basic input selectors reading individual slices
export const selectAuth = (state) => state.auth;
export const selectInventoryItems = (state) => state.inventory.items;
export const selectFilters = (state) => state.filters;

/**
 * Factory creates memoized selectors scoped per store instance so
 * recomputation counts stay isolated when switching questions.
 */
export function makeInventorySelectors() {
  let computeCount = 0;

  const selectFilteredInventory = createSelector(
    [selectInventoryItems, selectFilters],
    (items, filters) => {
      const term = filters.search.trim().toLowerCase();
      return items.filter((item) => {
        const matchesTerm =
          !term || item.name.toLowerCase().includes(term) || item.id.toLowerCase().includes(term);
        const matchesCat = filters.category === 'All' || item.category === filters.category;
        const matchesLow = !filters.lowStockOnly || item.stock <= filters.threshold;
        return matchesTerm && matchesCat && matchesLow;
      });
    }
  );

  const selectInventoryStats = createSelector(
    [selectFilteredInventory, (state) => state.filters.threshold],
    (filteredItems, threshold) => {
      computeCount += 1;
      const lowStockCount = filteredItems.filter((item) => item.stock <= threshold).length;
      const totalUnits = filteredItems.reduce((sum, item) => sum + item.stock, 0);
      const totalValue = filteredItems.reduce((sum, item) => sum + item.stock * item.unitPrice, 0);

      return {
        skuCount: filteredItems.length,
        lowStockCount,
        totalUnits,
        totalValue,
        computeCount,
      };
    }
  );

  return { selectFilteredInventory, selectInventoryStats };
}
