import { City } from "@/data/cities";
import * as Location from "expo-location";

// Hava durumu tam konumdan çekilir, ekranda en yakın ilin adı görünür
export async function getCurrentCity(): Promise<City> {
  // konum verisi için izin iste
  const { status } = await Location.requestForegroundPermissionsAsync();

  // izin vermediyse hata fırlat
  if (status !== "granted") {
    throw new Error("Konum izni verilmedi");
  }

  // kullanıcının anlık konumunu al
  const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  const { latitude, longitude } = position.coords;

  return {
    name: "Konumun",
    latitude: latitude,
    longitude: longitude,
  };
}
