import { OpenWeatherResponse } from "@/app/types/weather";

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
const GEOCODING_BASE_URL = "https://api.openweathermap.org/geo/1.0/direct";
const ONE_CALL_BASE_URL = "https://api.openweathermap.org/data/3.0/onecall";
const ICON_BASE_URL = "https://openweathermap.org/img/wn/";

function buildUrl(baseUrl: string, params: Record<string, string | number>) {
  const searchParams = new URLSearchParams(params as Record<string, string>);
  searchParams.append("appid", API_KEY as string);
  return `${baseUrl}?${searchParams.toString()}`;
}

async function getCoordinates(
  cityName: string,
): Promise<{ lat: number; lon: number; name: string; country: string } | null> {
  if (!API_KEY) {
    console.error("API key is missing! Check your .env.local file.");
    return null;
  }

  try {
    const url = buildUrl(GEOCODING_BASE_URL, {
      q: cityName,
      limit: 1,
    });

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Geocoding HTTP error! Status: ${res.status}`);
    }
    const data = await res.json();

    const location = data[0];

    if (location) {
      return {
        lat: location.lat,
        lon: location.lon,
        name: location.name, // Return the actual name found
        country: location.country, // Return the country code
      };
    }

    return null;
  } catch (error) {
    console.error(`Error fetching coordinates for ${cityName}:`, error);
    return null;
  }
}

export async function fetchWeatherByCoordinates(
  lat: number,
  lon: number,
): Promise<OpenWeatherResponse | null> {
  if (!API_KEY) {
    console.error("API key is missing! Check your .env.local file.");
    return null;
  }

  try {
    const url = buildUrl(ONE_CALL_BASE_URL, {
      lat: lat,
      lon: lon,
      exclude: "minutely,alerts",
      units: "metric",
    });

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Weather data HTTP error! Status: ${res.status}`);
    }
    const data: OpenWeatherResponse = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    return null;
  }
}

export async function fetchWeatherByCityName(cityName: string): Promise<{
  data: OpenWeatherResponse;
  name: string;
  country: string;
} | null> {
  const coords = await getCoordinates(cityName);

  if (!coords) {
    return null;
  }

  const weatherData = await fetchWeatherByCoordinates(coords.lat, coords.lon);

  if (!weatherData) return null;

  // Return an object containing the weather data AND the official location info
  return {
    data: weatherData,
    name: coords.name,
    country: coords.country,
  };
}

export function capitalize<T extends string>(s: T) {
  return (s[0].toUpperCase() + s.slice(1).toLowerCase()) as Capitalize<
    typeof s
  >;
}

export const getFormattedDate = (): string => {
  const date = new Date();

  const dayMonth = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
  });

  const dayName = date.toLocaleDateString("en-GB", {
    weekday: "long",
  });

  return `${dayMonth}, ${dayName}`;
};

export const getCityTime = (
  timezone: string,
): { dayName: string; timeString: string } => {
  const now = new Date();

  const dayName = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    timeZone: timezone,
  }).format(now);

  const timeString = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: timezone,
    hour12: false,
  }).format(now);

  return { dayName, timeString };
};

export function getIconUrl(iconCode: string): string {
  return `${ICON_BASE_URL}${iconCode}@2x.png`;
}

export function getWeatherGradient(
  weatherMain: string,
  description: string,
  iconCode: string,
) {
  const isNight = iconCode.includes("n");
  const mainCondition = weatherMain.toLowerCase();
  const desc = description.toLowerCase();

  if (mainCondition === "clear") return isNight ? "clearNight" : "clearDay";

  if (desc.includes("clouds")) return "clouds";

  if (desc.includes("rain") || desc.includes("drizzle")) return "rain";

  if (mainCondition === "thunderstorm") return "thunderstorm";
  if (mainCondition === "snow") return "snow";
  if (["mist", "smoke", "haze", "fog"].includes(mainCondition)) return "mist";

  return "default";
}
