import { describe, expect, it } from "vitest";
import { services } from "@/content/site";

describe("portfolio service pricing", () => {
  it("uses the five starting prices specified in the portfolio brief", () => {
    expect(services.map((service) => service.starting)).toEqual([
      "$2,500",
      "$1,500",
      "$1,200",
      "$1,000",
      "$700",
    ]);
  });
});
