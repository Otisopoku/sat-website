import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import App from "../App";
import apiClient from "../api/apiClient";

// ✅ Create a manual mock that matches how the module is imported
vi.mock("../api/apiClient", () => {
  return {
    __esModule: true, // ✅ makes default export work
    default: { get: vi.fn() },
  };
});

describe("App component", () => {
  it("fetches data and displays it", async () => {
    const mockData = { data: { status: "Server is running" } };

    // ✅ Access the mock safely
    const mockedApi = vi.mocked(apiClient, true);
    mockedApi.get.mockResolvedValueOnce(mockData);

    render(<App />);

    // Assert that the text shows up after fetching
    await waitFor(() =>
      expect(screen.getByText("Server is running")).toBeInTheDocument()
    );
  });

  it("handles errors gracefully", async () => {
    const mockedApi = vi.mocked(apiClient, true);
    mockedApi.get.mockRejectedValueOnce(new Error("Network Error"));

    render(<App />);

    await waitFor(() =>
      expect(screen.queryByText("Server is running")).not.toBeInTheDocument()
    );
  });
});
