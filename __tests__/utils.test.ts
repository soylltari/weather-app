import {
  capitalize,
  getFormattedDate,
  getCityTime,
  getIconUrl,
  getWeatherGradient,
  fetchWeatherByCoordinates,
  fetchWeatherByCityName,
} from "@/app/utils/utils";

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Utils", () => {
  describe("capitalize", () => {
    it("capitalizes the first letter and lowercases the rest", () => {
      expect(capitalize("london")).toBe("London");
      expect(capitalize("NEW YORK")).toBe("New york");
      expect(capitalize("pARiS")).toBe("Paris");
    });
  });

  describe("getIconUrl", () => {
    it("returns the correct OpenWeatherMap icon URL", () => {
      expect(getIconUrl("10d")).toBe(
        "https://openweathermap.org/img/wn/10d@2x.png",
      );
    });
  });

  describe("Date Helpers", () => {
    const MOCK_TIME = new Date("2023-10-15T12:00:00Z");

    beforeAll(() => {
      jest.useFakeTimers();
      jest.setSystemTime(MOCK_TIME);
    });

    afterAll(() => {
      jest.useRealTimers();
    });

    describe("getFormattedDate", () => {
      it("returns formatted date string based on current system time", () => {
        const result = getFormattedDate();
        expect(result).toMatch(/15 October, Sunday/);
      });
    });

    describe("getCityTime", () => {
      it("returns correct time for a specific timezone (Tokyo)", () => {
        const timezone = "Asia/Tokyo";
        const result = getCityTime(timezone);

        expect(result.dayName).toBe("Sunday");
        expect(result.timeString).toBe("21:00");
      });

      it("returns correct time for a specific timezone (New York)", () => {
        const timezone = "America/New_York";
        const result = getCityTime(timezone);

        expect(result.dayName).toBe("Sunday");
        expect(result.timeString).toBe("08:00");
      });
    });
  });

  describe("getWeatherGradient", () => {
    it("returns clearDay for Clear weather during day", () => {
      expect(getWeatherGradient("Clear", "clear sky", "01d")).toBe("clearDay");
    });

    it("returns clearNight for Clear weather during night", () => {
      expect(getWeatherGradient("Clear", "clear sky", "01n")).toBe(
        "clearNight",
      );
    });

    it("returns clouds class for cloud description", () => {
      expect(getWeatherGradient("Clouds", "few clouds", "02d")).toBe("clouds");
    });

    it("returns rain class for rain description", () => {
      expect(getWeatherGradient("Rain", "light rain", "10d")).toBe("rain");
      expect(getWeatherGradient("Drizzle", "drizzle", "09d")).toBe("rain");
    });

    it("returns thunderstorm class", () => {
      expect(getWeatherGradient("Thunderstorm", "storm", "11d")).toBe(
        "thunderstorm",
      );
    });

    it("returns snow class", () => {
      expect(getWeatherGradient("Snow", "light snow", "13d")).toBe("snow");
    });

    it("returns mist class for atmospheric conditions", () => {
      expect(getWeatherGradient("Mist", "mist", "50d")).toBe("mist");
      expect(getWeatherGradient("Fog", "fog", "50d")).toBe("mist");
    });

    it("defaults to default class for unknown conditions", () => {
      expect(getWeatherGradient("Unknown", "weird weather", "99d")).toBe(
        "default",
      );
    });
  });

  describe("API Functions", () => {
    const mockWeatherResponse = {
      lat: 51.5074,
      lon: -0.1278,
      timezone: "Europe/London",
      current: { temp: 15 },
      hourly: [],
      daily: [],
    };

    const mockGeoResponse = [
      {
        name: "London",
        lat: 51.5074,
        lon: -0.1278,
        country: "GB",
      },
    ];

    describe("fetchWeatherByCoordinates", () => {
      it("returns weather data on successful fetch", async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          json: async () => mockWeatherResponse,
        });

        const data = await fetchWeatherByCoordinates(51.5, -0.1);
        expect(data).toEqual(mockWeatherResponse);
        expect(global.fetch).toHaveBeenCalledWith(
          expect.stringContaining("api.openweathermap.org/data/3.0/onecall"),
        );
      });

      it("returns null if fetch fails", async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: false,
          status: 500,
        });

        const consoleSpy = jest
          .spyOn(console, "error")
          .mockImplementation(() => {});

        const data = await fetchWeatherByCoordinates(51.5, -0.1);
        expect(data).toBeNull();

        consoleSpy.mockRestore();
      });

      it("returns null if fetch throws an error", async () => {
        (global.fetch as jest.Mock).mockRejectedValueOnce(
          new Error("Network Error"),
        );
        const consoleSpy = jest
          .spyOn(console, "error")
          .mockImplementation(() => {});

        const data = await fetchWeatherByCoordinates(51.5, -0.1);
        expect(data).toBeNull();

        consoleSpy.mockRestore();
      });
    });

    describe("fetchWeatherByCityName", () => {
      it("fetches coordinates first, then weather data", async () => {
        (global.fetch as jest.Mock)
          .mockResolvedValueOnce({
            ok: true,
            json: async () => mockGeoResponse,
          })
          .mockResolvedValueOnce({
            ok: true,
            json: async () => mockWeatherResponse,
          });

        const result = await fetchWeatherByCityName("London");

        expect(result).toEqual({
          data: mockWeatherResponse,
          name: "London",
          country: "GB",
        });

        expect(global.fetch).toHaveBeenCalledTimes(2);
        expect(global.fetch).toHaveBeenNthCalledWith(
          1,
          expect.stringContaining("geo/1.0/direct?q=London"),
        );
      });

      it("returns null if city is not found (Geocoding returns empty)", async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          json: async () => [],
        });

        const result = await fetchWeatherByCityName("Lost City");
        expect(result).toBeNull();
        expect(global.fetch).toHaveBeenCalledTimes(1);
      });

      it("returns null if geocoding fails", async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: false,
          status: 404,
        });
        const consoleSpy = jest
          .spyOn(console, "error")
          .mockImplementation(() => {});

        const result = await fetchWeatherByCityName("Error City");
        expect(result).toBeNull();

        consoleSpy.mockRestore();
      });

      it("returns null if weather fetch fails after finding city", async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          json: async () => mockGeoResponse,
        });
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: false,
          status: 500,
        });

        const consoleSpy = jest
          .spyOn(console, "error")
          .mockImplementation(() => {});

        const result = await fetchWeatherByCityName("London");
        expect(result).toBeNull();

        consoleSpy.mockRestore();
      });
    });
  });
});
