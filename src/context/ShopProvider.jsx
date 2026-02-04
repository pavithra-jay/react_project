/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useEffect } from "react";
import { productsData } from "../data/products.js";

// Context
export const ShopContext = createContext(null);

export const ShopProvider = ({ children }) => {
  /* ---------------- Products ---------------- */
  const [allProducts, setAllProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : productsData;
  });

  const [visibleProducts, setVisibleProducts] = useState(allProducts);

  /* ---------------- Cart ---------------- */
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  /* ---------------- Wishlist ---------------- */
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  /* ---------------- Search ---------------- */
  const [searchQuery, setSearchQuery] = useState("");

  /* ---------------- Persist ---------------- */
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(allProducts));
  }, [allProducts]);

  /* ---------------- Products Filter ---------------- */
  const showAll = () => setVisibleProducts(allProducts);

  const filterByCategory = (category) => {
    if (!category || category.toLowerCase() === "all") {
      setVisibleProducts(allProducts);
    } else {
      setVisibleProducts(
        allProducts.filter(
          (p) => p.category && p.category.toLowerCase() === category.toLowerCase()
        )
      );
    }
  };

  useEffect(() => {
    if (!searchQuery.trim()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisibleProducts(allProducts);
    } else {
      setVisibleProducts(
        allProducts.filter((p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
  }, [searchQuery, allProducts]);

  /* ---------------- Cart Actions ---------------- */
  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      return found
        ? prev.map((p) =>
            p.id === product.id ? { ...p, qty: p.qty + 1 } : p
          )
        : [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((p) => (p.id === id ? { ...p, qty: p.qty + 1 } : p))
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: p.qty - 1 } : p))
        .filter((p) => p.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, p) => sum + p.qty, 0);

  /* ---------------- Wishlist Actions ---------------- */
  const addToWishlist = (product) => {
    setWishlist((prev) =>
      prev.some((p) => p.id === product.id) ? prev : [...prev, product]
    );
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((p) => p.id !== id));
  };

  /* ---------------- Admin Actions ---------------- */
  const addProduct = (product) => setAllProducts((prev) => [...prev, product]);

  const updateProduct = (updatedProduct) => {
    setAllProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const deleteProduct = (id) => {
    setAllProducts((prev) => prev.filter((p) => p.id !== id));
  };

  /* ---------------- Provider ---------------- */
  return (
    <ShopContext.Provider
      value={{
        allProducts,
        visibleProducts,
        filterByCategory,
        showAll,
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        cartCount,
        wishlist,
        addToWishlist,
        removeFromWishlist,
        addProduct,
        updateProduct,
        deleteProduct,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
