
import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'healthy_recipes_favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error('Failed to parse favorites from localStorage', error);
      setFavorites([]);
    }
  }, []);

  const toggleFavorite = useCallback((recipeId: number) => {
    setFavorites(prevFavorites => {
      const isCurrentlyFavorite = prevFavorites.includes(recipeId);
      const newFavorites = isCurrentlyFavorite
        ? prevFavorites.filter(id => id !== recipeId)
        : [...prevFavorites, recipeId];
      
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      } catch (error) {
        console.error('Failed to save favorites to localStorage', error);
      }
      
      return newFavorites;
    });
  }, []);

  const isFavorite = useCallback((recipeId: number) => {
    return favorites.includes(recipeId);
  }, [favorites]);

  return { favorites, toggleFavorite, isFavorite };
};
