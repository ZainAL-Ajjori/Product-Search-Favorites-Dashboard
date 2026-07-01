import React from 'react';

function CategoryFilter({ categories, category, setCategory }) {
  return (
    <select 
      value={category} 
      onChange={(e) => setCategory(e.target.value)}
      className="category-select"
    >
      {categories.map(cat => (
        <option key={cat} value={cat}>{cat.toUpperCase()}</option>
      ))}
    </select>
  );
}

export default CategoryFilter;