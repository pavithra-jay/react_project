import React from "react";
import { useShop } from "../context/useShop";
import { useNavigate } from "react-router-dom";

import "../data/styles/wishlist.css"

export default function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useShop();
  const navigate = useNavigate();

 if (!wishlist || wishlist.length === 0) {
    return (
      <div className="empty-cart-container">
        <div className="empty-cart-card">
          <h2>💖 Your wishlist is empty!</h2>
          <p>Add products you love to your wishlist and find them easily later.</p>
          <button
            className="continue-btn"
            onClick={() => navigate("/")}
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-container">
      {wishlist.map((item) => (
        <div key={item.id} className="wishlist-item">
          <img src={item.image} alt={item.name} />

          <div>
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>

            <button onClick={() => addToCart(item)}>Add to Cart</button>
<button className="remove-btn" onClick={() => removeFromWishlist(item.id)}>
  Remove
</button>

          </div>
        </div>
      ))}
    </div>
  );
}
