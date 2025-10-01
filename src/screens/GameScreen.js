// import React, { useEffect } from "react";
// import { View, StyleSheet, Dimensions } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { useNavigation } from "@react-navigation/native";
// import { useDispatch, useSelector } from "react-redux";

// import { useTheme } from "../theme/ThemeContext";
// import CustomText from "../components/atoms/Text";
// import Button from "../components/atoms/Button";
// import Icon from "../components/atoms/Icon";
// import GameBoard from "../components/organisms/GameBoard";
// import BlockSelector from "../components/organisms/BlockSelector";
// import ScoreDisplay from "../components/molecules/ScoreDisplay";
// import { initializeGame, pauseGame } from "../store/gameSlice";
// import { generateBlocks } from "../game/systems/BlockGenerator";

// const { width, height } = Dimensions.get("window");

// const GameScreen = () => {
//   const navigation = useNavigation();
//   const dispatch = useDispatch();
//   const { theme } = useTheme();

//   const { grid, currentBlocks, score, gameStatus } = useSelector(
//     (state) => state.game
//   );

//   useEffect(() => {
//     // Initialize game when screen loads
//     dispatch(initializeGame());

//     // Generate initial blocks
//     const initialBlocks = generateBlocks();
//     dispatch({ type: "game/setCurrentBlocks", payload: initialBlocks });
//   }, [dispatch]);

//   const handlePause = () => {
//     dispatch(pauseGame());
//     navigation.navigate("Pause");
//   };

//   return (
//     <SafeAreaView
//       style={[styles.container, { backgroundColor: theme.background }]}
//     >
//       {/* Top Section - Score and Pause */}
//       <View style={styles.topSection}>
//         <ScoreDisplay score={score} />
//         <Button
//           onPress={handlePause}
//           style={[styles.pauseButton, { backgroundColor: theme.surface }]}
//         >
//           <Icon name="pause" size={20} color={theme.textPrimary} />
//         </Button>
//       </View>

//       {/* Center Section - Game Board */}
//       <View style={styles.centerSection}>
//         <GameBoard grid={grid} />
//       </View>

//       {/* Bottom Section - Block Selector */}
//       <View style={styles.bottomSection}>
//         <BlockSelector blocks={currentBlocks} grid={grid} />
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   topSection: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     height: 60,
//     paddingHorizontal: 10,
//   },
//   pauseButton: {
//     padding: 10,
//     borderRadius: 25,
//   },
//   centerSection: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 20,
//   },
//   bottomSection: {
//     height: 120,
//     paddingHorizontal: 20,
//     paddingBottom: 20,
//   },
// });

// export default GameScreen;

import React, { useEffect, useState } from "react";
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
import {
  initializeGame,
  pauseGame,
  setCurrentBlocks,
} from "../store/gameSlice";
import { generateBlocks } from "../game/systems/BlockGenerator";

const { width, height } = Dimensions.get("window");

const GameScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { theme } = useTheme();

  const { grid, currentBlocks, score, gameStatus } = useSelector(
    (state) => state.game
  );

  // State for preview functionality
  const [previewCells, setPreviewCells] = useState([]);
  const [boardLayout, setBoardLayout] = useState(null);

  useEffect(() => {
    // Initialize game when screen loads
    dispatch(initializeGame());

    // Generate initial blocks if none exist
    if (currentBlocks.length === 0) {
      console.log("GameScreen - Generating initial blocks");
      const initialBlocks = generateBlocks();
      dispatch(setCurrentBlocks(initialBlocks));
    }
  }, [dispatch]);

  // Debug: Log when blocks change
  useEffect(() => {
    console.log("GameScreen - Current blocks updated:", currentBlocks);
  }, [currentBlocks]);

  const handlePause = () => {
    dispatch(pauseGame());
    navigation.navigate("Pause");
  };

  const handleBoardLayout = (layout) => {
    console.log("Board layout received:", layout);
    setBoardLayout(layout);
  };

  const handlePreviewUpdate = (cells) => {
    setPreviewCells(cells);
  };

  const handleBlockPlaced = (blockIndex, position) => {
    console.log("Block placed:", { blockIndex, position });

    // Clear preview after successful placement
    setPreviewCells([]);

    // Check if all blocks are used and generate new ones
    const remainingBlocks = currentBlocks.filter(
      (_, index) => index !== blockIndex
    );
    console.log("Remaining blocks after placement:", remainingBlocks.length);

    if (remainingBlocks.length === 0) {
      console.log("All blocks used, generating new set...");
      setTimeout(() => {
        const newBlocks = generateBlocks();
        console.log("Generated new blocks:", newBlocks);
        dispatch(setCurrentBlocks(newBlocks));
      }, 500); // Small delay for better UX
    }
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
        <GameBoard
          grid={grid}
          previewCells={previewCells}
          onLayout={handleBoardLayout}
        />
      </View>

      {/* Bottom Section - Block Selector */}
      <View style={styles.bottomSection}>
        <BlockSelector
          blocks={currentBlocks}
          grid={grid}
          boardLayout={boardLayout}
          onBlockPlaced={handleBlockPlaced}
          onPreviewUpdate={handlePreviewUpdate}
        />
      </View>

      {/* Debug Info - Remove in production */}
      {__DEV__ && (
        <View style={styles.debugInfo}>
          <CustomText
            style={[styles.debugText, { color: theme.textSecondary }]}
          >
            Blocks: {currentBlocks.length} | Preview: {previewCells.length}{" "}
            cells
          </CustomText>
          <CustomText
            style={[styles.debugText, { color: theme.textSecondary }]}
          >
            Board: {boardLayout ? "Ready" : "Loading..."}
          </CustomText>
        </View>
      )}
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
  debugInfo: {
    position: "absolute",
    top: 90,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.7)",
    padding: 8,
    borderRadius: 4,
  },
  debugText: {
    fontSize: 10,
    fontFamily: "monospace",
  },
});

export default GameScreen;
