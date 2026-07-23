import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NotFound from "./NotFound";

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <NotFound />
    </MemoryRouter>
  );

describe("NotFound", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the 404 heading and message", () => {
    renderAt("/missing");
    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(screen.getByText("Oops! Page not found")).toBeInTheDocument();
  });

  it("renders a link back to home", () => {
    renderAt("/missing");
    const link = screen.getByRole("link", { name: /return to home/i });
    expect(link).toHaveAttribute("href", "/");
  });

  it("logs the attempted path to console.error", () => {
    const spy = vi.spyOn(console, "error");
    renderAt("/some/broken/route");
    expect(spy).toHaveBeenCalledWith(
      "404 Error: User attempted to access non-existent route:",
      "/some/broken/route"
    );
  });
});
