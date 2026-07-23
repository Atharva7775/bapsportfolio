import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "./Header";

describe("Header", () => {
  let scrollIntoView: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the name and navigation buttons", () => {
    render(<Header />);
    expect(screen.getByText("Atharva Bapat")).toBeInTheDocument();
    ["Home", "About", "Experience", "Projects"].forEach((label) => {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    });
    expect(
      screen.getByRole("button", { name: /let's connect/i })
    ).toBeInTheDocument();
  });

  it("scrolls to the matching section when a nav button is clicked", async () => {
    const user = userEvent.setup();
    const section = document.createElement("section");
    section.id = "about";
    document.body.appendChild(section);

    render(<Header />);
    await user.click(screen.getByRole("button", { name: "About" }));

    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });
    section.remove();
  });

  it("does not throw when the target section is absent", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole("button", { name: "Projects" }));
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it("applies the active style to the clicked nav item", async () => {
    const user = userEvent.setup();
    const section = document.createElement("section");
    section.id = "experience";
    document.body.appendChild(section);

    render(<Header />);
    const button = screen.getByRole("button", { name: "Experience" });
    await user.click(button);

    expect(button).toHaveClass("text-blue-400");
    section.remove();
  });
});
