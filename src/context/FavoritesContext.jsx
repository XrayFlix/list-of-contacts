import React, { createContext, useState } from 'react';

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favoriteIds, setFavoriteIds] = useState([]);

  const toggleFavorite = (contactId) => {
    setFavoriteIds(prevIds =>
      prevIds.includes(contactId)
        ? prevIds.filter(id => id !== contactId)
        : [...prevIds, contactId]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favoriteIds, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};