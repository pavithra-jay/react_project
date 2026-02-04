/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useEffect } from "react";
import { productsData } from "../data/products.js";

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [allProducts, setAllProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : productsData;
    
  });
  

  const [visibleProducts, setVisibleProducts] = useState(allProducts);

    const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);


  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState("");

  /* ---------------- Persist ---------------- */
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(allProducts));
  }, [allProducts]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  /* ---------------- Filters ---------------- */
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

  const showAll = () => setVisibleProducts(allProducts);

  const filterByCategory = (category) => {
    if (!category || category.toLowerCase() === "all") {
      setVisibleProducts(allProducts);
    } else {
      setVisibleProducts(
        allProducts.filter(
          (p) => p.category?.toLowerCase() === category.toLowerCase()
        )
      );
    }
  };

  /* ---------------- Cart ---------------- */
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: Math.max(1, item.qty - 1) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // ✅ THIS IS THE KEY
  const clearCart = () => {
    setCart([]);
  };

  /* ---------------- Wishlist ---------------- */
  const addToWishlist = (product) =>
    setWishlist((prev) =>
      prev.some((p) => p.id === product.id) ? prev : [...prev, product]
    );

  const removeFromWishlist = (id) =>
    setWishlist((prev) => prev.filter((p) => p.id !== id));

  /* ---------------- Admin ---------------- */
  const addProduct = (product) =>
    setAllProducts((prev) => [...prev, product]);

  const updateProduct = (product) =>
    setAllProducts((prev) =>
      prev.map((p) => (p.id === product.id ? product : p))
    );

  const deleteProduct = (id) =>
    setAllProducts((prev) => prev.filter((p) => p.id !== id));

  return (
    <ShopContext.Provider
      value={{
        allProducts,
        visibleProducts,
        showAll,
        filterByCategory,
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        wishlist,
        addToWishlist,
        removeFromWishlist,
        addProduct,
        updateProduct,
        deleteProduct,
        searchQuery,
        setSearchQuery,
        clearCart,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
