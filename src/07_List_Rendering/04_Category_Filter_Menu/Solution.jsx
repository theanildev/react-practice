import React, { useMemo, useState } from 'react';

const MENU_ITEMS = [
  { id: 1, name: 'Bruschetta Trio', category: 'Starters', price: 9.5, vegetarian: true, desc: 'Toasted sourdough topped with tomato, basil, and garlic.' },
  { id: 2, name: 'Crispy Calamari', category: 'Starters', price: 12.0, vegetarian: false, desc: 'Lightly battered rings served with lemon aioli.' },
  { id: 3, name: 'Mushroom Risotto', category: 'Mains', price: 18.5, vegetarian: true, desc: 'Creamy Arborio rice with roasted wild mushrooms.' },
  { id: 4, name: 'Herb Roast Chicken', category: 'Mains', price: 21.0, vegetarian: false, desc: 'Slow-roasted half chicken with rosemary potatoes.' },
  { id: 5, name: 'Smoked Ribeye', category: 'Grill', price: 32.0, vegetarian: false, desc: 'Char-grilled steak with garlic herb butter.' },
  { id: 6, name: 'Grilled Salmon', category: 'Grill', price: 26.5, vegetarian: false, desc: 'Cedar-plank fillet with charred asparagus.' },
  { id: 7, name: 'Margherita Flatbread', category: 'Mains', price: 15.0, vegetarian: true, desc: 'San Marzano sauce, fresh mozzarella, and sweet basil.' },
  { id: 8, name: 'Tiramisu Cup', category: 'Desserts', price: 8.5, vegetarian: true, desc: 'Espresso-soaked ladyfingers layered with mascarpone.' },
  { id: 9, name: 'Dark Chocolate Tart', category: 'Desserts', price: 9.0, vegetarian: true, desc: 'Rich ganache filling with sea salt flakes.' },
];

const CATEGORIES = ['All', ...new Set(MENU_ITEMS.map((item) => item.category))];

export default function Solution() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);

  const vegFiltered = useMemo(
    () => (vegOnly ? MENU_ITEMS.filter((item) => item.vegetarian) : MENU_ITEMS),
    [vegOnly]
  );

  const countsByCategory = useMemo(() => {
    const counts = { All: vegFiltered.length };
    for (const item of vegFiltered) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [vegFiltered]);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return vegFiltered;
    return vegFiltered.filter((item) => item.category === selectedCategory);
  }, [vegFiltered, selectedCategory]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setVegOnly(false);
  };

  return (
    <div className="demo-stack">
      <div className="demo-between">
        <div>
          <h3 className="demo-title">Bistro Menu</h3>
          <p className="demo-subtitle">
            Filter by category pill and toggle vegetarian-only dishes.
          </p>
        </div>

        <label className="demo-row demo-card-muted" style={{ padding: '8px 12px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => setVegOnly(e.target.checked)}
          />
          <span style={{ fontWeight: 600, fontSize: 13 }}>Vegetarian Only</span>
        </label>
      </div>

      {/* Category Pills with Counts */}
      <div className="demo-row">
        {CATEGORIES.map((category) => {
          const count = countsByCategory[category] || 0;
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={`demo-pill-btn ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}{' '}
              <span
                className="demo-badge demo-badge-slate"
                style={{
                  marginLeft: 6,
                  padding: '0 6px',
                  fontSize: 11,
                  background: isActive ? 'rgba(255,255,255,0.22)' : undefined,
                  color: isActive ? '#fff' : undefined,
                }}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Menu Grid or Empty State */}
      {visibleItems.length === 0 ? (
        <div className="demo-card demo-stack" style={{ alignItems: 'center', textAlign: 'center', padding: 28 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>No matching dishes found</div>
          <p className="demo-muted" style={{ margin: 0 }}>
            There are no {vegOnly ? 'vegetarian ' : ''}items under{' '}
            <strong>{selectedCategory}</strong>.
          </p>
          <button type="button" className="demo-btn demo-btn-primary" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="demo-grid">
          {visibleItems.map((item) => (
            <div key={item.id} className="demo-card demo-stack">
              <div className="demo-between">
                <span className="demo-badge demo-badge-slate">{item.category}</span>
                {item.vegetarian ? (
                  <span className="demo-badge demo-badge-green">Veg</span>
                ) : (
                  <span className="demo-badge demo-badge-red">Non-Veg</span>
                )}
              </div>

              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{item.name}</div>
                <p className="demo-muted" style={{ margin: '4px 0 0' }}>
                  {item.desc}
                </p>
              </div>

              <div className="demo-between">
                <span style={{ fontWeight: 700, fontSize: 16 }}>
                  ${item.price.toFixed(2)}
                </span>
                <span className="demo-muted">#{item.id}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
