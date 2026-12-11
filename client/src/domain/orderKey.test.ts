import { describe, expect, it } from 'vitest';
import { keyBetween } from './orderKey';

describe('keyBetween', () => {
  it('creates a key when there are no siblings', () => {
    expect(keyBetween(null, null)).toBe('n');
  });

  it('creates keys before and after an existing key', () => {
    const before = keyBetween(null, 'n');
    const after = keyBetween('n', null);

    expect(before < 'n').toBe(true);
    expect(after > 'n').toBe(true);
  });

  it('creates a key between adjacent siblings', () => {
    const first = keyBetween(null, null);
    const second = keyBetween(first, null);
    const middle = keyBetween(first, second);

    expect(first < middle).toBe(true);
    expect(middle < second).toBe(true);
  });

  it('rejects inverted bounds', () => {
    expect(() => keyBetween('n', 'n')).toThrow();
  });
});
