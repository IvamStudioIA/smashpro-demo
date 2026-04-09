export const COLORS = {
  tecnisur: "#1a3cb0",
  tecnisurLight: "#2d5be0",
  gold: "#D4AF37",
  goldLight: "#f5ecd7",
  bgPrimary: "#030712",
  bgSecondary: "#0a0f1a",
  bgCard: "#111827",
  border: "#1f2937",
  textPrimary: "#ffffff",
  textSecondary: "#9ca3af",
  textTertiary: "#6b7280",
} as const;

export const COURT_STATE_COLORS = {
  playing: { bg: "#0d3320", border: "#059669", glow: "rgba(5,150,105,0.3)", label: "En juego" },
  matchmaking: { bg: "#0c1f4a", border: "#1a3cb0", glow: "rgba(26,60,176,0.3)", label: "Matchmaking" },
  class: { bg: "#451a03", border: "#d97706", glow: "rgba(217,119,6,0.3)", label: "Clase" },
  free: { bg: "#111827", border: "#374151", glow: "rgba(55,65,81,0.15)", label: "Libre" },
  maintenance: { bg: "#2e1065", border: "#7c3aed", glow: "rgba(124,58,237,0.3)", label: "Mantenimiento" },
} as const;

export type CourtState = keyof typeof COURT_STATE_COLORS;

export const CATEGORY_COLORS = {
  "1ª": { bg: "#7c3aed", text: "#e9d5ff" },
  "2ª": { bg: "#1a3cb0", text: "#bfdbfe" },
  "3ª": { bg: "#059669", text: "#a7f3d0" },
  "4ª": { bg: "#d97706", text: "#fde68a" },
} as const;
