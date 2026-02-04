import React from "react";
import Home from "../pages/Home.jsx";
import Cart from "../pages/Cart.jsx"; // Admin preview of cart
import Wishlist from "../pages/Wishlist.jsx";

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <h2>Admin Dashboard</h2>

      {/* Products preview + admin can still update */}
      <Home />

      {/* Cart preview for admin */}
      <div className="admin-cart-preview" style={{ marginTop: "2rem" }}>
        <h3>Cart Preview (Admin)</h3>
        <Cart />
      </div>

      {/* Wishlist preview if needed */}
      <div className="admin-wishlist-preview" style={{ marginTop: "2rem" }}>
        <h3>Wishlist Preview (Admin)</h3>
        <Wishlist />
      </div>
    </div>
  );
}
