import React from 'react';

// Bonus: React.memo prevents re-rendering unless props change
const ProductCard = React.memo(({ product, isFavorite, onFavorite }) => {
  return (
    <div className="card">
      <div className="card-image-container">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="card-content">
        <h4 className="product-name">{product.title}</h4>
        <span className="product-category">📂 {product.category}</span>
        <p className="product-price">💲{product.price}</p>
        
        <button 
          className={`fav-btn ${isFavorite ? 'remove-fav' : 'add-fav'}`}
          onClick={() => onFavorite(product.id)}
        >
          {isFavorite ? '💔 Remove' : '❤️ Add'}
        </button>
      </div>
    </div>
  );
});

export default ProductCard;