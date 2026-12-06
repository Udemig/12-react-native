const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export type HourlyItem = {
  time: string;
  temperature: number;
  weatherCode: number;
  isDay: boolean;
  precipitationChance: number;
};

export interface DailyItem {
  date: string;
  weatherCode: number;
  min: number;
  max: number;
  precipitationChance: number;
}

export type Weather = {
  current: {
    temperature: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    pressure: number;
    weatherCode: number;
    isDay: boolean;
  };
  today: {
    sunrise: string;
    sunset: string;
    uvIndex: number;
  };
  hourly: HourlyItem[];
  daily: DailyItem[];
};

export async function fetchWeather(latitude: number, longitude: number): Promise<Weather> {
  // URLSearchParams adres parametrelerini doğru biçimde birleştirir
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current:
      "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,pressure_msl,weather_code,is_day",
    hourly: "temperature_2m,weather_code,is_day,precipitation_probability",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max",
    timezone: "auto",
    forecast_days: "7",
  });

  const response = await fetch(`${BASE_URL}?${params}`);

  if (!response.ok) {
    throw new Error("Hava durumu alınamadı");
  }

  const data = await response.json();

  // API saatlik veriyi gece yarısından başlatır.
  // Biz şu anki saatten itibaren 24 saati göstermek istiyoruz.
  const currentHour = data.current.time.slice(0, 13); // "2026-12-05T14"
  const startIndex = Math.max(
    0,
    data.hourly.time.findIndex((time: string) => time.startsWith(currentHour)),
  );

  const hourly: HourlyItem[] = data.hourly.time
    .slice(startIndex, startIndex + 24)
    .map((time: string, i: number) => ({
      time,
      temperature: data.hourly.temperature_2m[startIndex + i],
      weatherCode: data.hourly.weather_code[startIndex + i],
      isDay: data.hourly.is_day[startIndex + i] === 1,
      precipitationChance: data.hourly.precipitation_probability[startIndex + i] ?? 0,
    }));

  const daily: DailyItem[] = data.daily.time.map((date: string, i: number) => ({
    date,
    weatherCode: data.daily.weather_code[i],
    min: data.daily.temperature_2m_min[i],
    max: data.daily.temperature_2m_max[i],
    precipitationChance: data.daily.precipitation_probability_max[i] ?? 0,
  }));

  return {
    current: {
      temperature: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      pressure: data.current.pressure_msl,
      weatherCode: data.current.weather_code,
      isDay: data.current.is_day === 1,
    },
    today: {
      sunrise: data.daily.sunrise[0],
      sunset: data.daily.sunset[0],
      uvIndex: data.daily.uv_index_max[0],
    },
    hourly,
    daily,
  };
}
