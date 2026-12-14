/** Move-efficiency performance tier awarded to a legitimately completed puzzle attempt. */
export type PerformanceTier = 'perfect' | 'great' | 'solved';

export function isPerformanceTier(value: unknown): value is PerformanceTier {
  return value === 'perfect' || value === 'great' || value === 'solved';
}
