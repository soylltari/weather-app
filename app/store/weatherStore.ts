import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CityWeatherStore } from "@/app/types/weather";
import {
  fetchWeatherByCoordinates,
  fetchWeatherByCityName,
} from "@/app/utils/utils";
import { createSelectors } from "./createSelectors";

interface WeatherState {
  cities: CityWeatherStore[];
  isLoading: boolean;
  error: string | null;
  addCity: (cityName: string) => Promise<void>;
  removeCity: (id: string) => void;
  updateCity: (id: string) => Promise<void>;
  refreshAllCities: () => Promise<void>;
  clearError: () => void;
  searchQuery: string; // NEW: Holds the filter text
  setSearchQuery: (query: string) => void;
}

const useWeatherStoreBase = create<WeatherState>()(
  persist(
    (set, get) => ({
      cities: [],
      isLoading: false,
      error: null,
      searchQuery: "",
      addCity: async (cityName: string) => {
        set({ isLoading: true, error: null });
        try {
          const result = await fetchWeatherByCityName(cityName);

          if (!result) {
            set({ isLoading: false, error: "City not found" });
            return;
          }

          const { data, name, country } = result;

          // 2. Use the ACTUAL coordinates for the ID
          const newId = `${data.lat.toFixed(4)}-${data.lon.toFixed(4)}`;

          const currentCities = get().cities;
          if (currentCities.find((city) => city.id === newId)) {
            set({ isLoading: false, error: "City already exists" });
            return;
          }

          const newCity: CityWeatherStore = {
            id: newId,
            name: name,
            lat: data.lat,
            lon: data.lon,
            data: data,
            lastUpdated: Date.now(),
          };

          set((state) => ({
            cities: [...state.cities, newCity],
            isLoading: false,
            error: null,
          }));
        } catch (error) {
          set({ isLoading: false, error: "Failed to add city" });
        }
      },
      removeCity: (id: string) => {
        set((state) => ({
          cities: state.cities.filter((city) => city.id !== id),
        }));
      },

      updateCity: async (id: string) => {
        const cityToUpdate = get().cities.find((c) => c.id === id);
        if (!cityToUpdate) return;

        set({ isLoading: true });

        try {
          const newData = await fetchWeatherByCoordinates(
            cityToUpdate.lat,
            cityToUpdate.lon,
          );

          if (newData) {
            set((state) => ({
              cities: state.cities.map((city) =>
                city.id === id
                  ? { ...city, data: newData, lastUpdated: Date.now() }
                  : city,
              ),
              isLoading: false,
            }));
          }
        } catch (error) {
          set({ isLoading: false, error: "Failed to update city" });
        }
      },

      refreshAllCities: async () => {
        const { cities } = get();
        if (cities.length === 0) return;

        set({ isLoading: true });

        const updatePromises = cities.map(async (city) => {
          const newData = await fetchWeatherByCoordinates(city.lat, city.lon);
          return newData
            ? { ...city, data: newData, lastUpdated: Date.now() }
            : city;
        });

        const updatedCities = await Promise.all(updatePromises);

        set({ cities: updatedCities, isLoading: false });
      },
      clearError: () => set({ error: null }),
      setSearchQuery: (query: string) => set({ searchQuery: query }),
    }),
    {
      name: "weather-dashboard-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useWeatherStore = createSelectors(useWeatherStoreBase);
