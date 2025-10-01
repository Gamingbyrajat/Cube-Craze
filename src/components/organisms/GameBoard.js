// import React from "react";
// import { View, StyleSheet, Dimensions } from "react-native";

// import { useTheme } from "../../theme/ThemeContext";
// import GridCell from "../molecules/GridCell";
// import { GAME_CONFIG } from "../../game/constants/gameConfig";

// const { width } = Dimensions.get("window");

// const GameBoard = ({ grid, highlightedCells = [] }) => {
//   const { theme } = useTheme();

//   const cellSize = Math.floor((width - 60) / GAME_CONFIG.gridSize);

//   const isCellHighlighted = (row, col) => {
//     return highlightedCells.some(
//       (cell) => cell.row === row && cell.col === col
//     );
//   };

//   const renderGrid = () => {
//     return grid.map((row, rowIndex) => (
//       <View key={rowIndex} style={styles.row}>
//         {row.map((cell, colIndex) => (
//           <GridCell
//             key={`${rowIndex}-${colIndex}`}
//             filled={cell !== null}
//             color={cell}
//             size={cellSize}
//             isHighlighted={isCellHighlighted(rowIndex, colIndex)}
//           />
//         ))}
//       </View>
//     ));
//   };

//   return (
//     <View style={[styles.container, { backgroundColor: theme.surface }]}>
//       <View style={styles.grid}>{renderGrid()}</View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     borderRadius: 10,
//     padding: 8,
//     elevation: 5,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//   },
//   grid: {
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   row: {
//     flexDirection: "row",
//   },
// });

// export default GameBoard;

import React, { useState, useRef, useEffect } from "react";
import { View, StyleSheet, Dimensions } from "react-native";

import { useTheme } from "../../theme/ThemeContext";
import GridCell from "../molecules/GridCell";
import { GAME_CONFIG } from "../../game/constants/gameConfig";

const { width } = Dimensions.get("window");

const GameBoard = ({
  grid,
  highlightedCells = [],
  previewCells = [],
  onLayout,
}) => {
  const { theme } = useTheme();
  const boardRef = useRef(null);
  const [boardLayout, setBoardLayout] = useState(null);

  const cellSize = Math.floor((width - 60) / GAME_CONFIG.gridSize);

  // Handle board layout measurement
  const handleLayout = (event) => {
    const { x, y, width, height } = event.nativeEvent.layout;
    const layout = { x, y, width, height, cellSize };
    setBoardLayout(layout);

    // Notify parent component about board layout
    if (onLayout) {
      onLayout(layout);
    }
  };

  const isCellHighlighted = (row, col) => {
    return highlightedCells.some(
      (cell) => cell.row === row && cell.col === col
    );
  };

  const isCellPreview = (row, col) => {
    return previewCells.some((cell) => cell.row === row && cell.col === col);
  };

  const getCellStyle = (row, col) => {
    const isPreview = isCellPreview(row, col);
    const isHighlighted = isCellHighlighted(row, col);

    if (isPreview) {
      return {
        backgroundColor: theme.accent + "40", // Semi-transparent preview
        borderColor: theme.accent,
        borderWidth: 2,
      };
    }

    if (isHighlighted) {
      return {
        backgroundColor: theme.primary + "30",
        borderColor: theme.primary,
      };
    }

    return {};
  };

  const renderGrid = () => {
    return grid.map((row, rowIndex) => (
      <View key={rowIndex} style={styles.row}>
        {row.map((cell, colIndex) => {
          const isPreview = isCellPreview(rowIndex, colIndex);
          const isHighlighted = isCellHighlighted(rowIndex, colIndex);

          return (
            <View
              key={`${rowIndex}-${colIndex}`}
              style={[styles.cellWrapper, getCellStyle(rowIndex, colIndex)]}
            >
              <GridCell
                filled={cell !== null || isPreview}
                color={isPreview ? 7 : cell} // Use special preview color
                size={cellSize}
                isHighlighted={isHighlighted}
                isPreview={isPreview}
              />
            </View>
          );
        })}
      </View>
    ));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.surface }]}>
      <View ref={boardRef} style={styles.grid} onLayout={handleLayout}>
        {renderGrid()}
      </View>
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
  cellWrapper: {
    borderRadius: 4,
    margin: 1,
  },
});

export default GameBoard;
