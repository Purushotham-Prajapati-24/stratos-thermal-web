import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { HERO_METRICS } from "@/data/metrics";
import { CUTAWAY_MODES, SYSTEM_PILLARS, THERMAL_LAYERS } from "@/data/systems";
import { DEFENSE_USE_CASES } from "@/data/defense";
import { BALLOON_ROADMAP_STAGES } from "@/data/balloon";
import { IP_ROADMAP_MILESTONES } from "@/data/institution";

function collectSourceFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

describe("Data Honesty & Design Governance Enforcement", () => {
  it("tags all verified datasets with a valid VerificationLevel", () => {
    for (const metric of HERO_METRICS) assert.ok(metric.verification);
    for (const pillar of SYSTEM_PILLARS) assert.ok(pillar.verification);
    for (const layer of THERMAL_LAYERS) assert.ok(layer.verification);
    for (const mode of CUTAWAY_MODES) assert.ok(mode.verification);
    for (const defenseItem of DEFENSE_USE_CASES)
      assert.ok(defenseItem.verification);
    for (const stage of BALLOON_ROADMAP_STAGES) assert.ok(stage.verification);
    for (const milestone of IP_ROADMAP_MILESTONES)
      assert.ok(milestone.verification);
  });

  it("contains zero em-dashes, separator en-dashes, purple tokens, or banned unverified claims across src/", () => {
    const srcRoot = path.resolve(process.cwd(), "src");
    const files = collectSourceFiles(srcRoot);
    assert.ok(files.length > 10);

    const bannedPatterns = [
      { label: "em-dash", regex: /\u2014/ },
      { label: "en-dash", regex: /\u2013/ },
      { label: "unverified TAM", regex: /\$5\.8B/i },
      { label: "unverified flight endurance", regex: /\+3 to \+4 hours/i },
      {
        label: "unrelated rover/spraybot",
        regex: /\b(spraybot|pneumatic arm|agricultural rover)\b/i,
      },
      {
        label: "purple/indigo tailwind utility",
        regex: /\b(purple|violet|indigo)-\d{2,3}\b/i,
      },
      { label: "localStorage usage", regex: /\blocalStorage\b/ },
    ];

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      for (const check of bannedPatterns) {
        assert.equal(
          check.regex.test(content),
          false,
          `Found banned pattern [${check.label}] in ${file}`,
        );
      }
      if (
        !file.endsWith("opengraph-image.tsx") &&
        !file.endsWith("globals.css")
      ) {
        assert.equal(
          /#[0-9a-fA-F]{6}\b/.test(content),
          false,
          `Found hardcoded hex color outside globals.css/opengraph-image.tsx in ${file}`,
        );
      }
    }
  });
});
