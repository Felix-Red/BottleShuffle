import type { PerformanceTier } from '../models/PerformanceTier';
import { DEFAULT_SCORING_CONFIG, type ScoringConfig } from './ScoringConfig';
import { assertValidMoveMetrics, assertValidScoringConfig } from './ScoreValidator';

/**
 * Calculates unrounded move efficiency: minimumRequiredSwaps / actualMoves.
 * Strictly within (0, 1] for valid completed attempts.
 */
export function calculateMoveEfficiency(minimumRequiredSwaps: number, actualMoves: number): number {
  assertValidMoveMetrics(minimumRequiredSwaps, actualMoves);
  return minimumRequiredSwaps / actualMoves;
}

/**
 * Deterministic move-efficiency performance tier calculation:
 * - 'perfect': actualMoves <= minimumRequiredSwaps + perfectTierExtraMoves (default +1)
 * - 'great':   actualMoves <= minimumRequiredSwaps * greatTierMoveMultiplier (default *2)
 * - 'solved':  all other valid completed attempts
 *
 * Note: For puzzles with minimumRequiredSwaps === 1, 1 + 1 === 2 === 1 * 2, so 'perfect'
 * precedence means 1 or 2 moves earn 'perfect' and 3+ moves earn 'solved'.
 */
export function calculatePerformanceTier(
  minimumRequiredSwaps: number,
  actualMoves: number,
  config: ScoringConfig = DEFAULT_SCORING_CONFIG,
): PerformanceTier {
  assertValidScoringConfig(config);
  assertValidMoveMetrics(minimumRequiredSwaps, actualMoves);

  if (actualMoves <= minimumRequiredSwaps + config.perfectTierExtraMoves) {
    return 'perfect';
  }
  if (actualMoves <= minimumRequiredSwaps * config.greatTierMoveMultiplier) {
    return 'great';
  }
  return 'solved';
}

/**
 * Formats an efficiency ratio (0..1] as a rounded display percentage (e.g. "75%").
 * Never used as input to score calculation.
 */
export function formatEfficiencyPercentage(efficiency: number): string {
  const clamped = Number.isFinite(efficiency) ? Math.min(1, Math.max(0, efficiency)) : 0;
  return `${String(Math.round(clamped * 100))}%`;
}
