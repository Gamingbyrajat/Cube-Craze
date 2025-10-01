// import React from "react";
// import { View, StyleSheet, Dimensions } from "react-native";
// import { useDispatch } from "react-redux";

// import { useTheme } from "../../theme/ThemeContext";
// import GameBlock from "../molecules/GameBlock";
// import { placeBlock, clearLines } from "../../store/gameSlice";

// const { width } = Dimensions.get("window");

// const BlockSelector = ({ blocks, grid, onBlockPlaced }) => {
//   const { theme } = useTheme();
//   const dispatch = useDispatch();

//   const handleBlockDrop = (blockIndex, dropLocation) => {
//     console.log("Block drop attempted:", { blockIndex, dropLocation });

//     try {
//       // Convert screen coordinates to grid position
//       const gridPosition = convertScreenToGrid(dropLocation);

//       if (
//         gridPosition &&
//         isValidPlacement(blocks[blockIndex], gridPosition, grid)
//       ) {
//         // Place the block
//         dispatch(
//           placeBlock({
//             blockIndex,
//             position: gridPosition,
//           })
//         );

//         // Check for line clears after placement
//         const updatedGrid = placeBlockOnGrid(
//           grid,
//           blocks[blockIndex],
//           gridPosition
//         );
//         const linesToClear = checkForCompletedLines(updatedGrid);

//         if (linesToClear.length > 0) {
//           dispatch(
//             clearLines({
//               rows: linesToClear
//                 .filter((l) => l.type === "row")
//                 .map((l) => l.index),
//               cols: linesToClear
//                 .filter((l) => l.type === "col")
//                 .map((l) => l.index),
//             })
//           );
//         }

//         // Notify parent component
//         if (onBlockPlaced) {
//           onBlockPlaced(blockIndex, gridPosition);
//         }

//         return true; // Successfully placed
//       } else {
//         console.log("Not valid position");
//       }
//     } catch (error) {
//       console.error("Error in block drop:", error);
//     }

//     return false; // Invalid placement
//   };

//   const convertScreenToGrid = (screenLocation) => {
//     // This is a simplified conversion - you'll need to implement proper coordinate mapping
//     // based on your GameBoard component's position and size

//     // For now, return a placeholder position
//     // In a real implementation, you'd calculate this based on:
//     // 1. GameBoard's absolute position on screen
//     // 2. Cell size
//     // 3. Screen coordinates from the drop event

//     const cellSize = Math.floor((width - 60) / 8); // Assuming 8x8 grid
//     const gridStartX = 30; // Approximate grid start position
//     const gridStartY = 200; // Approximate grid start position (adjust based on your layout)

//     const col = Math.floor((screenLocation.x - gridStartX) / cellSize);
//     const row = Math.floor((screenLocation.y - gridStartY) / cellSize);

//     // Ensure coordinates are within bounds
//     if (row >= 0 && row < 8 && col >= 0 && col < 8) {
//       return { row, col };
//     }

//     return null;
//   };

//   const isValidPlacement = (block, position, currentGrid) => {
//     console.log({ block }, { position }, { currentGrid });
//     if (!block || !block.shape || !position || !currentGrid) return false;
//     console.log("Checking.....");
//     const { row: startRow, col: startCol } = position;

//     // Check if block fits within grid bounds and doesn't overlap existing blocks
//     for (let row = 0; row < block.shape.length; row++) {
//       for (let col = 0; col < block.shape[row].length; col++) {
//         if (block.shape[row][col] === 1) {
//           const gridRow = startRow + row;
//           const gridCol = startCol + col;

//           // Check bounds
//           if (gridRow < 0 || gridRow >= 8 || gridCol < 0 || gridCol >= 8) {
//             return false;
//           }

//           // Check if cell is already occupied
//           if (currentGrid[gridRow] && currentGrid[gridRow][gridCol] !== null) {
//             return false;
//           }
//         }
//       }
//     }

//     return true;
//   };

//   const placeBlockOnGrid = (grid, block, position) => {
//     const newGrid = grid.map((row) => [...row]);
//     const { row: startRow, col: startCol } = position;

//     for (let row = 0; row < block.shape.length; row++) {
//       for (let col = 0; col < block.shape[row].length; col++) {
//         if (block.shape[row][col] === 1) {
//           const gridRow = startRow + row;
//           const gridCol = startCol + col;
//           newGrid[gridRow][gridCol] = block.color;
//         }
//       }
//     }

//     return newGrid;
//   };

//   const checkForCompletedLines = (grid) => {
//     const completedLines = [];

//     // Check rows
//     for (let row = 0; row < 8; row++) {
//       if (grid[row].every((cell) => cell !== null)) {
//         completedLines.push({ type: "row", index: row });
//       }
//     }

//     // Check columns
//     for (let col = 0; col < 8; col++) {
//       if (grid.every((row) => row[col] !== null)) {
//         completedLines.push({ type: "col", index: col });
//       }
//     }

//     return completedLines;
//   };

//   const renderBlocks = () => {
//     if (!blocks || blocks.length === 0) return null;

//     return blocks.map((block, index) => {
//       if (!block) return null;

//       return (
//         <View key={`block-${index}`} style={styles.blockContainer}>
//           <GameBlock
//             block={block}
//             onDrag={(isDragging) => {
//               console.log(`Block ${index} dragging:`, isDragging);
//             }}
//             onDrop={(dropLocation) => {
//               return handleBlockDrop(index, dropLocation);
//             }}
//             style={[styles.block, { backgroundColor: theme.surface }]}
//           />
//         </View>
//       );
//     });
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
//     paddingHorizontal: 10,
//   },
//   blockContainer: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     marginHorizontal: 5,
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

