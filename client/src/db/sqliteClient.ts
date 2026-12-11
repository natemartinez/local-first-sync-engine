import type { DbRequest, DbRequestPayload, DbResponse } from './protocol';

interface PendingRequest {
  resolve: (value: unknown) => void;
  reject: (reason: Error) => void;
}

export class SqliteClient {
  private readonly worker: Worker;
  private readonly pending = new Map<number, PendingRequest>();
  private nextId = 1;

  constructor() {
    this.worker = new Worker(new URL('./sqlite.worker.ts', import.meta.url), {
      type: 'module',
    });

    this.worker.onmessage = (event: MessageEvent<DbResponse>) => {
      const response = event.data;
      const pending = this.pending.get(response.id);

      if (!pending) return;

      this.pending.delete(response.id);

      if (response.ok) {
        pending.resolve(response.result);
      } else {
        pending.reject(new Error(response.error.message));
      }
    };
  }

  request<T>(payload: DbRequestPayload): Promise<T> {
    const id = this.nextId;
    this.nextId += 1;

    const request: DbRequest = { ...payload, id };

    return new Promise<T>((resolve, reject) => {
      this.pending.set(id, {
        resolve: (value) => resolve(value as T),
        reject,
      });
      this.worker.postMessage(request);
    });
  }

  init(): Promise<void> {
    return this.request<void>({ type: 'init' });
  }

  dispose(): void {
    this.worker.terminate();

    for (const pending of this.pending.values()) {
      pending.reject(new Error('SQLite worker disposed'));
    }

    this.pending.clear();
  }
}

let client: SqliteClient | null = null;

export function getSqliteClient(): SqliteClient {
  client ??= new SqliteClient();
  return client;
}
