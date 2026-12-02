import { CutawayWorkstationClient } from "../../components/interactive/CutawayWorkstationClient";
import { AeoAnswerBrief } from "../../components/sections/AeoAnswerBrief";
import { TechnicalFaqSection } from "../../components/sections/TechnicalFaqSection";
import { RelatedSpecsNav } from "../../components/seo/RelatedSpecsNav";
import { RouteBreadcrumbs } from "../../components/seo/RouteBreadcrumbs";
import { ActionButton } from "../../components/ui/ActionButton";
import { VerificationPill } from "../../components/ui/VerificationPill";
import { ROUTE_AEO_SPECS } from "../../data/aeo";
import { CUTAWAY_FAQS } from "../../data/faq";
import { buildRouteMetadata } from "../../lib/seo";

export const metadata = buildRouteMetadata("/cutaway");

const ASSEMBLY_LAYER_TABLE = [
  {
    layer: "Outer Insulation Shell",
    composition: "0.8 mm composite twill skin + 8.2 mm EPE foam + 3.0 mm aerogel blanket",
    thickness: "12.0 mm stepped wall (3 mm chamfer)",
    role: "Limits conductive leak at < 10 hPa and shields parachute recovery shock.",
  },
  {
    layer: "TPMS Gyroid Core",
    composition: "Al 3003 / AlSi10Mg sheet gyroid lattice (k > 150 W/m*K)",
    thickness: "12.0 mm unit cell",
    role: "Eliminates stagnant paraffin zones with continuous 3D metallic conduction.",
  },
  {
    layer: "Macro-PCM Fill",
    composition: "Paraffin organic PCM inside open TPMS pores (220 kJ/kg latent heat)",
    thickness: "Full pore infiltration",
    role: "Toggleable between crystallized Solid cold-soak and Liquid ascent melt states.",
  },
  {
    layer: "Inner Distribution Plate",
    composition: "2.0 mm brushed Al wall with copper thermal grounding pads",
    thickness: "2.0 mm structural wall",
    role: "Spreads stored latent enthalpy uniformly across the protected electronics bay.",
  },
  {
    layer: "Avionics Bay Assembly",
    composition: "2S2P 3.6 V Li-ion pack, EPS-2 / OBC-3 / TT&C PC/104 boards, nadir optics",
    thickness: "48 x 48 x 98 mm cavity",
    role: "Houses flight battery, processor, RF transceiver, and sealed nadir imager.",
  },
] as const;

const WORKSTATION_HOTKEYS = [
  { key: "I", action: "Isometric Reset", detail: "Flies camera to default stepped cutaway framing" },
  { key: "F", action: "Front View", detail: "Aligns orthographic/perspective view to +Z front axis" },
  { key: "T", action: "Top View", detail: "Inspects radial layer thickness from +Y top axis" },
  { key: "R", action: "Right View", detail: "Inspects internal stack elevation from +X right axis" },
  { key: "P", action: "Projection Toggle", detail: "Switches between Orthographic and Perspective 26 deg" },
] as const;

export default function CutawayPage() {
  const spec = ROUTE_AEO_SPECS["/cutaway"];

  return (
    <>
      <section aria-label="Interactive 3D CAD enclosure cutaway workstation">
        <CutawayWorkstationClient />
      </section>

      <section className="relative overflow-hidden border-b border-grid bg-canvas py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="telemetry-grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black_25%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <RouteBreadcrumbs pageName={spec.pageName} />
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-semibold text-primary-ink">
              CAD Architecture &middot; STRATOS-1.5U Workstation
            </p>
            <VerificationPill level="CAD_ARCHITECTURE" />
          </div>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            Interactive 3D Enclosure CAD Cutaway Workbench
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Orbit the 100 x 100 x 150 mm stepped quarter-section assembly, toggle
            individual physical layers, switch PCM Solid and Liquid states, and
            inspect internal Li-ion, PC/104, and nadir optics subsystems.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ActionButton href="/contact#dossier-console" variant="primary">
              Request Technical Dossier
            </ActionButton>
            <ActionButton href="/technology" variant="secondary">
              Compare Honeycomb &amp; DMLS Specs
            </ActionButton>
          </div>
        </div>
      </section>

      <AeoAnswerBrief spec={spec} surface="surface" />

      <section className="border-b border-grid bg-canvas py-14 sm:py-16">
        <div className="mx-auto max-w-[1400px] space-y-12 px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Stepped Quarter-Section Subsystems
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
              Each tree layer in the 3D workstation corresponds to a distinct
              thermal resistance or enthalpy storage zone in the 1.5U CAD model.
            </p>

            <div className="mt-6 overflow-x-auto rounded-md border border-grid bg-surface">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-grid bg-elevated text-xs font-semibold text-ink-secondary">
                    <th className="px-4 py-3">Layer</th>
                    <th className="px-4 py-3">Composition</th>
                    <th className="px-4 py-3">Dimension</th>
                    <th className="px-4 py-3">Thermal &amp; Structural Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-grid">
                  {ASSEMBLY_LAYER_TABLE.map((row) => (
                    <tr key={row.layer} className="hover:bg-elevated/40">
                      <td className="px-4 py-3 font-semibold text-ink-primary">
                        {row.layer}
                      </td>
                      <td className="px-4 py-3 text-ink-secondary">
                        {row.composition}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-cold">
                        {row.thickness}
                      </td>
                      <td className="px-4 py-3 text-ink-secondary">
                        {row.role}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Workstation Camera &amp; Display Shortcuts
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
              Drag with left mouse button to orbit, right-drag to pan, scroll to
              zoom, hover any solid part for component telemetry, or press keys
              below to snap camera views.
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {WORKSTATION_HOTKEYS.map((item) => (
                <div
                  key={item.key}
                  className="rounded-md border border-grid bg-surface p-4"
                >
                  <dt className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-ink-primary">
                      {item.action}
                    </span>
                    <kbd className="rounded border border-strong bg-canvas px-2 py-0.5 font-mono text-xs font-semibold text-primary-ink">
                      {item.key}
                    </kbd>
                  </dt>
                  <dd className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <RelatedSpecsNav links={spec.relatedRoutes} surface="surface" />
      <TechnicalFaqSection
        routePath="/cutaway"
        faqs={CUTAWAY_FAQS}
        surface="canvas"
      />
    </>
  );
}
