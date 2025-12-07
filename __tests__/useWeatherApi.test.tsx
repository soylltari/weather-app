import { renderHook, waitFor } from "@testing-library/react";
import { useWeather } from "@/app/hooks/useWeatherApi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fetchWeatherByCoordinates } from "@/app/utils/utils";
import { ReactNode } from "react";

jest.mock("@/app/utils/utils", () => ({
  fetchWeatherByCoordinates: jest.fn(),
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe("useWeather Hook", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns initial loading state", () => {
    (fetchWeatherByCoordinates as jest.Mock).mockReturnValue(
      new Promise(() => {}),
    );

    const { result } = renderHook(() => useWeather(10, 10), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
  });

  it("returns data on success", async () => {
    const mockData = { current: { temp: 25 } };
    (fetchWeatherByCoordinates as jest.Mock).mockResolvedValue(mockData);

    const { result } = renderHook(() => useWeather(51.5, -0.1), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual(mockData);
    expect(fetchWeatherByCoordinates).toHaveBeenCalledWith(51.5, -0.1);
  });
});
