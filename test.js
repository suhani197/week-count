const { solution } = require("./solution");

test("Example 1: sums per weekday", () => {
  const D = {
    '2020-01-01': 4,
    '2020-01-02': 4,
    '2020-01-03': 6,
    '2020-01-04': 8,
    '2020-01-05': 2,
    '2020-01-06': -6,
    '2020-01-07': 2,
    '2020-01-08': -2
  };
  expect(solution(D)).toEqual({
    Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2
  });
});

test("Example 2: interpolate Thu & Fri", () => {
  const D = {
    '2020-01-01': 6,
    '2020-01-04': 12,
    '2020-01-05': 14,
    '2020-01-06': 2,
    '2020-01-07': 4
  };
  expect(solution(D)).toEqual({
    Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14
  });
});

test("Multiple entries same weekday are summed", () => {
  const D = {
    '2020-01-06': 3,
    '2020-01-13': 7
  };
  expect(solution(D).Mon).toBe(10);
});

test("Circular interpolation across week boundary", () => {       // Missing Tue - Sat
  const D = {
    '2020-01-05': 14,
    '2020-01-06': 2
  };
  const out = solution(D);
  expect(out).toEqual({
    Mon: 2,
    Tue: 4,
    Wed: 6,
    Thu: 8,
    Fri: 10,
    Sat: 12,
    Sun: 14
  });
});
