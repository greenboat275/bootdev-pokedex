import { describe, expect, test } from "vitest";
import { cleanInput } from "./repl.js";

const cases = [
  { input: "  ", expected: [] },
  { input: "  hello  ", expected: ["hello"] },
  { input: "  hello  world  ", expected: ["hello", "world"] },
  { input: "  HellO  World  ", expected: ["hello", "world"] },
];

describe.each(cases)("cleanInput('$input')", ({ input, expected }) => {
  test(`expected ${JSON.stringify(expected)}`, () => {
    const actual = cleanInput(input);
    expect(actual).toEqual(expected);
  });
});
