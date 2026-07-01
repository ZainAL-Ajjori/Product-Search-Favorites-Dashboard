import React, { useState, useEffect, useMemo, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');
  const [favorites, setFavorites] = useState(new Set());

  // 1. Fetching Data - useEffect
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error('Failed to fetch data');
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Extract unique categories from products
  const categories = useMemo(() => {
    return ['All', ...new Set(products.map(p => p.category))];
  }, [products]);

  // 7. Memoizing Functions - useCallback
  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const handleFavorite = useCallback((id) => {
    setFavorites(prevFavorites => {
      const newFavorites = new Set(prevFavorites);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  }, []);

  // 4. Performance Optimization - useMemo (Filtering & Sorting)
  const filteredProducts = useMemo(() => {
    let result = products;

    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }

    if (search) {
      result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    }

    if (sortOrder === 'asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, search, category, sortOrder]);

  // Bonus: Total Price - useMemo
  const totalPrice = useMemo(() => {
    return filteredProducts.reduce((sum, p) => sum + p.price, 0).toFixed(2);
  }, [filteredProducts]);

  if (loading) return <div className="status-msg">⏳ Loading products...</div>;
  if (error) return <div className="status-msg error">❌ Error: {error}</div>;

  return (
    <div className="container">
      <Header favoritesCount={favorites.size} />
      
      <div className="controls">
        <SearchBar search={search} handleSearch={handleSearch} />
        <CategoryFilter 
          categories={categories} 
          category={category} 
          setCategory={setCategory} 
        />
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="sort-select">
          <option value="default">Sort by Price</option>
          <option value="asc">Price ↑ (Low to High)</option>
          <option value="desc">Price ↓ (High to Low)</option>
        </select>
      </div>

      <div className="total-price">
        <h3>Total Price of Visible Products: ${totalPrice}</h3>
      </div>

      <ProductList 
        products={filteredProducts} 
        favorites={favorites} 
        handleFavorite={handleFavorite} 
      />
    </div>
  );
}

export default App;