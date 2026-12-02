import type {
  CompetitiveRow,
  FlightProfilePoint,
  MatlabSimulationPoint,
} from "@/types/aerospace";

export const MATLAB_HEAT_SPREAD_SERIES: readonly MatlabSimulationPoint[] = [
  { timeSec: 0.0, meltFractionPct: 0.0, peakTempC: 24.0, midPlaneTempC: 18.0 },
  { timeSec: 5.0, meltFractionPct: 7.4, peakTempC: 48.2, midPlaneTempC: 19.8 },
  { timeSec: 10.0, meltFractionPct: 18.6, peakTempC: 65.4, midPlaneTempC: 23.1 },
  { timeSec: 15.0, meltFractionPct: 32.1, peakTempC: 76.9, midPlaneTempC: 28.4 },
  { timeSec: 20.0, meltFractionPct: 46.8, peakTempC: 84.5, midPlaneTempC: 34.7 },
  { timeSec: 25.0, meltFractionPct: 60.5, peakTempC: 90.8, midPlaneTempC: 41.2 },
  { timeSec: 30.0, meltFractionPct: 72.9, peakTempC: 95.6, midPlaneTempC: 48.6 },
  { timeSec: 35.0, meltFractionPct: 82.4, peakTempC: 99.4, midPlaneTempC: 56.1 },
  { timeSec: 40.0, meltFractionPct: 89.3, peakTempC: 102.7, midPlaneTempC: 63.8 },
  { timeSec: 45.0, meltFractionPct: 94.2, peakTempC: 105.1, midPlaneTempC: 71.0 },
  { timeSec: 50.0, meltFractionPct: 97.4, peakTempC: 107.2, midPlaneTempC: 77.6 },
  { timeSec: 54.0, meltFractionPct: 98.9, peakTempC: 108.4, midPlaneTempC: 82.5 },
  { timeSec: 58.0, meltFractionPct: 99.7, peakTempC: 109.3, midPlaneTempC: 87.2 },
] as const;

export const MATLAB_CAPTION_DISCLOSURE =
  "Models rapid baseplate heating and melting kinetics across a 20 mm periodic aluminum-PCM lattice (99.7% melted, T_peak = 109.3C at t = 58.0 s). Sub-zero -60C cold-soak solidification simulation and physical TVAC testing are next-phase validation milestones.";

export const DUAL_ZONE_FLIGHT_PROFILE: readonly FlightProfilePoint[] = [
  { timeMin: 0, stratosCoreC: 24.0, uninsulatedBoomC: 24.0, ambientC: 28.0 },
  { timeMin: 20, stratosCoreC: 22.8, uninsulatedBoomC: 4.5, ambientC: -12.0 },
  { timeMin: 40, stratosCoreC: 21.1, uninsulatedBoomC: -24.0, ambientC: -48.0 },
  { timeMin: 60, stratosCoreC: 19.6, uninsulatedBoomC: -49.5, ambientC: -60.0 },
  { timeMin: 90, stratosCoreC: 18.4, uninsulatedBoomC: -58.2, ambientC: -60.0 },
  { timeMin: 120, stratosCoreC: 17.8, uninsulatedBoomC: -59.6, ambientC: -60.0 },
  { timeMin: 150, stratosCoreC: 16.5, uninsulatedBoomC: -59.9, ambientC: -60.0 },
  { timeMin: 180, stratosCoreC: 14.2, uninsulatedBoomC: -60.0, ambientC: -60.0 },
  { timeMin: 210, stratosCoreC: 11.4, uninsulatedBoomC: -60.0, ambientC: -60.0 },
  { timeMin: 240, stratosCoreC: 8.9, uninsulatedBoomC: -60.0, ambientC: -60.0 },
] as const;

export const COMPETITIVE_LANDSCAPE_MATRIX: readonly CompetitiveRow[] = [
  {
    architecture: "Stratos Thermal (Al 3003 / TPMS + PCM)",
    activePower: "0 W Passive",
    bulkConductivity: "> 150 W/m·K metallic matrix",
    enthalpyBuffer: "200-220 kJ/kg (~18C plateau)",
    vacuumResilience: "Hermetic bellows + aerogel/IR shell",
    singlePointRisk: "Eliminated (Zero heater circuit)",
    isStratos: true,
  },
  {
    architecture: "Active Kapton / PTC Heaters",
    activePower: "10-60+ W continuous drain",
    bulkConductivity: "Local surface film",
    enthalpyBuffer: "None (Battery dependent)",
    vacuumResilience: "High conductive/power loss",
    singlePointRisk: "High (Relay / wiring / thermostat fault)",
  },
  {
    architecture: "CNC / Brazed PCM Heat Sinks",
    activePower: "0 W Passive",
    bulkConductivity: "High (Fixed fin geometry)",
    enthalpyBuffer: "Limited by stagnant fin pockets",
    vacuumResilience: "Heavy rigid billet mass",
    singlePointRisk: "Low, high mass penalty",
  },
  {
    architecture: "Bulk Raw PCM Pouches",
    activePower: "0 W Passive",
    bulkConductivity: "~0.2 W/m·K (Thermal insulator)",
    enthalpyBuffer: "Trapped behind frozen outer crust",
    vacuumResilience: "Pouch rupture risk at < 10 hPa",
    singlePointRisk: "Core freeze-out gradient",
  },
  {
    architecture: "Passive EPS / Aerogel Blankets",
    activePower: "0 W Passive",
    bulkConductivity: "< 0.022 W/(m·K) (Insulator only)",
    enthalpyBuffer: "Zero latent phase reserve",
    vacuumResilience: "Saturates after 2-6 hr cold soak",
    singlePointRisk: "Gradual thermal runaway cold",
  },
] as const;
