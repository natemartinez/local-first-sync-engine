import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import sqlite3InitModule from '@sqlite.org/sqlite-wasm';
import type { Database } from '@sqlite.org/sqlite-wasm';
import { createBlock } from '../domain/block';
import { insertBlock, listBlocks, migrate } from './blockRepository';

describe('blockRepository', () => {
  let db: Database;

  beforeEach(async () => {
    const sqlite3 = await sqlite3InitModule();
    db = new sqlite3.oo1.DB({ filename: ':memory:', flags: 'c' });
    migrate(db);
  });

  afterEach(() => {
    db.close();
  });

  it('stores the schema version', () => {
    const rows = db.exec({
      sql: 'SELECT value FROM meta WHERE key = ?',
      bind: ['schema_version'],
      rowMode: 'object',
      returnValue: 'resultRows',
    });

    expect(rows).toEqual([{ value: '1' }]);
  });

  it('lists non-deleted blocks in order', () => {
    insertBlock(db, createBlock({ id: 'b', parentId: null, orderKey: 't', content: 'Second' }));
    insertBlock(db, createBlock({ id: 'a', parentId: null, orderKey: 'g', content: 'First' }));

    expect(listBlocks(db).map((block) => block.id)).toEqual(['a', 'b']);
  });
});
