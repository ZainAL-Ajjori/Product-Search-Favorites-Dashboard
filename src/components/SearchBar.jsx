import React from 'react';

function SearchBar({ search, handleSearch }) {
  return (
    <input 
      type="text" 
      placeholder="🔍 Search for a product..." 
      value={search}
      onChange={handleSearch}
      className="search-input"
    />
  );
}

export default SearchBar;