export const GAME_CONFIG = {
  gridSize: 8,
  blockCount: 4,
  blockShapes: [
    { name: "I-Block", shape: [[1, 1, 1, 1]], color: 0 },
    {
      name: "O-Block",
      shape: [
        [1, 1],
        [1, 1],
      ],
      color: 1,
    },
    {
      name: "T-Block",
      shape: [
        [0, 1, 0],
        [1, 1, 1],
      ],
      color: 2,
    },
    {
      name: "L-Block",
      shape: [
        [1, 0],
        [1, 0],
        [1, 1],
      ],
      color: 3,
    },
    {
      name: "J-Block",
      shape: [
        [0, 1],
        [0, 1],
        [1, 1],
      ],
      color: 4,
    },
    {
      name: "S-Block",
      shape: [
        [0, 1, 1],
        [1, 1, 0],
      ],
      color: 5,
    },
    {
      name: "Z-Block",
      shape: [
        [1, 1, 0],
        [0, 1, 1],
      ],
      color: 6,
    },
  ],
  scoring: {
    placement: 10,
    singleLine: 100,
    doubleLine: 300,
    tripleLine: 500,
    quadLine: 800,
  },
  animations: {
    spring: {
      tension: 100,
      friction: 8,
    },
    timing: {
      duration: 300,
    },
  },
};
