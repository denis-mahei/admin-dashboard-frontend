import { describe, expect, it } from "vitest";
import { normalizedDate } from "@/lib/utils/normalizedDate";

describe("normalizedDate", () => {
  it("should format date", () => {
    const result = normalizedDate(new Date("2026,08,22"));
    expect(result).toBe("August 22, 2026");
  });
  it("should date string", () => {
    const result = normalizedDate("2026-08-22");
    expect(result).toBe("August 22, 2026");
  });
});
