import { expect, it } from "vitest";
import { qualifiesForFreeShipping } from "../../shared/freeShipping";

it.each([
  [undefined, [2], false],
  ["false", [1, 2], false],
  ["true", [1], false],
  ["true", [2], true],
  ["true", [1, 1], true],
  ["true", [3], true],
] as const)("shipping switch %s with quantities %j", (setting, quantities, expected) => {
  expect(qualifiesForFreeShipping(setting, quantities.map(quantity => ({ quantity })))).toBe(expected);
});
