// import React from "react";
// import { View, StyleSheet } from "react-native";
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withTiming,
//   withSpring,
// } from "react-native-reanimated";

// import { useTheme } from "../../theme/ThemeContext";

// const GridCell = ({ filled, color, size = 35, isHighlighted = false }) => {
//   const { theme } = useTheme();
//   const scale = useSharedValue(1);
//   const opacity = useSharedValue(filled ? 1 : 0.3);

//   React.useEffect(() => {
//     if (isHighlighted) {
//       scale.value = withSpring(1.1, { damping: 12, stiffness: 100 });
//     } else {
//       scale.value = withSpring(1, { damping: 12, stiffness: 100 });
//     }
//   }, [isHighlighted]);

//   React.useEffect(() => {
//     opacity.value = withTiming(filled ? 1 : 0.3, { duration: 200 });
//   }, [filled]);

//   const animatedStyle = useAnimatedStyle(() => {
//     return {
//       transform: [{ scale: scale.value }],
//       opacity: opacity.value,
//     };
//   });

//   const getCellColor = () => {
//     if (filled && typeof color === "number") {
//       return theme.blockColors[color] || theme.primary;
//     }
//     return filled ? theme.primary : theme.surface;
//   };

//   return (
//     <Animated.View
//       style={[
//         styles.cell,
//         {
//           width: size,
//           height: size,
//           backgroundColor: getCellColor(),
//           borderColor: theme.background,
//         },
//         animatedStyle,
//       ]}
//     />
//   );
// };

// const styles = StyleSheet.create({
//   cell: {
//     borderRadius: 4,
//     borderWidth: 1,
//     margin: 1,
//   },
// });

// export default GridCell;

import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from "react-native-reanimated";

import { useTheme } from "../../theme/ThemeContext";

const GridCell = ({
  filled,
  color,
  size = 35,
  isHighlighted = false,
  isPreview = false,
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(filled ? 1 : 0.3);

  React.useEffect(() => {
    if (isHighlighted) {
      scale.value = withSpring(1.1, { damping: 12, stiffness: 100 });
    } else {
      scale.value = withSpring(1, { damping: 12, stiffness: 100 });
    }
  }, [isHighlighted]);

  React.useEffect(() => {
    if (isPreview) {
      opacity.value = withTiming(0.7, { duration: 200 });
    } else {
      opacity.value = withTiming(filled ? 1 : 0.3, { duration: 200 });
    }
  }, [filled, isPreview]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  const getCellColor = () => {
    if (isPreview) {
      return theme.accent; // Use accent color for preview
    }

    if (filled && typeof color === "number") {
      return theme.blockColors[color] || theme.primary;
    }

    return filled ? theme.primary : theme.surface;
  };

  const getCellStyle = () => {
    const baseStyle = {
      width: size,
      height: size,
      backgroundColor: getCellColor(),
      borderColor: theme.background,
    };

    if (isPreview) {
      return {
        ...baseStyle,
        backgroundColor: theme.accent + "60", // Semi-transparent
        borderColor: theme.accent,
        borderWidth: 2,
      };
    }

    return baseStyle;
  };

  return <Animated.View style={[styles.cell, getCellStyle(), animatedStyle]} />;
};

const styles = StyleSheet.create({
  cell: {
    borderRadius: 4,
    borderWidth: 1,
    margin: 1,
  },
});

export default GridCell;
