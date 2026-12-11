import type { Block, BlockId } from './block';

export interface FlatBlock {
  block: Block;
  depth: number;
}

export interface FlattenOptions {
  collapsed?: ReadonlySet<BlockId>;
}

function byOrderKey(a: Block, b: Block): number {
  if (a.orderKey < b.orderKey) return -1;
  if (a.orderKey > b.orderKey) return 1;
  return 0;
}

export function flattenBlocks(
  blocks: Iterable<Block>,
  options: FlattenOptions = {},
): FlatBlock[] {
  const collapsed = options.collapsed ?? new Set<BlockId>();
  const children = new Map<BlockId | null, Block[]>();

  for (const block of blocks) {
    if (block.deletedAt !== null) continue;

    const siblings = children.get(block.parentId) ?? [];
    siblings.push(block);
    children.set(block.parentId, siblings);
  }

  for (const siblings of children.values()) {
    siblings.sort(byOrderKey);
  }

  const rows: FlatBlock[] = [];

  const visit = (parentId: BlockId | null, depth: number): void => {
    for (const block of children.get(parentId) ?? []) {
      rows.push({ block, depth });

      if (!collapsed.has(block.id)) {
        visit(block.id, depth + 1);
      }
    }
  };

  visit(null, 0);
  return rows;
}
