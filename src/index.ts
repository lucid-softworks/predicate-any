export type Predicate<Arguments extends unknown[]> = (
  ...arguments_: Arguments
) => unknown;

/** Combine predicates using short-circuiting logical OR. */
export function anyPass<Arguments extends unknown[]>(
  predicates: readonly Predicate<Arguments>[],
): (...arguments_: Arguments) => boolean {
  return (...arguments_) =>
    predicates.some((predicate) => Boolean(predicate(...arguments_)));
}
