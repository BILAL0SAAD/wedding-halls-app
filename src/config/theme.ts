export const theme = {
  colors: {
    // Primary - Blush Pink
    primary: "#FD869C",
    primaryLight: "#FFF5F7",
    primaryDark: "#F5B0BD",

    // Secondary - Dusty Rose
    secondary: "#D4A5A5",
    secondaryLight: "#E8D0D0",
    secondaryDark: "#B88C8C",

    // Accent - Mauve Purple
    accent: "#B37F9A",
    accentLight: "#C99BB2",
    accentDark: "#9D6B84",

    // Neutrals
    white: "#FFFFFF",
    light: "#FFF5F7",
    dark: "#4A4A4A",
    darkLight: "#6B6B6B",
    darkDark: "#2C2C2C",

    // Gray Scale
    gray50: "#F9FAFB",
    gray100: "#F3F4F6",
    gray200: "#E5E7EB",
    gray300: "#D1D5DB",
    gray400: "#9CA3AF",
    gray500: "#6B7280",
    gray600: "#4B5563",
    gray700: "#374151",
    gray800: "#1F2937",
    gray900: "#111827",

    // Semantic
    error: "#EF4444",
    success: "#10B981",
    warning: "#F59E0B",
    info: "#3B82F6",
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    "2xl": 48,
    "3xl": 64,
  },

  borderRadius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    "2xl": 24,
    full: 9999,
  },

  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 36,
  },

  fontWeight: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
} as const;

export type Theme = typeof theme;
