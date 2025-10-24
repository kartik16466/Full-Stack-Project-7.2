// src/components/Cart.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../features/cartSlice';

function Cart() {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) return <p style={{ textAlign: 'center' }}>🛒 Cart is empty</p>;

  return (
    <div style={{ margin: '20px', textAlign: 'center' }}>
      <h2>🧾 Shopping Cart</h2>
      <table style={{ margin: 'auto', borderCollapse: 'collapse', width: '60%' }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>Product</th>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>Price</th>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>Quantity</th>
            <th style={{ border: '1px solid #ddd', padding: '10px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>{item.name}</td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>₹{item.price}</td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))
                  }
                  style={{ width: '50px', textAlign: 'center' }}
                />
              </td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  style={{
                    background: 'red',
                    color: 'white',
                    border: 'none',
                    padding: '6px 10px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                  }}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: '20px' }}>Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;
