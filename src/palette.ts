// Shared colors so the fretboard and every chord diagram speak the same visual language.

// One color per natural note letter (A..G), used on the fretboard.
export const NOTE_RAINBOW = [
  "#e8432e", // A
  "#f08a1c", // B
  "#e9b41c", // C
  "#3f3a36", // D
  "#3aa346", // E
  "#2266c8", // F
  "#6a32a8", // G
];

// Color by interval (semitones above the root), used by "chromatic" chord diagrams.
// Families follow the degree: root red, 2nds orange, 3rds amber, 4th slate,
// 5ths green, 6ths blue, 7ths purple. The flatted/altered version is a lighter tint.
export const INTERVAL_COLORS = [
  "#e8432e", // R
  "#f6b56b", // b2
  "#f08a1c", // 2
  "#f2cf5b", // b3
  "#e9b41c", // 3
  "#57534e", // 4
  "#8ccf93", // b5
  "#3aa346", // 5
  "#7aa7e6", // b6
  "#2266c8", // 6
  "#9c74d0", // b7
  "#6a32a8", // 7
];

export const ROOT_COLOR = "#2266c8";
export const THIRD_COLOR = "#e8432e";
export const DOT_COLOR = "#292524";

export const GRID_COLOR = "#a8a29e";
export const NUT_COLOR = "#44403c";
