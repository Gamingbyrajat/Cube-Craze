import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";

import { useTheme } from "../../theme/ThemeContext";
import CustomText from "../atoms/Text";

const ScoreDisplay = ({ score }) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  // Animate score changes
  React.useEffect(() => {
    scale.value = withSpring(1.1, { duration: 200 }, () => {
      scale.value = withSpring(1, { duration: 200 });
    });
  }, [score]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View style={styles.container}>
      <CustomText style={[styles.label, { color: theme.textSecondary }]}>
        SCORE:
      </CustomText>
      <Animated.View style={animatedStyle}>
        <CustomText style={[styles.score, { color: theme.textPrimary }]}>
          {score.toLocaleString()}
        </CustomText>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 1,
  },
  score: {
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default ScoreDisplay;
