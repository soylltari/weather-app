import { render, screen, fireEvent } from "@testing-library/react";
import ErrorToast from "@/app/components/layout/ErrorToast";
import { useWeatherStore } from "@/app/store/weatherStore";

jest.mock("@/app/store/weatherStore", () => ({
  useWeatherStore: {
    use: {
      error: jest.fn(),
      clearError: jest.fn(),
    },
  },
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}));

describe("ErrorToast Component", () => {
  const mockClearError = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useWeatherStore.use.clearError as jest.Mock).mockReturnValue(
      mockClearError,
    );
  });

  it("does not render when there is no error", () => {
    (useWeatherStore.use.error as jest.Mock).mockReturnValue(null);
    const { container } = render(<ErrorToast />);

    expect(container).toBeEmptyDOMElement();
  });

  it("renders the error message when error exists", () => {
    const errorMessage = "City not found";
    (useWeatherStore.use.error as jest.Mock).mockReturnValue(errorMessage);

    render(<ErrorToast />);

    expect(screen.getByText("Error notification")).toBeInTheDocument();
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  it("calls clearError when close button is clicked", () => {
    (useWeatherStore.use.error as jest.Mock).mockReturnValue(
      "Something went wrong",
    );

    render(<ErrorToast />);

    const closeButton = screen.getByRole("button", { name: /close error/i });
    fireEvent.click(closeButton);

    expect(mockClearError).toHaveBeenCalledTimes(1);
  });
});
