import { fnGetWeather } from "./functionsClient";

export async function getCurrentWeatherFor(
  lat: number,
  lon: number,
  units: "metric" | "imperial" = "metric"
) {
  const data = await fnGetWeather({ latitude: lat, longitude: lon, units });
  return data;
}
