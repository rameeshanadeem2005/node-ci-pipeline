const { add } = require('./math');

test('adds two numbers correctly', () => {
  expect(add(2, 3)).toBe(5);
});

test('throws error if input is not a number', () => {
  expect(() => add('a', 3)).toThrow('Inputs must be numbers');
});
