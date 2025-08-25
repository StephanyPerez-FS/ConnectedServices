import { useQuery } from "@tanstack/react-query";
import { getCurrentWeatherFor } from "../services/weatherService";

export function useWeather(lat?: number, lon?: number) {
  return useQuery({
    queryKey: ["weather", lat, lon],
    enabled: !!lat && !!lon,
    queryFn: () => getCurrentWeatherFor(lat!, lon!),
    staleTime: 10 * 60 * 1000,
  });
}
