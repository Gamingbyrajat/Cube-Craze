// import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { GAME_CONFIG } from "../game/constants/gameConfig";

// interface GameState {
//   grid: (number | null)[][];
//   currentBlocks: any[];
//   score: number;
//   highScore: number;
//   gameStatus: "stopped" | "playing" | "paused" | "gameOver";
//   settings: {
//     sound: boolean,
//     music: boolean,
//     vibration: boolean,
//     theme: string,
//   };
// }

// const initialState: GameState = {
//   grid: Array(GAME_CONFIG.gridSize)
//     .fill(null)
//     .map(() => Array(GAME_CONFIG.gridSize).fill(null)),
//   currentBlocks: [],
//   score: 0,
//   highScore: 0,
//   gameStatus: "stopped",
//   settings: {
//     sound: true,
//     music: true,
//     vibration: true,
//     theme: "classic",
//   },
// };

// const gameSlice = createSlice({
//   name: "game",
//   initialState,
//   reducers: {
//     initializeGame: (state) => {
//       state.grid = Array(GAME_CONFIG.gridSize)
//         .fill(null)
//         .map(() => Array(GAME_CONFIG.gridSize).fill(null));
//       state.score = 0;
//       state.gameStatus = "playing";
//     },

//     setCurrentBlocks: (state, action: PayloadAction<any[]>) => {
//       state.currentBlocks = action.payload;
//     },

//     placeBlock: (
//       state,
//       action: PayloadAction<{
//         blockIndex: number,
//         position: { row: number, col: number },
//       }>
//     ) => {
//       const { blockIndex, position } = action.payload;
//       const block = state.currentBlocks[blockIndex];

//       if (block && block.shape) {
//         // Place block on grid
//         for (let row = 0; row < block.shape.length; row++) {
//           for (let col = 0; col < block.shape[row].length; col++) {
//             if (block.shape[row][col] === 1) {
//               const gridRow = position.row + row;
//               const gridCol = position.col + col;
//               if (
//                 gridRow >= 0 &&
//                 gridRow < GAME_CONFIG.gridSize &&
//                 gridCol >= 0 &&
//                 gridCol < GAME_CONFIG.gridSize
//               ) {
//                 state.grid[gridRow][gridCol] = block.color;
//               }
//             }
//           }
//         }

//         // Remove placed block
//         state.currentBlocks = state.currentBlocks.filter(
//           (_, index) => index !== blockIndex
//         );

//         // Add placement score
//         state.score += GAME_CONFIG.scoring.placement;
//       }
//     },

//     clearLines: (
//       state,
//       action: PayloadAction<{ rows: number[], cols: number[] }>
//     ) => {
//       const { rows, cols } = action.payload;

//       // Clear completed rows
//       rows.forEach((row) => {
//         for (let col = 0; col < GAME_CONFIG.gridSize; col++) {
//           state.grid[row][col] = null;
//         }
//       });

//       // Clear completed columns
//       cols.forEach((col) => {
//         for (let row = 0; row < GAME_CONFIG.gridSize; row++) {
//           state.grid[row][col] = null;
//         }
//       });

//       // Calculate score based on lines cleared
//       const totalLines = rows.length + cols.length;
//       let lineScore = 0;

//       if (totalLines === 1) {
//         lineScore = GAME_CONFIG.scoring.singleLine;
//       } else if (totalLines === 2) {
//         lineScore = GAME_CONFIG.scoring.doubleLine;
//       } else if (totalLines === 3) {
//         lineScore = GAME_CONFIG.scoring.tripleLine;
//       } else if (totalLines >= 4) {
//         lineScore = GAME_CONFIG.scoring.quadLine;
//       }

//       state.score += lineScore;
//     },

//     pauseGame: (state) => {
//       if (state.gameStatus === "playing") {
//         state.gameStatus = "paused";
//       }
//     },

//     resumeGame: (state) => {
//       if (state.gameStatus === "paused") {
//         state.gameStatus = "playing";
//       }
//     },

//     endGame: (state) => {
//       state.gameStatus = "gameOver";
//       if (state.score > state.highScore) {
//         state.highScore = state.score;
//       }
//     },

//     resetGame: (state) => {
//       state.grid = Array(GAME_CONFIG.gridSize)
//         .fill(null)
//         .map(() => Array(GAME_CONFIG.gridSize).fill(null));
//       state.currentBlocks = [];
//       state.score = 0;
//       state.gameStatus = "stopped";
//     },

//     updateSettings: (
//       state,
//       action: PayloadAction<Partial<GameState["settings"]>>
//     ) => {
//       state.settings = { ...state.settings, ...action.payload };
//     },

