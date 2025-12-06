"use client";
import { useEffect, useRef } from "react";
import { useWeatherStore } from "./weatherStore";

export default function StoreInitializer() {
  const refreshAllCities = useWeatherStore((state) => state.refreshAllCities);
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      refreshAllCities();
      initialized.current = true;
    }
  }, [refreshAllCities]);

  return null;
}
