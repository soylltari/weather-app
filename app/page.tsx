"use client";

import AddCity from "./components/weather/AddCity";
import { useWeatherStore } from "./store/weatherStore";
import CityCard from "./components/weather/CityCard/CityCard";
import ErrorToast from "./components/layout/ErrorToast";

export default function Home() {
  const cities = useWeatherStore.use.cities();
  const isLoading = useWeatherStore((state) => state.isLoading);

  if (isLoading && cities.length === 0) return <p>Loading initial data...</p>;
  return (
    <main>
      <CityCard />

      <div
        style={{
          marginTop: "24px",
          display: "flex",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <AddCity />
        <ErrorToast />
      </div>
    </main>
  );
}
