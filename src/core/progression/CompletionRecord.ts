import type { LevelId } from '../levels/LevelId';

/**
 * Immutable, JSON-serialisable completion record for a single campaign level.
 *
 * Note: `bestScore`, `bestMoveCount`, and `bestElapsedMs` are tracked
 * independently and may originate from different completed attempts.
 * Historical records created prior to scoring support remain valid with optional
 * score fields omitted rather than fabricated.
 */
export interface CompletionRecord {
  readonly levelId: LevelId;
  readonly completionCount: number;
  readonly bestMoveCount: number;
  readonly bestElapsedMs: number;
  readonly bestScore?: number;
  readonly scoringPolicyVersion?: number;
}
