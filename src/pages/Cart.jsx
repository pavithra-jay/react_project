import React from "react";
import { useShop } from "../context/useShop";
import { useNavigate } from "react-router-dom";
import "../data/styles/cart.css"


export default function Cart() {
  
  const navigate = useNavigate();

  const { cart, removeFromCart, increaseQty, decreaseQty } = useShop();

 if (!cart || cart.length === 0) {
    return (
      <div className="empty-cart-container">
        <div className="empty-cart-card">
          <h2>🛒 Your cart is empty!</h2>
          <p>Browse our products and add items to your cart to checkout.</p>
          <button
            className="continue-btn"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  
  }

  return (
    <div className="cart-container">
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} />

          <div className="cart-details">
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>

            <div className="qty-controls">
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>
          </div>

          <button
            className="remove-btn"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}
      <div style={{ textAlign: "right", marginTop: "20px" }}>
        
  <button
    onClick={() => navigate("/checkout")}
    style={{
      padding: "10px 18px",
      background: "#2e7d32",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "1rem"
    }}
  >
    Proceed to Checkout
  </button>
</div>

    </div>
  );
}
