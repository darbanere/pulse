import { describe, expect, it } from "vitest";
import { nextHeaderState } from "./header-state";

describe("nextHeaderState", () => {
  it("adds the ring row once the score tiles have passed under the top row", () => {
    expect(nextHeaderState(false)).toBe("top");
    expect(nextHeaderState(true)).toBe("rings");
  });
});
