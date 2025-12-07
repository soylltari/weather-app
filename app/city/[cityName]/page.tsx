"use client";

import { useParams } from "next/navigation";
import { useWeatherStore } from "@/app/store/weatherStore";
import WeatherDetails from "@/app/components/weather/WeatherDetails";
import Link from "next/link";

export default function CityPage() {
  const params = useParams();
  const cityName = decodeURIComponent(params.cityName as string);

  const cityStoreData = useWeatherStore((state) =>
    state.cities.find((c) => c.name.toLowerCase() === cityName.toLowerCase()),
  );

  if (!cityStoreData) {
    return (
      <div style={{ padding: "2rem", color: "white", textAlign: "center" }}>
        <h1>City not found</h1>
        <Link
          href="/"
          style={{
            color: "#97a2d8",
            marginTop: "1rem",
            display: "inline-block",
          }}
        >
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <WeatherDetails
      lat={cityStoreData.lat}
      lon={cityStoreData.lon}
      cityName={cityStoreData.name}
    />
  );
}
