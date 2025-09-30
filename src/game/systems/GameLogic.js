import { GAME_CONFIG } from "../constants/gameConfig";

export const checkAndClearLines = (grid) => {
  const linesToClear = [];

  // Check horizontal lines (rows)
  for (let row = 0; row < GAME_CONFIG.gridSize; row++) {
    if (grid[row].every((cell) => cell !== null)) {
      linesToClear.push({ type: "row", index: row });
    }
  }

  // Check vertical lines (columns)
  for (let col = 0; col < GAME_CONFIG.gridSize; col++) {
    if (grid.every((row) => row[col] !== null)) {
      linesToClear.push({ type: "col", index: col });
    }
  }

  return linesToClear;
};

export const clearLinesFromGrid = (grid, linesToClear) => {
  const newGrid = grid.map((row) => [...row]);

  linesToClear.forEach((line) => {
    if (line.type === "row") {
      for (let col = 0; col < GAME_CONFIG.gridSize; col++) {
        newGrid[line.index][col] = null;
      }
    } else if (line.type === "col") {
      for (let row = 0; row < GAME_CONFIG.gridSize; row++) {
        newGrid[row][line.index] = null;
      }
    }
  });

  return newGrid;
};

export const isValidPlacement = (grid, block, position) => {
  if (!block || !block.shape || !position) return false;

  const { row: startRow, col: startCol } = position;

  for (let row = 0; row < block.shape.length; row++) {
    for (let col = 0; col < block.shape[row].length; col++) {
      if (block.shape[row][col] === 1) {
        const gridRow = startRow + row;
        const gridCol = startCol + col;

        // Check bounds
        if (
          gridRow < 0 ||
          gridRow >= GAME_CONFIG.gridSize ||
          gridCol < 0 ||
          gridCol >= GAME_CONFIG.gridSize
        ) {
          return false;
        }

        // Check if cell is already occupied
        if (grid[gridRow][gridCol] !== null) {
          return false;
        }
      }
    }
  }

  return true;
};

export const placeBlockOnGrid = (grid, block, position) => {
  if (!isValidPlacement(grid, block, position)) {
    return null;
  }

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

export const canPlaceAnyBlock = (grid, blocks) => {
  for (const block of blocks) {
    for (let row = 0; row < GAME_CONFIG.gridSize; row++) {
      for (let col = 0; col < GAME_CONFIG.gridSize; col++) {
        if (isValidPlacement(grid, block, { row, col })) {
          return true;
        }
      }
    }
  }
  return false;
};

export const calculateScore = (linesCleared) => {
  const numLines = linesCleared.length;

  switch (numLines) {
    case 1:
      return GAME_CONFIG.scoring.singleLine;
    case 2:
      return GAME_CONFIG.scoring.doubleLine;
    case 3:
      return GAME_CONFIG.scoring.tripleLine;
    case 4:
    default:
      return GAME_CONFIG.scoring.quadLine;
  }
};
