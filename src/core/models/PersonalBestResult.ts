import type { CompletionRecord } from '../progression/CompletionRecord';

/**
 * Deterministic outcome of comparing a completed attempt against any prior CompletionRecord.
 * Equal values are never treated as improvements.
 */
export interface PersonalBestComparison {
  readonly isFirstCompletion: boolean;
  readonly improvedScore: boolean;
  readonly improvedMoves: boolean;
  readonly improvedTime: boolean;
  readonly hasAnyImprovement: boolean;
  readonly previousBestScore: number | null;
  readonly previousBestMoves: number | null;
  readonly previousBestElapsedMs: number | null;
  readonly bestScore: number | null;
  readonly bestMoves: number;
  readonly bestElapsedMs: number;
}

export interface PersonalBestCandidate {
  readonly moveCount: number;
  readonly elapsedMs: number;
  readonly score?: number;
}

/**
 * Compares a newly completed attempt against an optional existing CompletionRecord.
 * Higher score is better; lower moves/elapsedMs are better; equal values are not improvements.
 */
export function comparePersonalBest(
  previous: CompletionRecord | null | undefined,
  candidate: PersonalBestCandidate,
): PersonalBestComparison {
  const normalizedElapsedMs = Math.round(candidate.elapsedMs);

  if (previous === null || previous === undefined) {
    return Object.freeze({
      isFirstCompletion: true,
      improvedScore: false,
      improvedMoves: false,
      improvedTime: false,
      hasAnyImprovement: false,
      previousBestScore: null,
      previousBestMoves: null,
      previousBestElapsedMs: null,
      bestScore: candidate.score ?? null,
      bestMoves: candidate.moveCount,
      bestElapsedMs: normalizedElapsedMs,
    });
  }

  const prevScore = previous.bestScore ?? null;

  const improvedScore =
    candidate.score !== undefined && (prevScore === null || candidate.score > prevScore);
  const improvedMoves = candidate.moveCount < previous.bestMoveCount;
  const improvedTime = normalizedElapsedMs < previous.bestElapsedMs;

  const bestScore =
    candidate.score !== undefined
      ? prevScore !== null
        ? Math.max(prevScore, candidate.score)
        : candidate.score
      : prevScore;

  return Object.freeze({
    isFirstCompletion: false,
    improvedScore,
    improvedMoves,
    improvedTime,
    hasAnyImprovement: improvedScore || improvedMoves || improvedTime,
    previousBestScore: prevScore,
    previousBestMoves: previous.bestMoveCount,
    previousBestElapsedMs: previous.bestElapsedMs,
    bestScore,
    bestMoves: Math.min(previous.bestMoveCount, candidate.moveCount),
    bestElapsedMs: Math.min(previous.bestElapsedMs, normalizedElapsedMs),
  });
}
