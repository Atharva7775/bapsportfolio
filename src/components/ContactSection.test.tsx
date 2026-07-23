import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ContactSection from "./ContactSection";

describe("ContactSection", () => {
  it("renders the section with the contact anchor id", () => {
    const { container } = render(<ContactSection />);
    expect(container.querySelector("section#contact")).toBeInTheDocument();
  });

  it("exposes a mailto link to the owner", () => {
    render(<ContactSection />);
    const emailLinks = screen.getAllByRole("link", { name: /email/i });
    expect(
      emailLinks.some(
        (link) =>
          link.getAttribute("href") === "mailto:bapat.atharva9@gmail.com"
      )
    ).toBe(true);
  });

  it("exposes a LinkedIn link that opens in a new tab safely", () => {
    render(<ContactSection />);
    const linkedin = screen.getByRole("link", { name: /connect on linkedin/i });
    expect(linkedin).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/atharva-bapat/"
    );
    expect(linkedin).toHaveAttribute("target", "_blank");
    expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("offers a downloadable resume", () => {
    render(<ContactSection />);
    const resume = screen.getByRole("link", { name: /download resume/i });
    expect(resume).toHaveAttribute("download", "Atharva Bapat Resume.pdf");
  });
});