import React, { useState, useEffect } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { useTheme } from "../../theme/ThemeContext";
import GameBlock from "../molecules/GameBlock";
import {
  placeBlock,
  clearLines,
  setCurrentBlocks,
} from "../../store/gameSlice";
import { generateBlocks } from "../../game/systems/BlockGenerator";

const { width } = Dimensions.get("window");

const BlockSelector = ({
  blocks,
  grid,
  boardLayout,
  onBlockPlaced,
  onPreviewUpdate,
}) => {
  const { theme } = useTheme();
  const dispatch = useDispatch();
  const { currentBlocks } = useSelector((state) => state.game);

  // Generate new blocks when all current blocks are used
  useEffect(() => {
    console.log("BlockSelector - Current blocks count:", currentBlocks.length);

    if (currentBlocks.length === 0) {
      console.log("Generating new blocks...");
      const newBlocks = generateBlocks();
      console.log("Generated blocks:", newBlocks);
      dispatch(setCurrentBlocks(newBlocks));
    }
  }, [currentBlocks.length, dispatch]);

  const handleBlockPreview = (dropData, isDragging) => {
    if (!isDragging || !dropData || !boardLayout) {
      // Clear preview when not dragging
      if (onPreviewUpdate) {
        onPreviewUpdate([]);
      }
      return;
    }

    const previewPosition = convertScreenToGrid(dropData, boardLayout);

    if (
      previewPosition &&
      isValidPlacement(dropData.block, previewPosition, grid)
    ) {
      // Calculate preview cells
      const previewCells = getBlockPreviewCells(
        dropData.block,
        previewPosition
      );
      if (onPreviewUpdate) {
        onPreviewUpdate(previewCells);
      }
    } else {
      // Clear preview for invalid positions
      if (onPreviewUpdate) {
        onPreviewUpdate([]);
      }
    }
  };

  const handleBlockDrop = (dropData) => {
    console.log("Block drop attempted:", dropData);

    try {
      if (!boardLayout) {
        console.log("Board layout not available");
        return false;
      }

      // Convert screen coordinates to grid position
      const gridPosition = convertScreenToGrid(dropData, boardLayout);

      if (
        gridPosition &&
        isValidPlacement(dropData.block, gridPosition, grid)
      ) {
        console.log("Valid placement at:", gridPosition);

        // Place the block
        dispatch(
          placeBlock({
            blockIndex: dropData.blockIndex,
            position: gridPosition,
          })
        );

        // Check for line clears after placement
        const updatedGrid = placeBlockOnGrid(
          grid,
          dropData.block,
          gridPosition
        );
        const linesToClear = checkForCompletedLines(updatedGrid);

        if (linesToClear.length > 0) {
          console.log("Lines to clear:", linesToClear);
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
          onBlockPlaced(dropData.blockIndex, gridPosition);
        }

        return true; // Successfully placed
      } else {
        console.log("Invalid placement");
      }
    } catch (error) {
      console.error("Error in block drop:", error);
    }

    return false; // Invalid placement
  };

  const convertScreenToGrid = (dropData, boardLayout) => {
    if (!dropData || !boardLayout) return null;

    // Calculate the drop position relative to the board
    const relativeX = dropData.x - boardLayout.x;
    const relativeY = dropData.y - boardLayout.y;

    // Convert to grid coordinates
    const col = Math.floor(relativeX / boardLayout.cellSize);
    const row = Math.floor(relativeY / boardLayout.cellSize);

    console.log("Screen to grid conversion:", {
      screenX: dropData.x,
      screenY: dropData.y,
      boardX: boardLayout.x,
      boardY: boardLayout.y,
      relativeX,
      relativeY,
      cellSize: boardLayout.cellSize,
      row,
      col,
    });

    // Ensure coordinates are within bounds
    if (row >= 0 && row < 8 && col >= 0 && col < 8) {
      return { row, col };
    }

    return null;
  };

  const isValidPlacement = (block, position, currentGrid) => {
    if (!block || !block.shape || !position || !currentGrid) return false;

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

  const getBlockPreviewCells = (block, position) => {
    const previewCells = [];

    if (!block || !block.shape || !position) return previewCells;

    const { row: startRow, col: startCol } = position;

    for (let row = 0; row < block.shape.length; row++) {
      for (let col = 0; col < block.shape[row].length; col++) {
        if (block.shape[row][col] === 1) {
          const gridRow = startRow + row;
          const gridCol = startCol + col;

          if (gridRow >= 0 && gridRow < 8 && gridCol >= 0 && gridCol < 8) {
            previewCells.push({ row: gridRow, col: gridCol });
          }
        }
      }
    }

    return previewCells;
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
    if (!currentBlocks || currentBlocks.length === 0) {
      console.log("No blocks to render");
      return null;
    }

    console.log("Rendering blocks:", currentBlocks);

    return currentBlocks.map((block, index) => {
      if (!block) return null;

      return (
        <View key={`block-${block.id || index}`} style={styles.blockContainer}>
          <GameBlock
            block={block}
            blockIndex={index}
            onDrag={(isDragging, blockIndex) => {
              console.log(`Block ${blockIndex} dragging:`, isDragging);
            }}
            onDrop={handleBlockDrop}
            onPreview={handleBlockPreview}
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
