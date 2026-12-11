import sqlite3InitModule from '@sqlite.org/sqlite-wasm';
import type { Database } from '@sqlite.org/sqlite-wasm';
import { listBlocks, migrate } from './blockRepository';
import type { DbRequest, DbResponse } from './protocol';

interface WorkerScope {
  onmessage: ((event: MessageEvent<DbRequest>) => void) | null;
  postMessage: (message: DbResponse) => void;
}

const scope = self as unknown as WorkerScope;
let db: Database | null = null;

async function openDatabase(): Promise<Database> {
  const sqlite3 = await sqlite3InitModule();
  const database = new sqlite3.oo1.OpfsDb('/outliner.sqlite3');
  migrate(database);
  return database;
}

async function handle(request: DbRequest): Promise<unknown> {
  if (request.type === 'init') {
    db ??= await openDatabase();
    return undefined;
  }

  db ??= await openDatabase();
  return listBlocks(db);
}

scope.onmessage = (event) => {
  const request = event.data;

  void handle(request)
    .then((result) => {
      scope.postMessage({ id: request.id, ok: true, result });
    })
    .catch((error: unknown) => {
      scope.postMessage({
        id: request.id,
        ok: false,
        error: {
          code: 'SQLITE_ERROR',
          message: error instanceof Error ? error.message : String(error),
        },
      });
    });
};
