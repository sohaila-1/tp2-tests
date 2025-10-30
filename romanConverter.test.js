const { toRoman } = require('./romanConverter');

test('convertit 1 en I', () => {
  expect(toRoman(1)).toBe('I');
});
