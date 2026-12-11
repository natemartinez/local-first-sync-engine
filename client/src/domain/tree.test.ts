import { describe, expect, it } from 'vitest';
import { createBlock, type Block } from './block';
import { flattenBlocks } from './tree';

function block(id: string, parentId: string | null, orderKey: string): Block {
  return createBlock({ id, parentId, orderKey, content: id });
}

describe('flattenBlocks', () => {
  it('returns visible blocks in outline order', () => {
    const blocks = [
      block('b', null, 't'),
      block('a', null, 'g'),
      block('a1', 'a', 'n'),
    ];

    expect(flattenBlocks(blocks).map(({ block: item, depth }) => [item.id, depth])).toEqual([
      ['a', 0],
      ['a1', 1],
      ['b', 0],
    ]);
  });

  it('hides children of collapsed blocks', () => {
    const blocks = [block('a', null, 'n'), block('a1', 'a', 'n')];

    expect(
      flattenBlocks(blocks, { collapsed: new Set(['a']) }).map(({ block: item }) => item.id),
    ).toEqual(['a']);
  });
});
