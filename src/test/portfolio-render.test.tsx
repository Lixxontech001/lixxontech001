import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Hero from "@/components/site/Hero";
import Projects from "@/components/site/Projects";
import Services from "@/components/site/Services";
import Contact from "@/components/site/Contact";

describe("portfolio interactions", () => {
  it("switches telemetry console tabs between Topology, Live Logs, and Queue", async () => {
    render(<Hero />);

    expect(screen.getByRole("tab", { name: "Topology" })).toHaveAttribute("aria-selected", "true");

    fireEvent.click(screen.getByRole("tab", { name: "Live Logs" }));
    expect(screen.getByRole("tab", { name: "Live Logs" })).toHaveAttribute("aria-selected", "true");
    expect(await screen.findByText(/POST \/v1\/webhooks\/billing/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Queue" }));
    expect(screen.getByRole("tab", { name: "Queue" })).toHaveAttribute("aria-selected", "true");
    expect(await screen.findByText(/CELERY \+ REDIS QUEUES/i)).toBeInTheDocument();
  });

  it("opens the technical breakdown dialog when inspecting a selected system", () => {
    render(<Projects />);

    const inspectButtons = screen.getAllByRole("button", { name: /Inspect Breakdown/i });
    fireEvent.click(inspectButtons[0]);

    expect(screen.getByText(/Problem Statement/i)).toBeInTheDocument();
    expect(screen.getByText(/Key Engineering Decisions/i)).toBeInTheDocument();
    expect(screen.getByText(/Security & Reliability Highlights/i)).toBeInTheDocument();
  });

  it("pre-selects the chosen capability track in the contact form", () => {
    render(
      <>
        <Services />
        <Contact />
      </>,
    );

    const scopeLinks = screen.getAllByRole("link", { name: /Scope this track/i });
    fireEvent.click(scopeLinks[2]);

    const trigger = screen.getByRole("combobox", { name: /System \/ Project Track/i });
    expect(trigger).toHaveTextContent("Backend Infrastructure, APIs & Integrations");
  });

  it("validates required contact fields before preparing an email draft", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<Contact />);

    fireEvent.click(screen.getByRole("button", { name: /Start a Project/i }));
    expect(screen.getByText(/Enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Enter a valid email address/i)).toBeInTheDocument();
    spy.mockRestore();
  });
});
