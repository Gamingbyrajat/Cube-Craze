import React, { useEffect } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  runOnJS,
} from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";

import { useTheme } from "../theme/ThemeContext";
import CustomText from "../components/atoms/Text";

const { width, height } = Dimensions.get("window");

const LoadingScreen = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();

  const titleOpacity = useSharedValue(0);
  const titleScale = useSharedValue(0.8);
  const spinnerRotation = useSharedValue(0);
  const progressWidth = useSharedValue(0);

  useEffect(() => {
    // Start animations
    titleOpacity.value = withTiming(1, { duration: 800 });
    titleScale.value = withTiming(1, { duration: 800 });

    spinnerRotation.value = withRepeat(
      withTiming(360, { duration: 1000 }),
      -1,
      false
    );

    progressWidth.value = withTiming(100, { duration: 2500 });

    // Navigate to home after loading
    const timer = setTimeout(() => {
      navigation.replace("Home");
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const titleAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: titleOpacity.value,
      transform: [{ scale: titleScale.value }],
    };
  });

  const spinnerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${spinnerRotation.value}deg` }],
    };
  });

  const progressAnimatedStyle = useAnimatedStyle(() => {
    return {
      width: `${progressWidth.value}%`,
    };
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <Animated.View style={titleAnimatedStyle}>
          <CustomText style={[styles.title, { color: theme.textPrimary }]}>
            CUBE CRAZE
          </CustomText>
        </Animated.View>

        <Animated.View style={[styles.spinner, spinnerAnimatedStyle]}>
          <View
            style={[styles.spinnerInner, { borderTopColor: theme.primary }]}
          />
        </Animated.View>

        <View style={styles.progressContainer}>
          <View
            style={[styles.progressTrack, { backgroundColor: theme.surface }]}
          >
            <Animated.View
              style={[
                styles.progressBar,
                { backgroundColor: theme.primary },
                progressAnimatedStyle,
              ]}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 48,
    fontWeight: "bold",
    letterSpacing: 4,
    marginBottom: 60,
    textAlign: "center",
  },
  spinner: {
    width: 60,
    height: 60,
    marginBottom: 40,
  },
  spinnerInner: {
    width: 60,
    height: 60,
    borderWidth: 4,
    borderColor: "transparent",
    borderRadius: 30,
    borderTopWidth: 4,
  },
  progressContainer: {
    width: width * 0.6,
    alignItems: "center",
  },
  progressTrack: {
    width: "100%",
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 2,
  },
});

export default LoadingScreen;
