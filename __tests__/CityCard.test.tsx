import { render, screen, fireEvent } from "@testing-library/react";
import CityCard from "@/app/components/weather/CityCard";
import { useWeatherStore } from "@/app/store/weatherStore";
import { CityWeatherStore } from "@/app/types/weather";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ priority, ...props }: any) => <img {...props} />,
}));

jest.mock("@/app/store/weatherStore", () => ({
  useWeatherStore: {
    use: {
      cities: jest.fn(),
      updateCity: jest.fn(),
      searchQuery: jest.fn(),
    },
  },
}));

const mockCityData: CityWeatherStore = {
  id: "51.5074-0.1278",
  name: "London",
  lat: 51.5074,
  lon: -0.1278,
  lastUpdated: 1234567890,
  data: {
    lat: 51.5074,
    lon: -0.1278,
    timezone: "Europe/London",
    current: {
      dt: 1630000000,
      temp: 15.5,
      weather: [
        {
          main: "Clouds",
          description: "scattered clouds",
          icon: "03d",
          id: 802,
        },
      ],
      feels_like: 14,
      pressure: 1012,
      humidity: 72,
      wind_speed: 3.6,
      wind_deg: 240,
      uvi: 1,
      visibility: 10000,
    },
    hourly: [],
    daily: [],
  },
};

describe("CityCard Component", () => {
  const mockUpdateCity = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useWeatherStore.use.updateCity as jest.Mock).mockReturnValue(
      mockUpdateCity,
    );
    (useWeatherStore.use.cities as jest.Mock).mockReturnValue([mockCityData]);
    (useWeatherStore.use.searchQuery as jest.Mock).mockReturnValue("");
  });

  it("renders city details correctly", () => {
    render(<CityCard />);

    expect(screen.getByText("London")).toBeInTheDocument();

    expect(screen.getByText("16°C")).toBeInTheDocument();

    expect(screen.getByLabelText("Refresh weather")).toBeInTheDocument();
  });

  it("filters cities based on search query", () => {
    const parisData = { ...mockCityData, id: "2", name: "Paris" };
    (useWeatherStore.use.cities as jest.Mock).mockReturnValue([
      mockCityData,
      parisData,
    ]);

    (useWeatherStore.use.searchQuery as jest.Mock).mockReturnValue("Paris");

    render(<CityCard />);

    expect(screen.getByText("Paris")).toBeInTheDocument();
    expect(screen.queryByText("London")).not.toBeInTheDocument();
  });

  it("calls updateCity when refresh button is clicked", () => {
    render(<CityCard />);
    const refreshBtn = screen.getByLabelText("Refresh weather");

    fireEvent.click(refreshBtn);

    expect(mockUpdateCity).toHaveBeenCalledWith(mockCityData.id);
  });

  it("shows empty state message when no cities match search", () => {
    (useWeatherStore.use.cities as jest.Mock).mockReturnValue([mockCityData]);
    (useWeatherStore.use.searchQuery as jest.Mock).mockReturnValue("Berlin");

    render(<CityCard />);

    expect(
      screen.getByText('No cities found matching "Berlin"'),
    ).toBeInTheDocument();
  });
});
