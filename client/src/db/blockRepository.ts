import type { Database, SqlValue } from '@sqlite.org/sqlite-wasm';
import type { Block } from '../domain/block';
import { SCHEMA_SQL, SCHEMA_VERSION } from './schema';

function stringValue(value: SqlValue | undefined): string {
  return value === null || value === undefined ? '' : String(value);
}

function nullableString(value: SqlValue | undefined): string | null {
  return value === null || value === undefined ? null : String(value);
}

function numberValue(value: SqlValue | undefined): number {
  return value === null || value === undefined ? 0 : Number(value);
}

function nullableNumber(value: SqlValue | undefined): number | null {
  return value === null || value === undefined ? null : Number(value);
}

export function migrate(db: Database): void {
  db.exec(SCHEMA_SQL);
  db.exec({
    sql: 'INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
    bind: ['schema_version', String(SCHEMA_VERSION)],
  });
}

export function listBlocks(db: Database): Block[] {
  const rows: Record<string, SqlValue>[] = [];

  db.exec({
    sql: `
      SELECT id, parent_id, order_key, content, type, created_at, updated_at, deleted_at
      FROM blocks
      WHERE deleted_at IS NULL
      ORDER BY parent_id, order_key
    `,
    rowMode: 'object',
    resultRows: rows,
  });

  return rows.map((row) => ({
    id: stringValue(row.id),
    parentId: nullableString(row.parent_id),
    orderKey: stringValue(row.order_key),
    content: stringValue(row.content),
    type: 'text',
    createdAt: numberValue(row.created_at),
    updatedAt: numberValue(row.updated_at),
    deletedAt: nullableNumber(row.deleted_at),
  }));
}

export function insertBlock(db: Database, block: Block): void {
  db.exec({
    sql: `
      INSERT INTO blocks
        (id, parent_id, order_key, content, type, created_at, updated_at, deleted_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    bind: [
      block.id,
      block.parentId,
      block.orderKey,
      block.content,
      block.type,
      block.createdAt,
      block.updatedAt,
      block.deletedAt,
    ],
  });
}