//     setScore: (state, action: PayloadAction<number>) => {
//       state.score = action.payload;
//     },

//     setHighScore: (state, action: PayloadAction<number>) => {
//       state.highScore = action.payload;
//     },
//   },
// });

// export const {
//   initializeGame,
//   setCurrentBlocks,
//   placeBlock,
//   clearLines,
//   pauseGame,
//   resumeGame,
//   endGame,
//   resetGame,
//   updateSettings,
//   setScore,
//   setHighScore,
// } = gameSlice.actions;

// export default gameSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";
import { GAME_CONFIG } from "../game/constants/gameConfig";

const initialState = {
  grid: Array(GAME_CONFIG.gridSize)
    .fill(null)
    .map(() => Array(GAME_CONFIG.gridSize).fill(null)),
  currentBlocks: [],
  score: 0,
  highScore: 0,
  gameStatus: "stopped", // "stopped" | "playing" | "paused" | "gameOver"
  settings: {
    sound: true,
    music: true,
    vibration: true,
    theme: "classic",
  },
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    initializeGame: (state) => {
      state.grid = Array(GAME_CONFIG.gridSize)
        .fill(null)
        .map(() => Array(GAME_CONFIG.gridSize).fill(null));
      state.score = 0;
      state.gameStatus = "playing";
    },

    setCurrentBlocks: (state, action) => {
      state.currentBlocks = action.payload;
    },

    placeBlock: (state, action) => {
      const { blockIndex, position } = action.payload;
      const block = state.currentBlocks[blockIndex];

      if (block && block.shape) {
        // Place block on grid
        for (let row = 0; row < block.shape.length; row++) {
          for (let col = 0; col < block.shape[row].length; col++) {
            if (block.shape[row][col] === 1) {
              const gridRow = position.row + row;
              const gridCol = position.col + col;
              if (
                gridRow >= 0 &&
                gridRow < GAME_CONFIG.gridSize &&
                gridCol >= 0 &&
                gridCol < GAME_CONFIG.gridSize
              ) {
                state.grid[gridRow][gridCol] = block.color;
              }
            }
          }
        }

        // Remove placed block
        state.currentBlocks = state.currentBlocks.filter(
          (_, index) => index !== blockIndex
        );

        // Add placement score
        state.score += GAME_CONFIG.scoring.placement;
      }
    },

    clearLines: (state, action) => {
      const { rows, cols } = action.payload;

      // Clear completed rows
      rows.forEach((row) => {
        for (let col = 0; col < GAME_CONFIG.gridSize; col++) {
          state.grid[row][col] = null;
        }
      });

      // Clear completed columns
      cols.forEach((col) => {
        for (let row = 0; row < GAME_CONFIG.gridSize; row++) {
          state.grid[row][col] = null;
        }
      });

      // Calculate score based on lines cleared
      const totalLines = rows.length + cols.length;
      let lineScore = 0;

      if (totalLines === 1) {
        lineScore = GAME_CONFIG.scoring.singleLine;
      } else if (totalLines === 2) {
        lineScore = GAME_CONFIG.scoring.doubleLine;
      } else if (totalLines === 3) {
        lineScore = GAME_CONFIG.scoring.tripleLine;
      } else if (totalLines >= 4) {
        lineScore = GAME_CONFIG.scoring.quadLine;
      }

      state.score += lineScore;
    },

    pauseGame: (state) => {
      if (state.gameStatus === "playing") {
        state.gameStatus = "paused";
      }
    },

    resumeGame: (state) => {
      if (state.gameStatus === "paused") {
        state.gameStatus = "playing";
      }
    },

    endGame: (state) => {
      state.gameStatus = "gameOver";
      if (state.score > state.highScore) {
        state.highScore = state.score;
      }
    },

    resetGame: (state) => {
      state.grid = Array(GAME_CONFIG.gridSize)
        .fill(null)
        .map(() => Array(GAME_CONFIG.gridSize).fill(null));
      state.currentBlocks = [];
      state.score = 0;
      state.gameStatus = "stopped";
    },

    updateSettings: (state, action) => {
      state.settings = { ...state.settings, ...action.payload };
    },

    setScore: (state, action) => {
      state.score = action.payload;
    },

    setHighScore: (state, action) => {
      state.highScore = action.payload;
    },
  },
});

export const {
  initializeGame,
  setCurrentBlocks,
  placeBlock,
  clearLines,
  pauseGame,
  resumeGame,
  endGame,
  resetGame,
  updateSettings,
  setScore,
  setHighScore,
} = gameSlice.actions;

export default gameSlice.reducer;
