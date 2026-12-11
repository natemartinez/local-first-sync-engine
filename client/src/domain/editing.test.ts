import { describe, expect, it } from 'vitest';
import { mergeContent, splitContent } from './editing';

describe('editing', () => {
  it('splits content at the caret', () => {
    expect(splitContent('hello world', 5)).toEqual(['hello', ' world']);
  });

  it('clamps the caret to the content length', () => {
    expect(splitContent('hello', 99)).toEqual(['hello', '']);
  });

  it('merges block content', () => {
    expect(mergeContent('hello', ' world')).toBe('hello world');
  });
});
