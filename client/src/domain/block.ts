export type BlockId = string;

export interface Block {
  id: BlockId;
  parentId: BlockId | null;
  orderKey: string;
  content: string;
  type: 'text';
  createdAt: number;
  updatedAt: number;
  deletedAt: number | null;
}

export interface CreateBlockInput {
  id: BlockId;
  parentId: BlockId | null;
  orderKey: string;
  content?: string;
  now?: number;
}

export function createBlock(input: CreateBlockInput): Block {
  const now = input.now ?? Date.now();

  return {
    id: input.id,
    parentId: input.parentId,
    orderKey: input.orderKey,
    content: input.content ?? '',
    type: 'text',
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
  };
}
