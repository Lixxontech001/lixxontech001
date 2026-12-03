import { describe, expect, it } from "vitest";
import {
  aboutContent,
  engineeringStandards,
  faqs,
  heroData,
  process,
  projects,
  services,
  site,
  technicalStack,
} from "@/content/site";

describe("portfolio overhaul specifications", () => {
  it("uses the five exact starting prices and capability tracks", () => {
    expect(services).toHaveLength(5);
    expect(services.map((service) => service.starting)).toEqual([
      "$2,500",
      "$1,500",
      "$1,200",
      "$1,000",
      "$700",
    ]);
  });

  it("defines 4 engineering standards, 3 stack rows, 4 systems, 4 process steps, and 6 FAQs", () => {
    expect(engineeringStandards).toHaveLength(4);
    expect(technicalStack).toHaveLength(3);
    expect(projects).toHaveLength(4);
    expect(process).toHaveLength(4);
    expect(faqs).toHaveLength(6);
  });

  it("includes Lixxon Studio and 2026 metadata without legacy 2025 or banned phrases", () => {
    expect(projects[0].title).toContain("Lixxon Studio");
    expect(site.copyrightYear).toBe("2026");
    expect(site.brand).toBe("Lixxon Tech");

    const serialized = JSON.stringify({
      site,
      heroData,
      projects,
      engineeringStandards,
      technicalStack,
      services,
      process,
      aboutContent,
      faqs,
    });

    expect(serialized).not.toContain("2025");
    expect(serialized).not.toContain("Lixxon_Tech");
    expect(serialized).not.toMatch(/[—–]/);
    expect(serialized).not.toMatch(/AI Augmented Development/i);
    expect(serialized).not.toMatch(/Crafted with Django/i);
    expect(serialized).not.toMatch(/representative reference product/i);
  });
});
