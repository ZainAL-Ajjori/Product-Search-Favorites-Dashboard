import React from 'react';

function Header({ favoritesCount }) {
  return (
    <header className="header">
      <h1>🛍️ Product Search & Favorites</h1>
      <div className="favorites-counter">
        ❤️ Favorites: {favoritesCount}
      </div>
    </header>
  );
}

export default Header;