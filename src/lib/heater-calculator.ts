import type { MissionProfileId, VerificationLevel } from "@/types/aerospace";

export interface HeaterTradeoffInput {
  readonly profileId: MissionProfileId;
  readonly durationHours: number;
  readonly heaterWatts: number;
}

export interface HeaterTradeoffResult {
  readonly profileId: MissionProfileId;
  readonly durationHours: number;
  readonly heaterWatts: number;
  readonly energySavedWh: number;
  readonly energySavedKwh: number;
  readonly auxiliaryMassImpact: string;
  readonly singlePointFailureRisk: string;
  readonly legacyFailureMode: string;
  readonly verification: VerificationLevel;
}

export const HEATER_BOUNDS = {
  MIN_DURATION_HOURS: 2,
  MAX_DURATION_HOURS: 8,
  MIN_HEATER_WATTS: 10,
  MAX_HEATER_WATTS: 60,
} as const;

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes parametric electrical energy conserved by replacing active
 * resistive patch heaters with a 0 W passive PCM-TPMS containment enclosure.
 */
export function calculateHeaterTradeoff(
  input: HeaterTradeoffInput,
): HeaterTradeoffResult {
  const durationHours = Number(
    clamp(
      input.durationHours,
      HEATER_BOUNDS.MIN_DURATION_HOURS,
      HEATER_BOUNDS.MAX_DURATION_HOURS,
    ).toFixed(1),
  );
  const heaterWatts = Math.round(
    clamp(
      input.heaterWatts,
      HEATER_BOUNDS.MIN_HEATER_WATTS,
      HEATER_BOUNDS.MAX_HEATER_WATTS,
    ),
  );

  const energySavedWh = Number((heaterWatts * durationHours).toFixed(1));
  const energySavedKwh = Number((energySavedWh / 1000).toFixed(3));

  const auxiliaryMassImpact =
    energySavedWh >= 200
      ? "High savings potential: targets up to ~60% thermal battery mass reduction"
      : "Moderate savings potential: targets up to ~60% auxiliary heater reserve cut";

  return {
    profileId: input.profileId,
    durationHours,
    heaterWatts,
    energySavedWh,
    energySavedKwh,
    auxiliaryMassImpact,
    singlePointFailureRisk: "Eliminated (0 W Passive Containment)",
    legacyFailureMode:
      "Active circuit dependency (thermostat, relay, wiring harness failure risk)",
    verification: "PARAMETRIC_ENGINEERING_MODEL",
  };
}
