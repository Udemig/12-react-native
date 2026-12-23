import { createContext, useContext, useState, useCallback, useMemo, useEffect } from "react";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "nota:favoriler";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  // Açılışta asyncstorage'daki favorileri oku
  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => {
      if (raw) setFavorites(JSON.parse(raw));
    });
  }, []);

  const toggleFavorite = useCallback((song) => {
    setFavorites((current) => {
      // orta bir basma geri bildirim titreşimi verir
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      // şarkı favorilerde mi
      const exists = current.some((s) => s.trackId === song.trackId);
      // favoriyse kaldır değilse ekle
      const next = exists ? current.filter((s) => s.trackId !== song.trackId) : [song, ...current];
      // güncel listeyi asyncstorage'a kaydet
      AsyncStorage.setItem(KEY, JSON.stringify(next));
      // yeni değeri döndür
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      favorites,
      toggleFavorite,
      isFavorite: (id) => favorites.some((s) => s.trackId === id),
    }),
    [favorites, toggleFavorite],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("FavoritesProvider eksik");
  return context;
}
