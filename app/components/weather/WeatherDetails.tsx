"use client";

import Image from "next/image";
import Link from "next/link";
import { useWeather } from "@/app/hooks/useWeatherApi";
import { getIconUrl, getCityTime, getWeatherGradient } from "@/app/utils/utils";
import styles from "@/app/components/ui/WeatherDetails.module.scss";
import DetailItem from "./DetailItem";
import { useRouter } from "next/navigation";
import { useWeatherStore } from "@/app/store/weatherStore";
import WeatherGraph from "./WeatherGraph";
import ForecastList from "./ForecastList";

interface WeatherDetailsProps {
  lat: number;
  lon: number;
  cityName: string;
}

export default function WeatherDetails({
  lat,
  lon,
  cityName,
}: WeatherDetailsProps) {
  const router = useRouter();
  const removeCity = useWeatherStore.use.removeCity();
  const { data, isLoading, isError } = useWeather(lat, lon);

  const handleDelete = () => {
    const cityId = `${lat.toFixed(4)}-${lon.toFixed(4)}`;

    removeCity(cityId);

    router.push("/");
  };

  if (isLoading)
    return <div className={styles.container}>Loading fresh data...</div>;
  if (isError || !data)
    return <div className={styles.container}>Error loading weather data.</div>;

  const current = data.current;
  const weather = current.weather[0];
  const iconSrc = getIconUrl(weather.icon);
  const time = getCityTime(data.timezone);

  const bgClass = getWeatherGradient(
    weather.main,
    weather.description,
    weather.icon,
  );

  return (
    <div className={styles.container}>
      <div className={styles.navigationHeader}>
        <Link href="/" className={styles.backLink}>
          <span style={{ marginRight: "8px" }}>←</span>
          Back
        </Link>

        <button onClick={handleDelete} className={styles.deleteButton}>
          Delete city
        </button>
      </div>

      <h2 className={styles.sectionTitle}>Overview</h2>
      <div className={styles.bentoGrid}>
        <div className={`${styles.mainCard} ${bgClass}`}>
          <div className={styles.cardHeader}>
            <span className={styles.time}>
              {time.dayName}, {time.timeString}
            </span>
            <Image
              src={iconSrc}
              alt={weather.description}
              width={90}
              height={90}
              className={styles.mainIcon}
              priority
            />
          </div>

          <div className={styles.cardBody}>
            <span className={styles.temp}>{Math.round(current.temp)}°C</span>
          </div>

          <div className={styles.cardFooter}>
            <span className={styles.cityName}>{cityName}</span>
            <span className={styles.weatherCondition}>{weather.main}</span>
          </div>
        </div>
        <DetailItem
          icon="/wind.svg"
          label="Wind speed"
          value={`${current.wind_speed} km/h`}
        />
        <DetailItem
          icon="/wind-flag.svg"
          label="Wind deg"
          value={`${current.wind_deg}°`}
        />
        <DetailItem
          icon="/gauge.svg"
          label="Pressure"
          value={`${current.pressure} hPa`}
        />
        <DetailItem
          icon="/humidity.svg"
          label="Humidity"
          value={`${current.humidity}%`}
        />
        <DetailItem
          icon="/mist.svg"
          label="Visibility"
          value={`${(current.visibility / 1000).toFixed(1)} km`}
        />
        <DetailItem icon="/sun.svg" label="UVI" value={`${current.uvi}`} />
      </div>

      <h2 className={styles.sectionTitle}>Temperature</h2>
      <WeatherGraph data={data.hourly} timezone={data.timezone} />

      <h2 className={styles.sectionTitle}>Forecast for the next 8 days</h2>
      <ForecastList data={data.daily} timezone={data.timezone} />
    </div>
  );
}
