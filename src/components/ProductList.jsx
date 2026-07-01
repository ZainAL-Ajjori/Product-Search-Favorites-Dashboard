import React from 'react';
import ProductCard from './ProductCard';

function ProductList({ products, favorites, handleFavorite }) {
  if (products.length === 0) {
    return <div className="no-products">No products found.</div>;
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          isFavorite={favorites.has(product.id)}
          onFavorite={handleFavorite}
        />
      ))}
    </div>
  );
}

export default ProductList;