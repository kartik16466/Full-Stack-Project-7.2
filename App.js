// src/App.js
import React from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>🛍 Redux Toolkit Shopping Cart</h1>
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;
