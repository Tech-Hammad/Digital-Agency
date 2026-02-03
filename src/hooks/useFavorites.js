import { useState, useEffect } from 'react';

let favoritesState = [];
let listeners = [];

const notifyListeners = () => {
  listeners.forEach((listener) => listener([...favoritesState]));
};

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(favoritesState);

  useEffect(() => {
    const listener = (newState) => {
      setFavorites(newState);
    };
    listeners.push(listener);
    setFavorites([...favoritesState]);

    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  }, []);

  const addToFavorites = (service) => {
    const exists = favoritesState.find((fav) => fav.id === service.id);
    if (!exists) {
      favoritesState = [...favoritesState, service];
      notifyListeners();
    }
  };

  const removeFromFavorites = (serviceId) => {
    favoritesState = favoritesState.filter((fav) => fav.id !== serviceId);
    notifyListeners();
  };

  const isFavorite = (serviceId) => {
    return favoritesState.some((fav) => fav.id === serviceId);
  };

  const getFavoritesCount = () => {
    return favoritesState.length;
  };

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    getFavoritesCount,
  };
};
