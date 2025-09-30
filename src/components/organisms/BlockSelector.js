// import React from "react";
// import { View, StyleSheet, Dimensions } from "react-native";
// import { useDispatch } from "react-redux";

// import { useTheme } from "../../theme/ThemeContext";
// import GameBlock from "../molecules/GameBlock";
// import { placeBlock } from "../../store/gameSlice";
// import { checkAndClearLines } from "../../game/systems/GameLogic";

// const { width } = Dimensions.get("window");

// const BlockSelector = ({ blocks }) => {
//   const { theme } = useTheme();
//   const dispatch = useDispatch();

//   const handleBlockDrop = (blockIndex, dropLocation) => {
//     // Convert screen coordinates to grid position
//     // This is a simplified version - in a real implementation,
//     // you'd need to calculate the exact grid position based on screen coordinates
//     const gridPosition = convertScreenToGrid(dropLocation);

//     if (gridPosition && isValidPlacement(blocks[blockIndex], gridPosition)) {
//       dispatch(placeBlock({ blockIndex, position: gridPosition }));

//       // Check for line clears after placement
//       const linesToClear = checkAndClearLines();
//       if (linesToClear.length > 0) {
//         dispatch(
//           clearLines({
//             rows: linesToClear
//               .filter((l) => l.type === "row")
//               .map((l) => l.index),
//             cols: linesToClear
//               .filter((l) => l.type === "col")
//               .map((l) => l.index),
//           })
//         );
//       }

//       return true; // Successfully placed
//     }

//     return false; // Invalid placement
//   };

//   const convertScreenToGrid = (screenLocation) => {
//     // Simplified conversion - you'd need to implement proper coordinate mapping
//     // based on your GameBoard component's position and size
//     return { row: 0, col: 0 }; // Placeholder
//   };

//   const isValidPlacement = (block, position) => {
//     // Implement validation logic to check if block can be placed at position
//     return true; // Placeholder
//   };

//   const renderBlocks = () => {
//     return blocks.map((block, index) => (
//       <View key={index} style={styles.blockContainer}>
//         <GameBlock
//           block={block}
//           onDrop={(dropLocation) => handleBlockDrop(index, dropLocation)}
//           style={[styles.block, { backgroundColor: theme.surface }]}
//         />
//       </View>
//     ));
//   };

//   return (
//     <View style={[styles.container, { backgroundColor: theme.background }]}>
//       <View style={styles.blocksRow}>{renderBlocks()}</View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingVertical: 10,
//   },
//   blocksRow: {
//     flexDirection: "row",
//     justifyContent: "space-around",
//     alignItems: "center",
//     width: "100%",
//   },
//   blockContainer: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   block: {
//     borderRadius: 8,
//     padding: 8,
//     elevation: 3,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 1,
//     },
//     shadowOpacity: 0.22,
//     shadowRadius: 2.22,
//   },
// });

// export default BlockSelector;

import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { useDispatch } from "react-redux";

import { useTheme } from "../../theme/ThemeContext";
import GameBlock from "../molecules/GameBlock";
import { placeBlock, clearLines } from "../../store/gameSlice";

const { width } = Dimensions.get("window");

