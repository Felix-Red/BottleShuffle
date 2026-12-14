import type { ChapterId } from '../levels/LevelId';

/**
 * Aggregate campaign completion and score summary derived dynamically from LevelCatalog
 * and ProgressionState. Never hardcodes level limits.
 */
export interface CampaignAchievementSummary {
  readonly completedLevels: number;
  readonly totalLevels: number;
  readonly totalBestScore: number;
  readonly isCampaignComplete: boolean;
}

export interface ChapterAchievementSummary {
  readonly chapterId: ChapterId;
  readonly completedLevels: number;
  readonly totalLevels: number;
  readonly totalBestScore: number;
}
