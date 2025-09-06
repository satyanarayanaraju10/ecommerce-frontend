import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Items.css"; // optional if you want separate CSS for items

const Items = () => {
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);

  // Fetch items from backend
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/items"); // your backend API
        setItems(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch items from backend");
      }
    };
    fetchItems();
  }, []);

  // Add item to cart
  const addToCart = (item) => {
    const updatedCart = [...cart, item];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert(`${item.name} added to cart!`);
  };

  return (
    <div className="items-container">
      {items.length === 0 ? (
        <p>No items available</p>
      ) : (
        items.map((item, index) => (
          <div className="item-card" key={index}>
            <img src={item.image} alt={item.name} className="item-image" />
            <h4>{item.name}</h4>
            <p>Price: ₹{item.price}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))
      )}
    </div>
  );
};

export default Items;
