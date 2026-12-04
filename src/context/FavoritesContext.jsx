import { createContext, useContext, useEffect, useState } from 'react';

const FavoritesContext = createContext(null);

function useStoredIds(key, max = Infinity) {
  const [ids, setIds] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      return Array.isArray(stored) ? [...new Set(stored.filter(id => typeof id === 'string' || typeof id === 'number'))].slice(0, max) : [];
    } catch { return []; }
  });

  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(ids)); } catch { /* Storage may be unavailable. */ }
  }, [key, ids]);

  function toggle(id) {
    setIds(current => {
      if (current.includes(id)) return current.filter(value => value !== id);
      return current.length < max ? [...current, id] : current;
    });
  }

  return [ids, toggle];
}

export function FavoritesProvider({ children }) {
  const [favoriteIds, toggleFavorite] = useStoredIds('vista-grove-favorites');
  const [compareIds, toggleCompare] = useStoredIds('vista-grove-comparisons', 3);
  return <FavoritesContext.Provider value={{ favoriteIds, toggleFavorite, compareIds, toggleCompare, isFavorite: id => favoriteIds.includes(id) }}>
    {children}
  </FavoritesContext.Provider>;
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
