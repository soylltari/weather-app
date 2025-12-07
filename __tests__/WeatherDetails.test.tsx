import { render, screen, fireEvent } from "@testing-library/react";
import WeatherDetails from "@/app/components/weather/WeatherDetails";
import { useWeatherStore } from "@/app/store/weatherStore";
import { useWeather } from "@/app/hooks/useWeatherApi";
import { useRouter } from "next/navigation";

jest.mock("@/app/store/weatherStore", () => ({
  useWeatherStore: {
    use: {
      removeCity: jest.fn(),
    },
  },
}));

jest.mock("@/app/hooks/useWeatherApi");
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ priority, ...props }: any) => <img {...props} />,
}));

jest.mock("@/app/components/weather/WeatherGraph", () => () => (
  <div data-testid="weather-graph" />
));
jest.mock("@/app/components/weather/ForecastList", () => () => (
  <div data-testid="forecast-list" />
));

describe("WeatherDetails Component", () => {
  const mockRemoveCity = jest.fn();
  const mockPush = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useWeatherStore.use.removeCity as jest.Mock).mockReturnValue(
      mockRemoveCity,
    );
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
  });

  it("renders loading state", () => {
    (useWeather as jest.Mock).mockReturnValue({ isLoading: true });
    render(<WeatherDetails lat={10} lon={10} cityName="Test City" />);
    expect(screen.getByText("Loading fresh data...")).toBeInTheDocument();
  });

  it("renders error state", () => {
    (useWeather as jest.Mock).mockReturnValue({ isError: true });
    render(<WeatherDetails lat={10} lon={10} cityName="Test City" />);
    expect(screen.getByText("Error loading weather data.")).toBeInTheDocument();
  });

  it("renders weather data correctly", () => {
    (useWeather as jest.Mock).mockReturnValue({
      isLoading: false,
      isError: false,
      data: {
        timezone: "UTC",
        current: {
          temp: 20.5,
          wind_speed: 15,
          wind_deg: 90,
          pressure: 1013,
          humidity: 50,
          visibility: 10000,
          uvi: 5,
          weather: [{ main: "Clear", description: "clear sky", icon: "01d" }],
        },
        hourly: [],
        daily: [],
      },
    });

    render(<WeatherDetails lat={10} lon={10} cityName="Paris" />);

    expect(screen.getByText("Paris")).toBeInTheDocument();
    expect(screen.getByText("21°C")).toBeInTheDocument();
    expect(screen.getByText("15 km/h")).toBeInTheDocument();

    expect(screen.getByTestId("weather-graph")).toBeInTheDocument();
    expect(screen.getByTestId("forecast-list")).toBeInTheDocument();
  });

  it("deletes city and navigates home", () => {
    (useWeather as jest.Mock).mockReturnValue({
      isLoading: false,
      data: {
        timezone: "UTC",
        current: {
          weather: [{ icon: "01d", main: "Clear", description: "" }],
          temp: 0,
        },
      },
    });

    render(<WeatherDetails lat={50.1} lon={30.2} cityName="Kyiv" />);

    const deleteBtn = screen.getByText("Delete city");
    fireEvent.click(deleteBtn);

    expect(mockRemoveCity).toHaveBeenCalledWith("50.1000-30.2000");
    expect(mockPush).toHaveBeenCalledWith("/");
  });
});
