import { fetchWeather, Weather } from "@/lib/wather";
import { useEffect, useState } from "react";

// Seçili koordinatın hava durumunu çeken özel hook.
// Ekran bileşeni sadece { weather, loading, refreshing, error, refresh } ile ilgilenir;
// veri çekme ayrıntıları burada kalır.

const ERROR_MESSAGE = "Hava durumu yüklenemedi. İnternet bağlantını kontrol et.";

type Result = {
  key: string;
  weather: Weather | null;
  error: string | null;
};

export function useWeather(latitude: number, longitude: number) {
  const key = `${latitude},${longitude}`;
  const [result, setResult] = useState<Result | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchWeather(latitude, longitude)
      .then((weather) => setResult({ key, weather, error: null }))
      .catch(() => setResult({ key, weather: null, error: ERROR_MESSAGE }));
  }, [key, latitude, longitude]);

  // Elimizdeki sonuç bu şehre ait değilse hâlâ yükleniyoruz demektir
  const loading = result?.key !== key;

  // aşağı çekip yenileme veya tekrar dene butonu için
  async function refresh() {
    setRefreshing(true);
    try {
      const weather = await fetchWeather(latitude, longitude);
      setResult({ key, weather, error: null });
    } catch (error) {
      setResult({ key, weather: null, error: ERROR_MESSAGE });
    } finally {
      setRefreshing(false);
    }
  }

  return {
    weather: loading ? null : (result?.weather ?? null),
    error: loading ? null : (result?.error ?? null),
    loading,
    refreshing,
    refresh,
  };
}
