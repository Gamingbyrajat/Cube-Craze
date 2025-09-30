import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { useTheme } from "../theme/ThemeContext";
import CustomText from "../components/atoms/Text";
import Button from "../components/atoms/Button";
import Icon from "../components/atoms/Icon";

const { width, height } = Dimensions.get("window");

const HomeScreen = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();

  const handlePlay = () => {
    navigation.navigate("Game");
  };

  const handleSettings = () => {
    navigation.navigate("Settings");
  };

  const handleProfile = () => {
    // TODO: Implement profile screen
    console.log("Profile pressed");
  };

  const handleLeaderboard = () => {
    // TODO: Implement leaderboard screen
    console.log("Leaderboard pressed");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.header}>
        <Button
          onPress={handleSettings}
          style={[styles.settingsButton, { backgroundColor: theme.surface }]}
        >
          <Icon name="settings" size={24} color={theme.textPrimary} />
        </Button>
      </View>

      <View style={styles.content}>
        <CustomText style={[styles.title, { color: theme.textPrimary }]}>
          CUBE CRAZE
        </CustomText>

        <View style={styles.buttonContainer}>
          <Button
            onPress={handlePlay}
            style={[styles.playButton, { backgroundColor: theme.primary }]}
          >
            <CustomText
              style={[styles.playButtonText, { color: theme.onPrimary }]}
            >
              PLAY
            </CustomText>
          </Button>

          <View style={styles.secondaryButtons}>
            <Button
              onPress={handleProfile}
              style={[
                styles.secondaryButton,
                { backgroundColor: theme.surface },
              ]}
            >
              <CustomText
                style={[
                  styles.secondaryButtonText,
                  { color: theme.textPrimary },
                ]}
              >
                Profile
              </CustomText>
            </Button>

            <Button
              onPress={handleLeaderboard}
              style={[
                styles.secondaryButton,
                { backgroundColor: theme.surface },
              ]}
            >
              <CustomText
                style={[
                  styles.secondaryButtonText,
                  { color: theme.textPrimary },
                ]}
              >
                Leaderboard
              </CustomText>
            </Button>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  settingsButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 56,
    fontWeight: "bold",
    letterSpacing: 6,
    textAlign: "center",
    marginBottom: 80,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },
  playButton: {
    width: width * 0.7,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  playButtonText: {
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  secondaryButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: width * 0.7,
  },
  secondaryButton: {
    width: "45%",
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default HomeScreen;