const BlockSelector = ({ blocks, grid, onBlockPlaced }) => {
  const { theme } = useTheme();
  const dispatch = useDispatch();

  const handleBlockDrop = (blockIndex, dropLocation) => {
    console.log("Block drop attempted:", { blockIndex, dropLocation });

    try {
      // Convert screen coordinates to grid position
      const gridPosition = convertScreenToGrid(dropLocation);

      if (
        gridPosition &&
        isValidPlacement(blocks[blockIndex], gridPosition, grid)
      ) {
        // Place the block
        dispatch(
          placeBlock({
            blockIndex,
            position: gridPosition,
          })
        );

        // Check for line clears after placement
        const updatedGrid = placeBlockOnGrid(
          grid,
          blocks[blockIndex],
          gridPosition
        );
        const linesToClear = checkForCompletedLines(updatedGrid);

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

        // Notify parent component
        if (onBlockPlaced) {
          onBlockPlaced(blockIndex, gridPosition);
        }

        return true; // Successfully placed
      } else {
        console.log("Not valid position");
      }
    } catch (error) {
      console.error("Error in block drop:", error);
    }

    return false; // Invalid placement
  };

  const convertScreenToGrid = (screenLocation) => {
    // This is a simplified conversion - you'll need to implement proper coordinate mapping
    // based on your GameBoard component's position and size

    // For now, return a placeholder position
    // In a real implementation, you'd calculate this based on:
    // 1. GameBoard's absolute position on screen
    // 2. Cell size
    // 3. Screen coordinates from the drop event

    const cellSize = Math.floor((width - 60) / 8); // Assuming 8x8 grid
    const gridStartX = 30; // Approximate grid start position
    const gridStartY = 200; // Approximate grid start position (adjust based on your layout)

    const col = Math.floor((screenLocation.x - gridStartX) / cellSize);
    const row = Math.floor((screenLocation.y - gridStartY) / cellSize);

    // Ensure coordinates are within bounds
    if (row >= 0 && row < 8 && col >= 0 && col < 8) {
      return { row, col };
    }

    return null;
  };

  const isValidPlacement = (block, position, currentGrid) => {
    console.log({ block }, { position }, { currentGrid });
    if (!block || !block.shape || !position || !currentGrid) return false;
    console.log("Checking.....");
    const { row: startRow, col: startCol } = position;

    // Check if block fits within grid bounds and doesn't overlap existing blocks
    for (let row = 0; row < block.shape.length; row++) {
      for (let col = 0; col < block.shape[row].length; col++) {
        if (block.shape[row][col] === 1) {
          const gridRow = startRow + row;
          const gridCol = startCol + col;

          // Check bounds
          if (gridRow < 0 || gridRow >= 8 || gridCol < 0 || gridCol >= 8) {
            return false;
          }

          // Check if cell is already occupied
          if (currentGrid[gridRow] && currentGrid[gridRow][gridCol] !== null) {
            return false;
          }
        }
      }
    }

    return true;
  };

  const placeBlockOnGrid = (grid, block, position) => {
    const newGrid = grid.map((row) => [...row]);
    const { row: startRow, col: startCol } = position;

    for (let row = 0; row < block.shape.length; row++) {
      for (let col = 0; col < block.shape[row].length; col++) {
        if (block.shape[row][col] === 1) {
          const gridRow = startRow + row;
          const gridCol = startCol + col;
          newGrid[gridRow][gridCol] = block.color;
        }
      }
    }

    return newGrid;
  };

  const checkForCompletedLines = (grid) => {
    const completedLines = [];

    // Check rows
    for (let row = 0; row < 8; row++) {
      if (grid[row].every((cell) => cell !== null)) {
        completedLines.push({ type: "row", index: row });
      }
    }

    // Check columns
    for (let col = 0; col < 8; col++) {
      if (grid.every((row) => row[col] !== null)) {
        completedLines.push({ type: "col", index: col });
      }
    }

    return completedLines;
  };

  const renderBlocks = () => {
    if (!blocks || blocks.length === 0) return null;

    return blocks.map((block, index) => {
      if (!block) return null;

      return (
        <View key={`block-${index}`} style={styles.blockContainer}>
          <GameBlock
            block={block}
            onDrag={(isDragging) => {
              console.log(`Block ${index} dragging:`, isDragging);
            }}
            onDrop={(dropLocation) => {
              return handleBlockDrop(index, dropLocation);
            }}
            style={[styles.block, { backgroundColor: theme.surface }]}
          />
        </View>
      );
    });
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
    paddingHorizontal: 10,
  },
  blockContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 5,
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
