export interface Weather {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  dt: number;
  temp: number;
  feels_like: number;
  pressure: number;
  humidity: number;
  wind_speed: number;
  wind_deg: number;
  uvi: number;
  visibility: number;
  weather: Weather[];
}

export interface HourlyForecast extends CurrentWeather {
  pop: number;
}

export interface DailyTemperature {
  min: number;
  max: number;
}

export interface DailyForecast {
  dt: number;
  temp: DailyTemperature;
  weather: Weather[];
}

export interface OpenWeatherResponse {
  lat: number;
  lon: number;
  timezone: string;
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}

export interface CityWeatherStore {
  id: string;
  name: string;
  lat: number;
  lon: number;
  data: OpenWeatherResponse;
  lastUpdated: number;
}
