import { createBlock, type Block } from '../domain/block';
import { keyBetween } from '../domain/orderKey';

export interface OutlinerSnapshot {
  blocks: Block[];
}

const seedBlocks: Block[] = [
  createBlock({
    id: 'welcome',
    parentId: null,
    orderKey: 'n',
    content: 'Welcome to your outliner',
  }),
  createBlock({
    id: 'hint',
    parentId: null,
    orderKey: 't',
    content: 'This is a plain-text block. No rich-text editor.',
  }),
];

function byOrderKey(a: Block, b: Block): number {
  if (a.orderKey < b.orderKey) return -1;
  if (a.orderKey > b.orderKey) return 1;
  return 0;
}

export class OutlinerStore {
  private snapshot: OutlinerSnapshot = { blocks: seedBlocks };
  private readonly listeners = new Set<() => void>();

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): OutlinerSnapshot => this.snapshot;

  updateContent = (id: string, content: string): void => {
    this.setBlocks(
      this.snapshot.blocks.map((block) =>
        block.id === id ? { ...block, content, updatedAt: Date.now() } : block,
      ),
    );
  };

  addBlock = (): void => {
    const roots = this.snapshot.blocks
      .filter((block) => block.parentId === null)
      .sort(byOrderKey);
    const last = roots.at(-1);

    this.setBlocks([
      ...this.snapshot.blocks,
      createBlock({
        id: crypto.randomUUID(),
        parentId: null,
        orderKey: keyBetween(last?.orderKey ?? null, null),
        content: '',
      }),
    ]);
  };

  private setBlocks(blocks: Block[]): void {
    this.snapshot = { blocks };

    for (const listener of this.listeners) {
      listener();
    }
  }
}

export const outlinerStore = new OutlinerStore();
