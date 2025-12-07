import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddCity from "@/app/components/AddCity";
import { useWeatherStore } from "@/app/store/weatherStore";

jest.mock("@/app/store/weatherStore", () => ({
  useWeatherStore: {
    use: {
      addCity: jest.fn(),
      isLoading: jest.fn(),
    },
  },
}));

describe("AddCity Component", () => {
  const mockAddCity = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useWeatherStore.use.addCity as jest.Mock).mockReturnValue(mockAddCity);
    (useWeatherStore.use.isLoading as jest.Mock).mockReturnValue(false);
  });

  it("renders input and button", () => {
    render(<AddCity />);
    expect(screen.getByPlaceholderText("Enter city name")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /add city/i }),
    ).toBeInTheDocument();
  });

  it("updates input value when typing", () => {
    render(<AddCity />);
    const input = screen.getByPlaceholderText(
      "Enter city name",
    ) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "London" } });
    expect(input.value).toBe("London");
  });

  it("calls addCity with capitalized input when button is clicked", async () => {
    render(<AddCity />);
    const input = screen.getByPlaceholderText("Enter city name");
    const button = screen.getByRole("button", { name: /add city/i });

    fireEvent.change(input, { target: { value: "london" } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(mockAddCity).toHaveBeenCalledWith("London");
    });

    await waitFor(() => {
      expect((input as HTMLInputElement).value).toBe("");
    });
  });

  it("disables button when loading", () => {
    (useWeatherStore.use.isLoading as jest.Mock).mockReturnValue(true);
    render(<AddCity />);
    const button = screen.getByRole("button", { name: /adding.../i });
    expect(button).toBeDisabled();
  });
});
