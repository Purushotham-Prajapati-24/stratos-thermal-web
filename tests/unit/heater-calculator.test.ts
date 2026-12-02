import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  calculateHeaterTradeoff,
  HEATER_BOUNDS,
} from "@/lib/heater-calculator";
import { generateTacticalReferenceId } from "@/lib/reference-id";

describe("calculateHeaterTradeoff", () => {
  it("computes exact electrical energy saved in Wh and kWh", () => {
    const res = calculateHeaterTradeoff({
      profileId: "tactical-uav",
      durationHours: 4,
      heaterWatts: 30,
    });
    assert.equal(res.energySavedWh, 120);
    assert.equal(res.energySavedKwh, 0.12);
    assert.equal(res.verification, "PARAMETRIC_ENGINEERING_MODEL");
  });

  it("clamps duration and power values to engineering bounds", () => {
    const low = calculateHeaterTradeoff({
      profileId: "cubesat-1.5u",
      durationHours: 0.2,
      heaterWatts: 2,
    });
    assert.equal(low.durationHours, HEATER_BOUNDS.MIN_DURATION_HOURS);
    assert.equal(low.heaterWatts, HEATER_BOUNDS.MIN_HEATER_WATTS);

    const high = calculateHeaterTradeoff({
      profileId: "solar-haps",
      durationHours: 24,
      heaterWatts: 150,
    });
    assert.equal(high.durationHours, HEATER_BOUNDS.MAX_DURATION_HOURS);
    assert.equal(high.heaterWatts, HEATER_BOUNDS.MAX_HEATER_WATTS);
  });

  it("flags high savings impact when energy saved exceeds 200 Wh", () => {
    const res = calculateHeaterTradeoff({
      profileId: "solar-haps",
      durationHours: 8,
      heaterWatts: 45,
    });
    assert.equal(res.energySavedWh, 360);
    assert.match(res.auxiliaryMassImpact, /High savings potential/);
  });
});

describe("generateTacticalReferenceId", () => {
  it("generates deterministic prefix by track", () => {
    const fixedDate = new Date("2026-12-02T00:00:00Z");
    assert.equal(
      generateTacticalReferenceId("defense-haps", fixedDate, "A1B2"),
      "STT-DEF-20261202-A1B2",
    );
    assert.equal(
      generateTacticalReferenceId("balloon-rideshare", fixedDate, "FF09"),
      "STT-STR-20261202-FF09",
    );
  });
});
