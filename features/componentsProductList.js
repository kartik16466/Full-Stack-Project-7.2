// src/components/ProductList.js
import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cartSlice';

const products = [
  { id: 1, name: 'Laptop', price: 70000 },
  { id: 2, name: 'Smartphone', price: 30000 },
  { id: 3, name: 'Headphones', price: 2000 },
];

function ProductList() {
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', margin: '20px' }}>
      <h2>🛒 Product List</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: '10px',
              padding: '15px',
              width: '180px',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
            }}
          >
            <h4>{product.name}</h4>
            <p>₹{product.price}</p>
            <button
              onClick={() => dispatch(addToCart(product))}
              style={{
                background: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                padding: '8px 12px',
                cursor: 'pointer',
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
