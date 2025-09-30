import { GAME_CONFIG } from "../constants/gameConfig";

export const calculatePlacementScore = () => {
  return GAME_CONFIG.scoring.placement;
};

export const calculateLineScore = (linesCleared) => {
  const numLines = linesCleared.length;

  if (numLines === 0) return 0;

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

export const calculateTotalScore = (
  currentScore,
  placementScore,
  lineScore
) => {
  return currentScore + placementScore + lineScore;
};

export const formatScore = (score) => {
  return score.toLocaleString();
};

export const getScoreMultiplier = (consecutiveLines) => {
  // Bonus multiplier for consecutive line clears
  return Math.min(consecutiveLines * 0.1 + 1, 2.0);
};
