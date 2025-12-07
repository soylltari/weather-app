import { useWeatherStore } from "@/app/store/weatherStore";
import { fetchWeatherByCityName } from "@/app/utils/utils";

jest.mock("@/app/utils/utils", () => ({
  fetchWeatherByCityName: jest.fn(),
  fetchWeatherByCoordinates: jest.fn(),
}));

describe("Weather Store Logic", () => {
  const initialState = useWeatherStore.getState();

  beforeEach(() => {
    useWeatherStore.setState(initialState, true);
    jest.clearAllMocks();
  });

  it("adds a city successfully", async () => {
    (fetchWeatherByCityName as jest.Mock).mockResolvedValue({
      name: "London",
      country: "GB",
      data: { lat: 51.5, lon: -0.1, current: { temp: 10 } },
    });

    await useWeatherStore.getState().addCity("London");

    const { cities, error, isLoading } = useWeatherStore.getState();

    expect(isLoading).toBe(false);
    expect(error).toBeNull();
    expect(cities).toHaveLength(1);
    expect(cities[0].name).toBe("London");
    expect(cities[0].id).toBe("51.5000--0.1000");
  });

  it("handles city not found error", async () => {
    (fetchWeatherByCityName as jest.Mock).mockResolvedValue(null);

    await useWeatherStore.getState().addCity("InvalidCity");

    const { cities, error, isLoading } = useWeatherStore.getState();

    expect(cities).toHaveLength(0);
    expect(error).toBe("City not found");
    expect(isLoading).toBe(false);
  });

  it("prevents duplicate cities", async () => {
    const mockData = {
      name: "London",
      country: "GB",
      data: { lat: 51.5, lon: -0.1, current: { temp: 10 } },
    };
    (fetchWeatherByCityName as jest.Mock).mockResolvedValue(mockData);

    await useWeatherStore.getState().addCity("London");
    await useWeatherStore.getState().addCity("London");

    const { cities, error } = useWeatherStore.getState();

    expect(cities).toHaveLength(1);
    expect(error).toBe("City already exists");
  });

  it("removes a city", () => {
    useWeatherStore.setState({
      cities: [
        {
          id: "1",
          name: "Test",
          lat: 0,
          lon: 0,
          data: {} as any,
          lastUpdated: 0,
        },
      ],
    });

    useWeatherStore.getState().removeCity("1");
    expect(useWeatherStore.getState().cities).toHaveLength(0);
  });
});
