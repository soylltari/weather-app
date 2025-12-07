import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "@/app/components/layout/Navbar";
import { useWeatherStore } from "@/app/store/weatherStore";

jest.mock("@/app/store/weatherStore", () => ({
  useWeatherStore: {
    use: {
      searchQuery: jest.fn(),
      setSearchQuery: jest.fn(),
    },
  },
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}));

describe("Navbar Component", () => {
  const mockSetSearchQuery = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useWeatherStore.use.searchQuery as jest.Mock).mockReturnValue("");
    (useWeatherStore.use.setSearchQuery as jest.Mock).mockReturnValue(
      mockSetSearchQuery,
    );
  });

  it("renders the logo and title", () => {
    render(<Navbar />);
    expect(screen.getByText("Weather Dashboard")).toBeInTheDocument();
  });

  it("renders current date", () => {
    render(<Navbar />);
    const dateElement = screen.getByText(/, \w+day$/);
    expect(dateElement).toBeInTheDocument();
  });

  it("updates search query in store on input change", () => {
    render(<Navbar />);
    const input = screen.getByPlaceholderText("Search city...");

    fireEvent.change(input, { target: { value: "Tok" } });

    expect(mockSetSearchQuery).toHaveBeenCalledWith("Tok");
  });

  it("toggles search input visibility on mobile click", () => {
    render(<Navbar />);

    const toggleBtn = screen.getByLabelText("Open search");
    fireEvent.click(toggleBtn);

    const closeBtn = screen.getByText("✕");
    expect(closeBtn).toBeInTheDocument();

    fireEvent.click(closeBtn);
    expect(screen.queryByText("✕")).not.toBeInTheDocument();
  });
});
