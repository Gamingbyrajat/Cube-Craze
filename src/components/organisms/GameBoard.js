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
import React, { useState, useRef, useCallback, memo } from "react";
import { View, StyleSheet, Dimensions } from "react-native";

import { useTheme } from "../../theme/ThemeContext";
import GridCell from "../molecules/GridCell";
import { GAME_CONFIG } from "../../game/constants/gameConfig";

const { width } = Dimensions.get("window");

const GameBoard = memo(
  ({ grid, highlightedCells = [], previewCells = [], onLayout }) => {
    const { theme } = useTheme();
    const boardRef = useRef(null);
    const [boardLayout, setBoardLayout] = useState(null);

    const cellSize = Math.floor((width - 60) / GAME_CONFIG.gridSize);

    // Optimized layout handler with proper measurements
    const handleLayout = useCallback(
      (event) => {
        // Use measureInWindow for more accurate absolute positioning
        if (boardRef.current) {
          boardRef.current.measureInWindow((x, y, width, height) => {
            const layout = {
              x: x,
              y: y,
              width,
              height,
              cellSize: Math.floor((width - 16) / GAME_CONFIG.gridSize), // Account for padding
            };

            setBoardLayout(layout);

            if (onLayout) {
              onLayout(layout);
            }

            if (__DEV__) {
              console.log("GameBoard layout measured:", layout);
            }
          });
        }
      },
      [onLayout]
    );

    // Optimized cell checking with Set for O(1) lookup
    const previewCellsSet = React.useMemo(() => {
      const set = new Set();
      previewCells.forEach((cell) => {
        set.add(`${cell.row}-${cell.col}`);
      });
      return set;
    }, [previewCells]);

    const highlightedCellsSet = React.useMemo(() => {
      const set = new Set();
      highlightedCells.forEach((cell) => {
        set.add(`${cell.row}-${cell.col}`);
      });
      return set;
    }, [highlightedCells]);

    const isCellHighlighted = useCallback(
      (row, col) => {
        return highlightedCellsSet.has(`${row}-${col}`);
      },
      [highlightedCellsSet]
    );

    const isCellPreview = useCallback(
      (row, col) => {
        return previewCellsSet.has(`${row}-${col}`);
      },
      [previewCellsSet]
    );

    const getCellStyle = useCallback(
      (row, col) => {
        const isPreview = isCellPreview(row, col);
        const isHighlighted = isCellHighlighted(row, col);

        if (isPreview) {
          return {
            backgroundColor: theme.accent + "40",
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
      },
      [theme, isCellPreview, isCellHighlighted]
    );

    // Memoized grid rendering for better performance
    const memoizedGrid = React.useMemo(() => {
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
                  color={isPreview ? 7 : cell}
                  size={cellSize}
                  isHighlighted={isHighlighted}
                  isPreview={isPreview}
                />
              </View>
            );
          })}
        </View>
      ));
    }, [grid, cellSize, isCellPreview, isCellHighlighted, getCellStyle]);

    return (
      <View style={[styles.container, { backgroundColor: theme.surface }]}>
        <View ref={boardRef} style={styles.grid} onLayout={handleLayout}>
          {memoizedGrid}
        </View>
      </View>
    );
  }
);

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

GameBoard.displayName = "GameBoard";

export default GameBoard;
