import React, { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null);

const getSavedItems = () => {
  try {
    const savedItems = localStorage.getItem("gur-company-wishlist");
    const parsedItems = savedItems ? JSON.parse(savedItems) : [];
    return Array.isArray(parsedItems) ? parsedItems : [];
  } catch {
    return [];
  }
};

export const WishlistProvider = ({ children }) => {
  const [items, setItems] = useState(getSavedItems);

  useEffect(() => {
    localStorage.setItem("gur-company-wishlist", JSON.stringify(items));
  }, [items]);

  const addItem = (product) => {
    setItems((currentItems) =>
      currentItems.some((item) => item.id === product.id)
        ? currentItems
        : [...currentItems, product]
    );
  };

  const removeItem = (id) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );
  };

  const hasItem = (id) => items.some((item) => item.id === id);

  return (
    <WishlistContext.Provider value={{ items, addItem, removeItem, hasItem }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }
  return context;
};
