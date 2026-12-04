import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Hero from "@/components/site/Hero";
import WhyMe from "@/components/site/WhyMe";
import Projects from "@/components/site/Projects";
import Services from "@/components/site/Services";
import Contact from "@/components/site/Contact";
import About from "@/components/site/About";
import CommandMenu from "@/components/site/CommandMenu";
import Navbar from "@/components/site/Navbar";

describe("portfolio studio UI interactions", () => {
  it("opens the Command Palette via Cmd+K and triggers a dossier event", () => {
    render(
      <>
        <Navbar />
        <CommandMenu />
        <Projects />
      </>,
    );

    fireEvent.keyDown(window, { key: "k", metaKey: true });
    expect(screen.getByPlaceholderText(/Type a command, system dossier/i)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("option", { name: /Idempotent Payment & Webhook Reconciliation Engine/i }),
    );
    expect(screen.getByRole("tab", { name: /System Blueprint/i })).toBeInTheDocument();
  });

  it("runs Hero telemetry auto-cycling and the Simulate Timeout failure sequence", async () => {
    const { container } = render(<Hero />);

    expect(screen.getByRole("tab", { name: "Topology" })).toHaveAttribute("aria-selected", "true");
    expect(container.querySelectorAll(".telemetry-flow").length).toBeGreaterThan(0);

    // Trigger failure-mode simulator and check Stage 1 + Stage 2
    fireEvent.click(screen.getByRole("button", { name: /Simulate Timeout/i }));
    expect(screen.getByText(/504 Gateway Timeout/i)).toBeInTheDocument();
    await waitFor(
      () => {
        expect(screen.getByText(/Idempotency Key Locked/i)).toBeInTheDocument();
      },
      { timeout: 2200 },
    );

    // Switch manually to Live Logs and Queue
    fireEvent.click(screen.getByRole("tab", { name: "Live Logs" }));
    expect(screen.getByRole("tab", { name: "Live Logs" })).toHaveAttribute("aria-selected", "true");
    expect(await screen.findByText(/STREAM · PROD-EU-WEST/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Queue" }));
    expect(screen.getByRole("tab", { name: "Queue" })).toHaveAttribute("aria-selected", "true");
    expect(await screen.findByText(/CELERY \+ REDIS QUEUES/i)).toBeInTheDocument();
  }, 10000);

  it("toggles between Fragile MVP / Spreadsheet Ops and Lixxon Production Standard", () => {
    render(<WhyMe />);

    expect(screen.getByText(/Idempotent keys \+ Redis\/Celery async workers/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Fragile MVP \/ Spreadsheet Ops/i }));
    expect(screen.getByText(/Blocking sync calls \+ duplicate charge risk/i)).toBeInTheDocument();
    expect(screen.getByText(/UI-hidden admin buttons \+ shared spreadsheets/i)).toBeInTheDocument();
  });

  it("opens the 3-tab technical dossier and links to Lixxon Studio", () => {
    render(<Projects />);

    const inspectButtons = screen.getAllByRole("button", { name: /Inspect Breakdown/i });
    fireEvent.click(inspectButtons[0]);

    expect(screen.getByText(/Business Problem/i)).toBeInTheDocument();
    expect(screen.getByText(/Step-by-Step Data Flow/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Live Platform/i })).toHaveAttribute(
      "href",
      "https://www.lixxonstudio.online",
    );

    fireEvent.click(screen.getByRole("tab", { name: /Security & Failure Paths/i }));
    expect(screen.getByText(/Engineering Safeguards & Failure Handling/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Stack & Trade-Offs/i }));
    expect(screen.getByText(/Architectural Trade-Off/i)).toBeInTheDocument();
  });

  it("walks through the 3-step scoper and prepares Gmail Web and formatted brief actions", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <>
        <Services />
        <Contact />
      </>,
    );

    const scopeLinks = screen.getAllByRole("link", { name: /Scope this track/i });
    fireEvent.click(scopeLinks[2]);

    expect(
      screen.getByRole("button", { name: /Backend Infrastructure, APIs & Integrations/i }),
    ).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: /Next: Technical Scope & Timeline/i }));
    fireEvent.click(screen.getByRole("button", { name: /Payments & Webhooks/i }));
    fireEvent.click(screen.getByRole("button", { name: /2 to 3 Weeks/i }));
    expect(screen.getByText(/Engagement Profile/i)).toBeInTheDocument();
    expect(screen.getByText(/Written technical scope within 24 hours/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Next: Brief & Send/i }));
    fireEvent.click(screen.getByRole("button", { name: /Submit Technical Brief/i }));
    expect(screen.getByText(/Enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Enter a valid work email address/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: "Alex Mercer" } });
    fireEvent.change(screen.getByLabelText(/Work Email/i), {
      target: { value: "alex@company.com" },
    });
    fireEvent.change(screen.getByLabelText(/Project Brief/i), {
      target: { value: "Need an idempotent Django webhook pipeline with FOR UPDATE SKIP LOCKED sweeps." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Submit Technical Brief/i }));

    expect(
      screen.getByRole("heading", { name: /Ready-to-Send Technical Brief/i }),
    ).toBeInTheDocument();
    const gmailLink = screen.getByRole("link", { name: /Open in Gmail Web/i });
    expect(gmailLink.getAttribute("href")).toContain("https://mail.google.com/mail/?view=cm");
    expect(gmailLink.getAttribute("href")).toContain("lixxontech%40gmail.com");

    spy.mockRestore();
  }, 15000);

  it("renders the About portrait image and falls back cleanly on error", () => {
    render(<About />);
    const img = screen.getByRole("img", { name: /Olatoyosi Ridwan/i });
    expect(img).toHaveAttribute("src", "/portrait.jpg");

    fireEvent.error(img);
    expect(screen.getByText(/SYS\.PROFILE/i)).toBeInTheDocument();
  });
});
