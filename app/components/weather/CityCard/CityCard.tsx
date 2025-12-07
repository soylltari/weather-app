import { useWeatherStore } from "@/app/store/weatherStore";
import Image from "next/image";
import { getIconUrl, getCityTime } from "@/app/utils/utils";
import styles from "@/app/components/ui/CityCard.module.scss";
import Link from "next/link";

function getWeatherGradient(
  weatherMain: string,
  description: string,
  iconCode: string,
) {
  const isNight = iconCode.includes("n");
  const mainCondition = weatherMain.toLowerCase();
  const desc = description.toLowerCase();

  if (mainCondition === "clear") {
    return isNight ? styles.clearNight : styles.clearDay;
  }

  if (mainCondition === "clouds") {
    if (desc.includes("few")) return styles.fewClouds;
    if (desc.includes("scattered")) return styles.scatteredClouds;
    if (desc.includes("broken")) return styles.brokenClouds;
    return styles.clouds;
  }

  if (mainCondition === "rain" || mainCondition === "drizzle") {
    if (desc.includes("shower")) return styles.showerRain;
    return styles.rain;
  }

  if (mainCondition === "thunderstorm") return styles.thunderstorm;

  if (mainCondition === "snow") return styles.snow;

  if (
    [
      "mist",
      "smoke",
      "haze",
      "dust",
      "fog",
      "sand",
      "ash",
      "squall",
      "tornado",
    ].includes(mainCondition)
  ) {
    return styles.mist;
  }

  return styles.default;
}

export default function CityCard() {
  const cities = useWeatherStore.use.cities();
  const updateCity = useWeatherStore.use.updateCity();

  const searchQuery = useWeatherStore.use.searchQuery();

  // 2. Create a filtered list based on the name
  const filteredCities = cities.filter((city) =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleRefresh = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    await updateCity(id);
  };

  return (
    <Link href="/" className={styles.cardWrapper}>
      {filteredCities.map((city) => {
        const weatherData = city.data?.current?.weather?.[0];
        const currentData = city.data?.current;
        const timezone = city.data?.timezone;
        const time = getCityTime(timezone);

        if (!weatherData || !currentData || !timezone) return null;

        const iconSrc = getIconUrl(weatherData.icon);

        const bgClass = getWeatherGradient(
          weatherData.main,
          weatherData.description,
          weatherData.icon,
        );

        return (
          <div key={city.id} className={`${styles.card} ${bgClass}`}>
            <div className={styles.header}>
              <div className={styles.timeContainer}>
                <span className={styles.dayName}>{time.dayName}</span>
                <span className={styles.timeString}>{time.timeString}</span>
              </div>
              <div className={styles.weatherIcon}>
                <Image
                  src={iconSrc}
                  alt={weatherData.description}
                  width={100}
                  height={100}
                  priority
                />
              </div>
            </div>

            <div className={styles.body}>
              <h2 className={styles.temp}>{Math.round(currentData.temp)}°C</h2>
            </div>

            <div className={styles.footer}>
              <span className={styles.cityName}>{city.name}</span>
              <button
                className={styles.cardButton}
                aria-label="Refresh weather"
                onClick={(e) => handleRefresh(e, city.id)}
              >
                <Image
                  src="/refresh.svg"
                  alt="Refresh"
                  width={30}
                  height={30}
                  priority
                />
              </button>
            </div>
          </div>
        );
      })}
      {filteredCities.length === 0 && searchQuery && (
        <div
          style={{
            gridColumn: "1 / -1",
            textAlign: "center",
            padding: "7rem",
            color: "#fff",
          }}
        >
          No cities found matching "{searchQuery}"
        </div>
      )}
    </Link>
  );
}
