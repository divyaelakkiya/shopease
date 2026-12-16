import { useState } from 'react';
import './App.css';

const SAMPLE_PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', price: 2499, category: 'Electronics' },
  { id: 2, name: 'Running Shoes', price: 1899, category: 'Footwear' },
  { id: 3, name: 'Cotton T-Shirt', price: 599, category: 'Clothing' },
  { id: 4, name: 'Smart Watch', price: 3299, category: 'Electronics' },
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      {/* Navbar */}
      <header style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        <h1>Welcome to ShopEase</h1>
        <h2>Cart: {cart.length} items</h2>
      </header>

      {/* Product Grid */}
      <main style={{ marginTop: '20px' }}>
        <h3>Featured Products</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {SAMPLE_PRODUCTS.map((item) => (
            <div key={item.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
              <h4>{item.name}</h4>
              <p style={{ color: '#666' }}>{item.category}</p>
              <p><strong>₹{item.price}</strong></p>
              <button onClick={() => addToCart(item)} style={{ padding: '8px 12px', cursor: 'pointer' }}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;