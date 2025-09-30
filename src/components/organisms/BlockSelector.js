import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { useDispatch } from "react-redux";

import { useTheme } from "../../theme/ThemeContext";
import GameBlock from "../molecules/GameBlock";
import { placeBlock } from "../../store/gameSlice";
import { checkAndClearLines } from "../../game/systems/GameLogic";

const { width } = Dimensions.get("window");

const BlockSelector = ({ blocks }) => {
  const { theme } = useTheme();
  const dispatch = useDispatch();

  const handleBlockDrop = (blockIndex, dropLocation) => {
    // Convert screen coordinates to grid position
    // This is a simplified version - in a real implementation,
    // you'd need to calculate the exact grid position based on screen coordinates
    const gridPosition = convertScreenToGrid(dropLocation);

    if (gridPosition && isValidPlacement(blocks[blockIndex], gridPosition)) {
      dispatch(placeBlock({ blockIndex, position: gridPosition }));

      // Check for line clears after placement
      const linesToClear = checkAndClearLines();
      if (linesToClear.length > 0) {
        dispatch(
          clearLines({
            rows: linesToClear
              .filter((l) => l.type === "row")
              .map((l) => l.index),
            cols: linesToClear
              .filter((l) => l.type === "col")
              .map((l) => l.index),
          })
        );
      }

      return true; // Successfully placed
    }

    return false; // Invalid placement
  };

  const convertScreenToGrid = (screenLocation) => {
    // Simplified conversion - you'd need to implement proper coordinate mapping
    // based on your GameBoard component's position and size
    return { row: 0, col: 0 }; // Placeholder
  };

  const isValidPlacement = (block, position) => {
    // Implement validation logic to check if block can be placed at position
    return true; // Placeholder
  };

  const renderBlocks = () => {
    return blocks.map((block, index) => (
      <View key={index} style={styles.blockContainer}>
        <GameBlock
          block={block}
          onDrop={(dropLocation) => handleBlockDrop(index, dropLocation)}
          style={[styles.block, { backgroundColor: theme.surface }]}
        />
      </View>
    ));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.blocksRow}>{renderBlocks()}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
  },
  blocksRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
  },
  blockContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  block: {
    borderRadius: 8,
    padding: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
});

export default BlockSelector;
