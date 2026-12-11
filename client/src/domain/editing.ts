export function splitContent(content: string, caret: number): [string, string] {
  const offset = Math.max(0, Math.min(caret, content.length));
  return [content.slice(0, offset), content.slice(offset)];
}

export function mergeContent(previous: string, current: string): string {
  return previous + current;
}
