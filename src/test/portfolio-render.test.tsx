import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Hero from "@/components/site/Hero";
import Projects from "@/components/site/Projects";
import Services from "@/components/site/Services";
import Contact from "@/components/site/Contact";
import About from "@/components/site/About";

describe("portfolio interactions and mobile readiness", () => {
  it("renders Hero telemetry console with CSS pulse topology and switches/auto-cycles tabs", async () => {
    const { container } = render(<Hero />);

    expect(screen.getByRole("tab", { name: "Topology" })).toHaveAttribute("aria-selected", "true");
    expect(container.querySelectorAll(".telemetry-flow").length).toBeGreaterThan(0);

    // Wait for automatic tab cycling (4.5s) from Topology -> Live Logs
    await waitFor(
      () => {
        expect(screen.getByRole("tab", { name: "Live Logs" })).toHaveAttribute(
          "aria-selected",
          "true",
        );
      },
      { timeout: 6000 },
    );

    expect(await screen.findByText(/POST \/v1\/webhooks\/billing/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Queue" }));
    expect(screen.getByRole("tab", { name: "Queue" })).toHaveAttribute("aria-selected", "true");
    expect(await screen.findByText(/CELERY \+ REDIS QUEUES/i)).toBeInTheDocument();
  }, 10000);

  it("opens the 3-tab technical dossier and switches Architecture, Security & Reliability, and Stack & Trade-offs", () => {
    render(<Projects />);

    const inspectButtons = screen.getAllByRole("button", { name: /Inspect Breakdown/i });
    fireEvent.click(inspectButtons[0]);

    expect(screen.getByText(/Problem Context/i)).toBeInTheDocument();
    expect(screen.getByText(/Data & Request Flow/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Live Platform/i })).toHaveAttribute(
      "href",
      "https://lixxonstudio.online",
    );

    fireEvent.click(screen.getByRole("tab", { name: /Security & Reliability/i }));
    expect(screen.getByText(/Production Safeguards & Boundaries/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Stack & Trade-offs/i }));
    expect(screen.getByText(/Architectural Trade-off/i)).toBeInTheDocument();
  });

  it("walks through the 3-step technical scoper and generates a Gmail Web & copyable brief", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <>
        <Services />
        <Contact />
      </>,
    );

    // Pre-select capability track from Services
    const scopeLinks = screen.getAllByRole("link", { name: /Scope this track/i });
    fireEvent.click(scopeLinks[2]);

    expect(
      screen.getByRole("button", { name: /Backend Infrastructure, APIs & Integrations/i }),
    ).toHaveAttribute("aria-pressed", "true");

    // Step 1 -> Step 2
    fireEvent.click(screen.getByRole("button", { name: /Next: Scope & Timeline/i }));
    fireEvent.click(screen.getByRole("button", { name: /Payments \/ Webhooks/i }));
    fireEvent.click(screen.getByRole("button", { name: /Urgent: 2 to 3 weeks/i }));
    expect(screen.getByText(/Indicative Engagement Profile/i)).toBeInTheDocument();
    expect(screen.getByText(/Rapid 1-week sprint checkpoints/i)).toBeInTheDocument();

    // Step 2 -> Step 3
    fireEvent.click(screen.getByRole("button", { name: /Next: Brief & Dispatch/i }));

    // Validation check on empty submit
    fireEvent.click(screen.getByRole("button", { name: /Prepare & Send Technical Brief/i }));
    expect(screen.getByText(/Enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Enter a valid email address/i)).toBeInTheDocument();

    // Fill valid brief and submit fallback summary
    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: "Alex Mercer" } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), {
      target: { value: "alex@company.com" },
    });
    fireEvent.change(screen.getByLabelText(/Project Brief/i), {
      target: { value: "Need an idempotent Django webhook pipeline with Celery DLQ monitoring." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Prepare & Send Technical Brief/i }));

    expect(screen.getByText(/Your technical brief is ready to dispatch/i)).toBeInTheDocument();
    const gmailLink = screen.getByRole("link", { name: /Open in Gmail Web/i });
    expect(gmailLink.getAttribute("href")).toContain("https://mail.google.com/mail/?view=cm");
    expect(gmailLink.getAttribute("href")).toContain("lixxontech%40gmail.com");

    spy.mockRestore();
  });

  it("renders the About portrait image cleanly and falls back gracefully if loading fails", () => {
    render(<About />);
    const img = screen.getByRole("img", { name: /Olatoyosi Ridwan/i });
    expect(img).toHaveAttribute("src", "/portrait.jpg");

    fireEvent.error(img);
    expect(screen.getByText(/SYS\.PROFILE/i)).toBeInTheDocument();
  });
});
