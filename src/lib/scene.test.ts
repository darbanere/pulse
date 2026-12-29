import { describe, expect, it } from "vitest"
import { recoveryScene, targetPhrase, usualPhrase, pointsPhrase, usualMark } from "./scene"

describe("recoveryScene", () => {
  it("changes exactly where the Recovery bands do, with amber in the yellow band's lower half", () => {
    expect([100, 67, 66.9, 50, 49.9, 34, 33.9, 0].map(recoveryScene)).toEqual(["green", "green", "yellow", "yellow", "amber", "amber", "red", "red"])
  })
  it("has no colour without a score", () => {
    expect(recoveryScene(null)).toBe("none")
    expect(recoveryScene(NaN)).toBe("none")
  })
})

describe("usualPhrase", () => {
  it("words the difference between the numbers shown", () => {
    expect(usualPhrase(39, 61)).toBe("Lower than your usual 61%")
    expect(usualPhrase(22, 61)).toBe("Much lower than your usual 61%")
    expect(usualPhrase(84, 61)).toBe("Higher than your usual 61%")
    expect(usualPhrase(95, 61)).toBe("Much higher than your usual 61%")
    expect(usualPhrase(58, 61)).toBe("Close to your usual 61%")
  })
})

describe("targetPhrase", () => {
  it("is the target below it, then on it, then how far past", () => {
    expect(targetPhrase(14, [54, 62])).toBe("Target 54–62%")
    expect(targetPhrase(54, [54, 62])).toBe("On target")
    expect(targetPhrase(62.4, [54, 62])).toBe("On target")
    expect(targetPhrase(70, [54, 62])).toBe("8% past target")
  })
})

describe("usualMark", () => {
  it("puts the usual value in the middle and keeps far values on the track", () => {
    expect(usualMark(52, { mean: 52, sd: 8 })).toBe(50)
    expect(usualMark(42, { mean: 52, sd: 8 })).toBeCloseTo(26)
    expect(usualMark(500, { mean: 52, sd: 8 })).toBe(98)
    expect(usualMark(-500, { mean: 52, sd: 8 })).toBe(2)
    expect(usualMark(60, { mean: 52, sd: 0 })).toBe(50)
  })
})

describe("pointsPhrase", () => {
  it("words the direction, one point and no effect", () => {
    expect(pointsPhrase(-13.2)).toEqual({ dir: "down", text: "13 points down" })
    expect(pointsPhrase(1.1)).toEqual({ dir: "up", text: "1 point up" })
    expect(pointsPhrase(-0.4)).toEqual({ dir: "flat", text: "No effect" })
    expect(pointsPhrase(null)).toEqual({ dir: "flat", text: "No effect" })
  })
})
