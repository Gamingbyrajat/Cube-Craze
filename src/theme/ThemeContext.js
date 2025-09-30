// import React, {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   ReactNode,
// } from "react";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// export interface Theme {
//   name: string;
//   background: string;
//   surface: string;
//   primary: string;
//   secondary: string;
//   accent: string;
//   textPrimary: string;
//   textSecondary: string;
//   onPrimary: string;
//   blockColors: string[];
//   success: string;
//   warning: string;
//   error: string;
// }

// export const themes: Record<string, Theme> = {
//   classic: {
//     name: "Classic",
//     background: "#1A1A2E",
//     surface: "#16213E",
//     primary: "#0F4C75",
//     secondary: "#3282B8",
//     accent: "#BBE1FA",
//     textPrimary: "#FFFFFF",
//     textSecondary: "#BBE1FA",
//     onPrimary: "#FFFFFF",
//     blockColors: [
//       "#FF6B6B",
//       "#4ECDC4",
//       "#45B7D1",
//       "#96CEB4",
//       "#FECA57",
//       "#FF9FF3",
//       "#54A0FF",
//     ],
//     success: "#2ECC71",
//     warning: "#F39C12",
//     error: "#E74C3C",
//   },
//   neon: {
//     name: "Neon",
//     background: "#0A0A0A",
//     surface: "#1A1A1A",
//     primary: "#00F5FF",
//     secondary: "#FF1493",
//     accent: "#ADFF2F",
//     textPrimary: "#FFFFFF",
//     textSecondary: "#00F5FF",
//     onPrimary: "#000000",
//     blockColors: [
//       "#FF0080",
//       "#00FF80",
//       "#8000FF",
//       "#FF8000",
//       "#0080FF",
//       "#FF0040",
//       "#40FF00",
//     ],
//     success: "#00FF00",
//     warning: "#FFFF00",
//     error: "#FF0000",
//   },
//   nature: {
//     name: "Nature",
//     background: "#2C5530",
//     surface: "#3D6B42",
//     primary: "#8FBC8F",
//     secondary: "#90EE90",
//     accent: "#F0E68C",
//     textPrimary: "#FFFFFF",
//     textSecondary: "#F0E68C",
//     onPrimary: "#2C5530",
//     blockColors: [
//       "#228B22",
//       "#32CD32",
//       "#6B8E23",
//       "#9ACD32",
//       "#ADFF2F",
//       "#7CFC00",
//       "#00FF7F",
//     ],
//     success: "#228B22",
//     warning: "#DAA520",
//     error: "#DC143C",
//   },
//   ocean: {
//     name: "Ocean",
//     background: "#001F3F",
//     surface: "#002F5F",
//     primary: "#0074D9",
//     secondary: "#39CCCC",
//     accent: "#7FDBFF",
//     textPrimary: "#FFFFFF",
//     textSecondary: "#7FDBFF",
//     onPrimary: "#FFFFFF",
//     blockColors: [
//       "#0074D9",
//       "#39CCCC",
//       "#7FDBFF",
//       "#001F3F",
//       "#85144B",
//       "#3D9970",
//       "#2ECC40",
//     ],
//     success: "#2ECC40",
//     warning: "#FF851B",
//     error: "#FF4136",
//   },
//   sunset: {
//     name: "Sunset",
//     background: "#2C1810",
//     surface: "#3C2420",
//     primary: "#FF6B35",
//     secondary: "#F7931E",
//     accent: "#FFD23F",
//     textPrimary: "#FFFFFF",
//     textSecondary: "#FFD23F",
//     onPrimary: "#2C1810",
//     blockColors: [
//       "#FF6B35",
//       "#FF8C42",
//       "#F7931E",
//       "#FFD23F",
//       "#C44536",
//       "#772F36",
//       "#F25F5C",
//     ],
//     success: "#2ECC40",
//     warning: "#FF851B",
//     error: "#FF4136",
//   },
// };

// interface ThemeContextType {
//   theme: Theme;
//   currentTheme: string;
//   setTheme: (themeName: string) => void;
//   availableThemes: string[];
// }

// const ThemeContext =
//   (createContext < ThemeContextType) | (undefined > undefined);

// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error("useTheme must be used within a ThemeProvider");
//   }
//   return context;
// };

// interface ThemeProviderProps {
//   children: ReactNode;
// }

// export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
//   const [currentTheme, setCurrentTheme] = useState < string > "classic";

//   useEffect(() => {
//     loadTheme();
//   }, []);

//   const loadTheme = async () => {
//     try {
//       const savedTheme = await AsyncStorage.getItem("selectedTheme");
//       if (savedTheme && themes[savedTheme]) {
//         setCurrentTheme(savedTheme);
//       }
//     } catch (error) {
//       console.error("Error loading theme:", error);
//     }
//   };

//   const setTheme = async (themeName: string) => {
//     if (themes[themeName]) {
//       setCurrentTheme(themeName);
//       try {
//         await AsyncStorage.setItem("selectedTheme", themeName);
//       } catch (error) {
//         console.error("Error saving theme:", error);
//       }
//     }
//   };

//   const value: ThemeContextType = {
//     theme: themes[currentTheme],
//     currentTheme,
//     setTheme,
//     availableThemes: Object.keys(themes),
//   };

//   return (
//     <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
//   );
// };

import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const themes = {
  classic: {
    name: "Classic",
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
  },
  neon: {
    name: "Neon",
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
  },
  nature: {
    name: "Nature",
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
  },
  ocean: {
    name: "Ocean",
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
  },
  sunset: {
    name: "Sunset",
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
  },
};

const ThemeContext = createContext(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState("classic");

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem("selectedTheme");
      if (savedTheme && themes[savedTheme]) {
        setCurrentTheme(savedTheme);
      }
    } catch (error) {
      console.error("Error loading theme:", error);
    }
  };

  const setTheme = async (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      try {
        await AsyncStorage.setItem("selectedTheme", themeName);
      } catch (error) {
        console.error("Error saving theme:", error);
      }
    }
  };

  const value = {
    theme: themes[currentTheme],
    currentTheme,
    setTheme,
    availableThemes: Object.keys(themes),
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
