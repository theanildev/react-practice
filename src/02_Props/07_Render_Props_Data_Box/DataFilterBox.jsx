import { useState } from 'react';

// Headless filter component: manages query/category state and calls children(renderState)
export default function DataFilterBox({ items, children }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(items.map((item) => item.category)))];

  const normalized = query.trim().toLowerCase();
  const filteredItems = items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesQuery =
      !normalized ||
      item.title.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized);
    return matchesCategory && matchesQuery;
  });

  return children({
    query,
    setQuery,
    category,
    setCategory,
    categories,
    filteredItems,
    totalCount: items.length,
    reset: () => {
      setQuery('');
      setCategory('All');
    },
  });
}
