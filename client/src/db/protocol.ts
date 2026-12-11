export type DbRequestPayload =
  | { type: 'init' }
  | { type: 'list' };

export type DbRequest = DbRequestPayload & { id: number };

export type DbResponse =
  | { id: number; ok: true; result: unknown }
  | { id: number; ok: false; error: { code: string; message: string } };
