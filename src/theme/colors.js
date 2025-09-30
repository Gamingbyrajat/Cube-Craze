// Theme color definitions
export const colors = {
  // Classic Theme
  classic: {
    background: "#1A1A2E",
    surface: "#16213E",
    primary: "#0F4C75",
    secondary: "#3282B8",
    accent: "#BBE1FA",
    textPrimary: "#FFFFFF",
    textSecondary: "#BBE1FA",
    onPrimary: "#FFFFFF",
    blockColors: [
      "#FF6B6B",
      "#4ECDC4",
      "#45B7D1",
      "#96CEB4",
      "#FECA57",
      "#FF9FF3",
      "#54A0FF",
    ],
    success: "#2ECC71",
    warning: "#F39C12",
    error: "#E74C3C",
    shadow: "rgba(0, 0, 0, 0.3)",
  },

  // Neon Theme
  neon: {
    background: "#0A0A0A",
    surface: "#1A1A1A",
    primary: "#00F5FF",
    secondary: "#FF1493",
    accent: "#ADFF2F",
    textPrimary: "#FFFFFF",
    textSecondary: "#00F5FF",
    onPrimary: "#000000",
    blockColors: [
      "#FF0080",
      "#00FF80",
      "#8000FF",
      "#FF8000",
      "#0080FF",
      "#FF0040",
      "#40FF00",
    ],
    success: "#00FF00",
    warning: "#FFFF00",
    error: "#FF0000",
    shadow: "rgba(0, 245, 255, 0.3)",
  },

  // Nature Theme
  nature: {
    background: "#2C5530",
    surface: "#3D6B42",
    primary: "#8FBC8F",
    secondary: "#90EE90",
    accent: "#F0E68C",
    textPrimary: "#FFFFFF",
    textSecondary: "#F0E68C",
    onPrimary: "#2C5530",
    blockColors: [
      "#228B22",
      "#32CD32",
      "#6B8E23",
      "#9ACD32",
      "#ADFF2F",
      "#7CFC00",
      "#00FF7F",
    ],
    success: "#228B22",
    warning: "#DAA520",
    error: "#DC143C",
    shadow: "rgba(143, 188, 143, 0.3)",
  },

  // Ocean Theme
  ocean: {
    background: "#001F3F",
    surface: "#002F5F",
    primary: "#0074D9",
    secondary: "#39CCCC",
    accent: "#7FDBFF",
    textPrimary: "#FFFFFF",
    textSecondary: "#7FDBFF",
    onPrimary: "#FFFFFF",
    blockColors: [
      "#0074D9",
      "#39CCCC",
      "#7FDBFF",
      "#001F3F",
      "#85144B",
      "#3D9970",
      "#2ECC40",
    ],
    success: "#2ECC40",
    warning: "#FF851B",
    error: "#FF4136",
    shadow: "rgba(0, 116, 217, 0.3)",
  },

  // Sunset Theme
  sunset: {
    background: "#2C1810",
    surface: "#3C2420",
    primary: "#FF6B35",
    secondary: "#F7931E",
    accent: "#FFD23F",
    textPrimary: "#FFFFFF",
    textSecondary: "#FFD23F",
    onPrimary: "#2C1810",
    blockColors: [
      "#FF6B35",
      "#FF8C42",
      "#F7931E",
      "#FFD23F",
      "#C44536",
      "#772F36",
      "#F25F5C",
    ],
    success: "#2ECC40",
    warning: "#FF851B",
    error: "#FF4136",
    shadow: "rgba(255, 107, 53, 0.3)",
  },
};

// Common color utilities
export const getColorWithOpacity = (color, opacity) => {
  if (color.startsWith("#")) {
    const hex = color.replace("#", "");
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  return color;
};

export const hexToRgba = (hex, alpha = 1) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const darkenColor = (color, amount = 0.2) => {
  if (color.startsWith("#")) {
    const hex = color.replace("#", "");
    const r = Math.max(0, parseInt(hex.substr(0, 2), 16) * (1 - amount));
    const g = Math.max(0, parseInt(hex.substr(2, 2), 16) * (1 - amount));
    const b = Math.max(0, parseInt(hex.substr(4, 2), 16) * (1 - amount));
    return `#${Math.round(r).toString(16).padStart(2, "0")}${Math.round(g)
      .toString(16)
      .padStart(2, "0")}${Math.round(b).toString(16).padStart(2, "0")}`;
  }
  return color;
};

export const lightenColor = (color, amount = 0.2) => {
  if (color.startsWith("#")) {
    const hex = color.replace("#", "");
    const r = Math.min(255, parseInt(hex.substr(0, 2), 16) + 255 * amount);
    const g = Math.min(255, parseInt(hex.substr(2, 2), 16) + 255 * amount);
    const b = Math.min(255, parseInt(hex.substr(4, 2), 16) + 255 * amount);
    return `#${Math.round(r).toString(16).padStart(2, "0")}${Math.round(g)
      .toString(16)
      .padStart(2, "0")}${Math.round(b).toString(16).padStart(2, "0")}`;
  }
  return color;
};
