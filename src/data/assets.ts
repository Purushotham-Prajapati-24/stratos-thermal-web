import type { AssetSlotId, EngineeringAssetSpec } from "@/types/aerospace";

export const ENGINEERING_ASSETS: Record<AssetSlotId, EngineeringAssetSpec> = {
  fig1_isometric: {
    id: "fig1_isometric",
    title: "STRATOS-1.5U Isometric Cutaway Assembly",
    publicPath: "/images/fig1_isometric.png",
    aspectLabel: "100 x 100 x 150 mm | 3/4 Cutaway",
    caption:
      "Isometric CAD assembly showing 12.0 mm outer shell, TPMS Gyroid lattice, and 48 x 48 x 98 mm inner bay.",
    verification: "CAD_ARCHITECTURE",
  },
  fig2_front: {
    id: "fig2_front",
    title: "Orthographic Front Elevation",
    publicPath: "/images/fig2_front.png",
    aspectLabel: "100 x 150 mm Envelope",
    caption:
      "Front elevation highlighting concentric stepped bay geometry (6/8 mm structural offsets) and Nadir optics bore.",
    verification: "CAD_ARCHITECTURE",
  },
  fig3_top: {
    id: "fig3_top",
    title: "Orthographic Top Cross-Section",
    publicPath: "/images/fig3_top.png",
    aspectLabel: "100 x 100 mm Cross-Section",
    caption:
      "Top cutaway showing 0.8 mm skin, 8.2 mm EPE foam, 3.0 mm aerogel, 12.0 mm TPMS cell matrix, and 2.0 mm Al/Cu plate.",
    verification: "CAD_ARCHITECTURE",
  },
  fig4_side: {
    id: "fig4_side",
    title: "Orthographic Side Profile",
    publicPath: "/images/fig4_side.png",
    aspectLabel: "100 x 150 mm Thermal Stack",
    caption:
      "Side section routing latent heat from hermetic PCM canisters across Cu thermal grounding pads.",
    verification: "CAD_ARCHITECTURE",
  },
  fig5_matlab: {
    id: "fig5_matlab",
    title: "MATLAB 4-Panel Lattice Heat-Spread Plot",
    publicPath: "/images/fig5_matlab.png",
    aspectLabel: "20 mm Periodic Cell | t = 0 to 58.0 s",
    caption:
      "Rapid melting/heat-spreading verification (99.7% PCM melted, T_peak = 109.3C at 58.0 s).",
    verification: "MATLAB_HEAT_SPREAD_MODEL",
  },
};
