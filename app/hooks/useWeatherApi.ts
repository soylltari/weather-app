import { useQuery } from "@tanstack/react-query";
import { fetchWeatherByCoordinates } from "@/app/utils/utils";
import { OpenWeatherResponse } from "@/app/types/weather";

export const useWeather = (lat: number, lon: number) => {
  const queryKey = ["weather", lat.toFixed(4), lon.toFixed(4)];

  return useQuery<OpenWeatherResponse>({
    queryKey: queryKey,
    queryFn: () => {
      return fetchWeatherByCoordinates(lat, lon).then((data) => {
        if (!data) {
          throw new Error("Failed to fetch weather data for coordinates.");
        }
        return data;
      });
    },
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    enabled: !!lat && !!lon,
  });
};
