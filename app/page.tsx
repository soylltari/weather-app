// src/app/page.tsx
"use client"; // This component needs to run in the browser to use fetch/Axios

import { useEffect } from "react";
import { fetchWeatherByCityName } from "@/app/utils/utils";
import AddCity from "./components/weather/AddCity";
import { useWeatherStore } from "./store/weatherStore";
import CityCard from "./components/weather/CityCard/CityCard";
import Image from "next/image";

export default function Home() {
  const cities = useWeatherStore.use.cities();
  const isLoading = useWeatherStore((state) => state.isLoading);
  const error = useWeatherStore((state) => state.error);

  if (isLoading && cities.length === 0) return <p>Loading initial data...</p>;
  return (
    <main>
      {error && (
        <div
          style={{
            color: "red",
            margin: "10px 0",
            border: "1px solid red",
            padding: "10px",
          }}
        >
          Error: {error}
          {/* Optional: Add a button to clear the error manually if needed */}
        </div>
      )}
      <CityCard />

      <AddCity />
    </main>
  );
}
