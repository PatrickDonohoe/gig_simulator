import { describe, it, expect } from 'vitest';

import compareValues from '@/utils/compareValues';

describe('compareValues', () => {
  it.for([
    ['', ''],
    [undefined, undefined],
    [null, null],
  ])('returns 0 when a and b are empty, undefined, or null', ([a, b]) => {
    expect(compareValues(a, b)).toBe(0);
  });

  it.for([
    ['', 'a'],
    ['', 1],
    [undefined, 'a'],
    [undefined, 1],
    [null, 'a'],
    [null, 1],
  ])('returns 1 if a is empty', ([a, b]) => {
    expect(compareValues(a, b)).toBe(1);
  });

  it.for([
    ['a', ''],
    [1, ''],
    ['a', undefined],
    [1, undefined],
    ['a', null],
    [1, null],
  ])('returns -1 if a is %i and b is %i', ([a, b]) => {
    expect(compareValues(a, b)).toBe(-1);
  });

  it.for([
    [2, 1, 1],
    [4, 2, 2],
    [2, -2, 4],
  ])('compare numbers(%i, %i) -> %i', ([a, b, expected]) => {
    expect(compareValues(a, b)).toBe(expected);
  });

  it.for([
    ['b', 'a', 1],
    ['fido', 'apple', 1],
    ['genuis', 'zebra', -1],
    ['10', 'bit', -1],
  ])('compare strings(%i, %i) -> %i', ([a, b, expected]) => {
    expect(compareValues(a, b)).toBe(expected);
  });
});
