import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { inquirySchema } from "@/schemas/inquiry.schema";

describe("inquirySchema", () => {
  it("accepts a valid defense dossier request", () => {
    const result = inquirySchema.safeParse({
      track: "defense-haps",
      name: "Dr. Ananya Rao",
      organization: "DRDO Frontier Systems",
      email: "ananya.rao@example.org",
      targetTempEnvelope: "20 km HAPS loiter at -60C for 8 hour night cycle",
      companyWebsiteTrap: "",
    });
    assert.equal(result.success, true);
  });

  it("rejects invalid email and insufficient thermal envelope notes", () => {
    const result = inquirySchema.safeParse({
      track: "cubesat-newspace",
      name: "A",
      organization: "B",
      email: "not-an-email",
      targetTempEnvelope: "short",
    });
    assert.equal(result.success, false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      assert.ok(errors.name);
      assert.ok(errors.email);
      assert.ok(errors.targetTempEnvelope);
    }
  });

  it("rejects non-empty honeypot submissions", () => {
    const result = inquirySchema.safeParse({
      track: "incubator-investor",
      name: "Test User",
      organization: "Test Fund",
      email: "vc@example.com",
      targetTempEnvelope: "Reviewing NIDHI-PRAYAS prototype timeline.",
      companyWebsiteTrap: "https://spam.example.com",
    });
    assert.equal(result.success, false);
  });
});
