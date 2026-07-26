import { describe, expect, it, vi } from "vitest";

import { anyPass } from "../src/index.js";

describe("anyPass", () => {
  it("passes when at least one predicate passes", () => {
    const predicate = anyPass<[number]>([
      (value) => value < 0,
      (value) => value % 2 === 0,
    ]);

    expect(predicate(4)).toBe(true);
    expect(predicate(3)).toBe(false);
  });

  it("short-circuits after the first success", () => {
    const later = vi.fn<() => boolean>(() => false);
    const predicate = anyPass([() => true, later]);

    expect(predicate()).toBe(true);
    expect(later).not.toHaveBeenCalled();
  });

  it("fails for an empty predicate list", () => {
    expect(anyPass([])()).toBe(false);
  });
});
