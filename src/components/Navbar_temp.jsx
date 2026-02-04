import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useShop } from "../context/useShop.js";
import { useAuth } from "../context/AuthContext_temp";
import { categories } from "../data/products.js";
import { FaSearch, FaSignOutAlt } from "react-icons/fa";
import "../data/styles/navbar.css";

export default function Navbar() {
  const [showCategories, setShowCategories] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const auth = useAuth();
  const shop = useShop();

  const user = auth?.user;

  // ✅ Cart count derived directly from cart array
  const cartCount = shop?.cart.reduce((sum, item) => sum + item.qty, 0) ?? 0;
  const wishlistCount = shop?.wishlist?.length ?? 0;
  const setSearchQuery = shop?.setSearchQuery ?? (() => {});
  const filterByCategory = shop?.filterByCategory ?? (() => {});
  const showAll = shop?.showAll ?? (() => {});

  const handleLogout = () => {
    auth?.logout?.();
    navigate("/login");
  };

  const ensureUserHome = () => {
    if (location.pathname.startsWith("/admin")) {
      navigate("/");
    }
  };

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="navbar-left">
        <div
          className="logo"
          onClick={() => {
            showAll();
            navigate(user?.role === "admin" ? "/admin" : "/");
          }}
        >
          🌱 OrganicMart
        </div>

        <div className={`search-container ${searchFocused ? "focused" : ""}`}>
          <input
            type="text"
            placeholder="Search products..."
            className="search-bar"
            onChange={(e) => {
              ensureUserHome();
              setSearchQuery(e.target.value);
            }}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <FaSearch className="search-icon" />
        </div>
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        <div
          className="categories nav-item"
          onClick={() => setShowCategories(!showCategories)}
        >
          Categories ▾
          {showCategories && (
            <div className="dropdown horizontal-dropdown">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className="dropdown-item"
                  onClick={() => {
                    navigate("/");
                    filterByCategory(cat);
                    setShowCategories(false);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        <Link to="/wishlist" className="nav-item">
          ❤️ Wishlist ({wishlistCount})
        </Link>

        {/* ✅ Cart count reactive */}
        <Link to="/cart" className="nav-item">
          🛒 Cart ({cartCount})
        </Link>

        {user?.role === "admin" && (
          <Link to="/admin" className="nav-item">
            📊 Dashboard
          </Link>
        )}

        {user && (
          <button className="nav-item logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        )}
      </div>
    </nav>
  );
}
