import image from './assets/1.jpg'
import image1 from './assets/2.jpg'
import image4 from './assets/4.jpg'
import image5 from './assets/5.jpg'
import React, { useState, useEffect } from "react";


function Shop() {
  const productsData = [
    { id: 1, name: "Laptop", price: 85000, image: image },
    { id: 2, name: "Smartphone", price: 15000, image: image1 },
    { id: 3, name: "Headphones", price: 30000, image: image4 },
    { id: 4, name: "Camera", price: 60000, image: image5 }
  ];

  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  // Update total whenever cart changes
  useEffect(() => {
    const sum = cart.reduce((acc, product) => acc + product.price, 0);
    setTotal(sum);
  }, [cart]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <h2>Products</h2>
      <div className="products-grid">
        {productsData.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Price: {product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h3>Cart ({cart.length} items)</h3>
        <ul>
          {cart.map((item, index) => (
            <li key={index}>{item.name} - {item.price}</li>
          ))}
        </ul>
        <h4>Total: {total}</h4>
      </div>
    </div>
  );
}

export default Shop;
