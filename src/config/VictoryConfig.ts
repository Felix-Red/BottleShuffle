import type { PerformanceTier } from '../core';

export const VICTORY_CONFIG = {
  titlesByTier: Object.freeze<Record<PerformanceTier, string>>({
    perfect: 'Perfect Shuffle!',
    great: 'Great Shuffle!',
    solved: 'Puzzle Solved!',
  }),
  copy: {
    optimalBadge: 'Optimal Solution',
    campaignMasterTitle: 'Shuffle Master!',
    campaignCompleteMessage: 'You solved every campaign puzzle in Bottle Shuffle!',
    firstCompletionBadge: 'First Completion',
    newBestScoreBadge: 'New Best Score',
    newBestMovesBadge: 'New Best Moves',
    newBestTimeBadge: 'New Best Time',
    newPersonalBestBadge: 'New Personal Best!',
    chapterCompleteHeading: 'CHAPTER COMPLETE',
    nextLevelAction: 'Next Level',
    newPuzzleAction: 'New Puzzle',
    viewLevelsAction: 'View Levels',
    replayAction: 'Replay',
    levelsAction: 'Levels',
    homeAction: 'Home',
  },
  motion: {
    scoreCountDurationMs: 520,
    overlayEntranceMs: 240,
  },
} as const;

export function formatScoreNumber(score: number): string {
  const safe = Number.isFinite(score) ? Math.max(0, Math.round(score)) : 0;
  return safe.toLocaleString('en-US');
}
