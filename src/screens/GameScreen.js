import React, { useEffect } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";

import { useTheme } from "../theme/ThemeContext";
import CustomText from "../components/atoms/Text";
import Button from "../components/atoms/Button";
import Icon from "../components/atoms/Icon";
import GameBoard from "../components/organisms/GameBoard";
import BlockSelector from "../components/organisms/BlockSelector";
import ScoreDisplay from "../components/molecules/ScoreDisplay";
import { initializeGame, pauseGame } from "../store/gameSlice";
import { generateBlocks } from "../game/systems/BlockGenerator";

const { width, height } = Dimensions.get("window");

const GameScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { theme } = useTheme();

  const { grid, currentBlocks, score, gameStatus } = useSelector(
    (state) => state.game
  );

  useEffect(() => {
    // Initialize game when screen loads
    dispatch(initializeGame());

    // Generate initial blocks
    const initialBlocks = generateBlocks();
    dispatch({ type: "game/setCurrentBlocks", payload: initialBlocks });
  }, [dispatch]);

  const handlePause = () => {
    dispatch(pauseGame());
    navigation.navigate("Pause");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {/* Top Section - Score and Pause */}
      <View style={styles.topSection}>
        <ScoreDisplay score={score} />
        <Button
          onPress={handlePause}
          style={[styles.pauseButton, { backgroundColor: theme.surface }]}
        >
          <Icon name="pause" size={20} color={theme.textPrimary} />
        </Button>
      </View>

      {/* Center Section - Game Board */}
      <View style={styles.centerSection}>
        <GameBoard grid={grid} />
      </View>

      {/* Bottom Section - Block Selector */}
      <View style={styles.bottomSection}>
        <BlockSelector blocks={currentBlocks} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    height: 80,
  },
  pauseButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  centerSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  bottomSection: {
    height: 120,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
});

export default GameScreen;
