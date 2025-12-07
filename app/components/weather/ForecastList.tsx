"use client";

import Image from "next/image";
import { DailyForecast } from "@/app/types/weather";
import { getIconUrl, getWeatherGradient } from "@/app/utils/utils";
import styles from "@/app/components/ui/ForecastList.module.scss";

interface ForecastListProps {
  data: DailyForecast[];
  timezone: string;
}

export default function ForecastList({ data, timezone }: ForecastListProps) {
  const formatDate = (unix: number) => {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      timeZone: timezone,
    }).format(new Date(unix * 1000));
  };

  return (
    <div className={styles.list}>
      {data.map((day) => {
        const weather = day.weather[0];
        const iconSrc = getIconUrl(weather.icon);

        const bgClass = getWeatherGradient(
          weather.main,
          weather.description,
          weather.icon,
        );

        return (
          <div key={day.dt} className={`${styles.card} ${bgClass}`}>
            <span className={styles.date}>{formatDate(day.dt)}</span>

            <div className={styles.tempRow}>
              <span className={styles.temp}>{Math.round(day.temp.max)}°C</span>
              <Image
                src={iconSrc}
                alt={weather.description}
                width={60}
                height={60}
                className={styles.icon}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
