import { describe, expect, it } from "vitest";
import {
  aboutContent,
  architectureComparison,
  budgetRanges,
  clientFit,
  engineeringStandards,
  faqs,
  guarantees,
  heroData,
  process,
  projects,
  requirementChips,
  services,
  site,
  technicalStack,
  timelineOptions,
} from "@/content/site";

describe("portfolio studio specifications and copy guardrails", () => {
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

  it("defines 4 standards, 3 stack rows, 4 guarantees, 4 systems, 4 process steps, and 6 FAQs", () => {
    expect(engineeringStandards).toHaveLength(4);
    expect(technicalStack).toHaveLength(3);
    expect(guarantees).toHaveLength(4);
    expect(projects).toHaveLength(4);
    expect(process).toHaveLength(4);
    expect(faqs).toHaveLength(6);
    expect(architectureComparison.fragile.rows).toHaveLength(3);
    expect(architectureComparison.standard.rows).toHaveLength(3);
  });

  it("enforces Lixxon Studio URL, /cv.pdf, /portrait.jpg, 2026 dates, zero dashes, and zero AI clichés", () => {
    expect(projects[0].title).toContain("Lixxon Studio");
    expect(projects[0].liveUrl).toBe("https://www.lixxonstudio.online");
    expect(site.cv).toBe("/cv.pdf");
    expect(site.portraitUrl).toBe("/portrait.jpg");
    expect(site.copyrightYear).toBe("2026");
    expect(site.brand).toBe("Lixxon Tech");

    const serialized = JSON.stringify({
      site,
      heroData,
      architectureComparison,
      projects,
      engineeringStandards,
      technicalStack,
      services,
      guarantees,
      clientFit,
      process,
      aboutContent,
      faqs,
      requirementChips,
      timelineOptions,
      budgetRanges,
    });

    expect(serialized).not.toContain("2025");
    expect(serialized).not.toContain("Lixxon_Tech");
    expect(serialized).not.toMatch(/[\u2014\u2013]/);
    expect(serialized).not.toMatch(/\b(delve|elevate|seamlessly|cutting-edge|game-changer|unlock|testament)\b/i);
    expect(serialized).not.toMatch(/AI Augmented Development/i);
    expect(serialized).not.toMatch(/Crafted with Django/i);
  });
});
