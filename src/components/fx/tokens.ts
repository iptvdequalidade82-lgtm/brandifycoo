/** Paleta única do site v12 — espelho em TS das variáveis CSS de fx.css (:root). */
export const fxColors = {
  black: "#000000",
  ink: "#101010",
  paper: "#F3F2EF",
  white: "#FFFFFF",
  stone: "#E6E2DA",
  stoneInk: "#5E5B55",
  stoneMid: "#A8A49C",
  blue: "#155DFC",
  blueDeep: "#0A3FC2",
  blueBright: "#2F6BFF",
  blueNight: "#0B1B3F",
  blueMist: "#DCE6FE",
  blueSoft: "#9DB8FF",
  linkOnDark: "#5B8CFF",
} as const;

export const fxBlueGradient = "linear-gradient(135deg, #2F6BFF 0%, #155DFC 50%, #0A3FC2 100%)";
export type FxColor = keyof typeof fxColors;
