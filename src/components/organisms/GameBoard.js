import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";

import { useTheme } from "../../theme/ThemeContext";
import GridCell from "../molecules/GridCell";
import { GAME_CONFIG } from "../../game/constants/gameConfig";

const { width } = Dimensions.get("window");

const GameBoard = ({ grid, highlightedCells = [] }) => {
  const { theme } = useTheme();

  const cellSize = Math.floor((width - 60) / GAME_CONFIG.gridSize);

  const isCellHighlighted = (row, col) => {
    return highlightedCells.some(
      (cell) => cell.row === row && cell.col === col
    );
  };

  const renderGrid = () => {
    return grid.map((row, rowIndex) => (
      <View key={rowIndex} style={styles.row}>
        {row.map((cell, colIndex) => (
          <GridCell
            key={`${rowIndex}-${colIndex}`}
            filled={cell !== null}
            color={cell}
            size={cellSize}
            isHighlighted={isCellHighlighted(rowIndex, colIndex)}
          />
        ))}
      </View>
    ));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.surface }]}>
      <View style={styles.grid}>{renderGrid()}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    padding: 8,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  grid: {
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
  },
});

export default GameBoard;
