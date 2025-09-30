import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { BlurView } from "expo-blur";
import { useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import Animated, { SlideInUp, SlideOutUp } from "react-native-reanimated";

import { useTheme } from "../theme/ThemeContext";
import CustomText from "../components/atoms/Text";
import Button from "../components/atoms/Button";
import { resumeGame, resetGame } from "../store/gameSlice";

const { width, height } = Dimensions.get("window");

const PauseScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { theme } = useTheme();

  const handleResume = () => {
    dispatch(resumeGame());
    navigation.goBack();
  };

  const handleSettings = () => {
    navigation.navigate("Settings");
  };

  const handleQuitGame = () => {
    dispatch(resetGame());
    navigation.navigate("Home");
  };

  return (
    <View style={styles.container}>
      <BlurView intensity={20} style={StyleSheet.absoluteFill}>
        <View style={styles.overlay}>
          <Animated.View
            entering={SlideInUp.duration(300)}
            exiting={SlideOutUp.duration(300)}
            style={[styles.modal, { backgroundColor: theme.surface }]}
          >
            <CustomText style={[styles.title, { color: theme.textPrimary }]}>
              GAME PAUSED
            </CustomText>

            <View style={styles.buttonContainer}>
              <Button
                onPress={handleResume}
                style={[styles.button, { backgroundColor: theme.primary }]}
              >
                <CustomText
                  style={[styles.buttonText, { color: theme.onPrimary }]}
                >
                  Resume
                </CustomText>
              </Button>

              <Button
                onPress={handleSettings}
                style={[styles.button, { backgroundColor: theme.secondary }]}
              >
                <CustomText
                  style={[styles.buttonText, { color: theme.onPrimary }]}
                >
                  Settings
                </CustomText>
              </Button>

              <Button
                onPress={handleQuitGame}
                style={[styles.button, { backgroundColor: theme.error }]}
              >
                <CustomText style={[styles.buttonText, { color: "#FFFFFF" }]}>
                  Quit Game
                </CustomText>
              </Button>
            </View>
          </Animated.View>
        </View>
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modal: {
    width: width * 0.8,
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: 40,
    textAlign: "center",
  },
  buttonContainer: {
    width: "100%",
  },
  button: {
    width: "100%",
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
  },
});

export default PauseScreen;
