import { GAME_CONFIG } from "../constants/gameConfig";

export const generateBlocks = () => {
  const blocks = [];

  for (let i = 0; i < GAME_CONFIG.blockCount; i++) {
    const randomIndex = Math.floor(
      Math.random() * GAME_CONFIG.blockShapes.length
    );
    const blockTemplate = GAME_CONFIG.blockShapes[randomIndex];

    blocks.push({
      id: Date.now() + i,
      name: blockTemplate.name,
      shape: blockTemplate.shape,
      color: blockTemplate.color,
    });
  }

  return blocks;
};

export const getBlockBounds = (block) => {
  if (!block || !block.shape) return { width: 0, height: 0 };

  return {
    width: block.shape[0]?.length || 0,
    height: block.shape.length,
  };
};

export const getBlockCells = (block) => {
  const cells = [];

  if (!block || !block.shape) return cells;

  for (let row = 0; row < block.shape.length; row++) {
    for (let col = 0; col < block.shape[row].length; col++) {
      if (block.shape[row][col] === 1) {
        cells.push({ row, col });
      }
    }
  }

  return cells;
};
