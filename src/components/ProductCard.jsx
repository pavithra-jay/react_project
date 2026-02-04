import React from "react";
import { useState } from "react";
import { useShop } from "../context/useShop";
import "../data/styles/productCard.css";

export default function ProductCard({ product }) {
  const { addToCart, addToWishlist } = useShop();
  const [clickedCart, setClickedCart] = useState(false);
  const [clickedWish, setClickedWish] = useState(false);

  const discountedPrice = (product.price - (product.price * (product.discount || 0)) / 100).toFixed(0);

  return (
    <div className="product-card">
      <div className="img-box">
        <img src={product.image} alt={product.name} />
      </div>

      <h3>{product.name}</h3>

      <div className="price-section">
        {product.discount > 0 && <span className="original-price">₹{product.price}</span>}
        <span className="discounted-price">₹{discountedPrice}</span>
        {product.discount > 0 && <span className="discount-tag">{product.discount}% OFF</span>}
      </div>

      <div className="actions">
        <button
          className={`add-btn ${clickedCart ? "clicked" : ""}`}
          onClick={() => {
            setClickedCart(true);
            addToCart(product);
            setTimeout(() => setClickedCart(false), 300);
          }}
        >
          Add to Cart
        </button>

        <button
          className={`heart ${clickedWish ? "clicked" : ""}`}
          onClick={() => {
            setClickedWish(true);
            addToWishlist(product);
            setTimeout(() => setClickedWish(false), 300);
          }}
        >
          ❤
        </button>
      </div>
    </div>
  );
}
