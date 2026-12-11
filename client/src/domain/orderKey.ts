const DIGITS = 'abcdefghijklmnopqrstuvwxyz';
const BASE = DIGITS.length;

function midpoint(a: string, b: string | null): string {
  if (b !== null) {
    let common = 0;

    while (common < b.length && (a[common] ?? DIGITS[0]) === b[common]) {
      common += 1;
    }

    if (common > 0) {
      return b.slice(0, common) + midpoint(a.slice(common), b.slice(common));
    }
  }

  const aDigit = a.length > 0 ? DIGITS.indexOf(a[0]) : 0;
  const bDigit = b !== null && b.length > 0 ? DIGITS.indexOf(b[0]) : BASE;

  if (bDigit - aDigit > 1) {
    return DIGITS[Math.floor((aDigit + bDigit) / 2)];
  }

  if (b !== null && b.length > 1) {
    return b[0];
  }

  return DIGITS[aDigit] + midpoint(a.slice(1), null);
}

export function keyBetween(a: string | null, b: string | null): string {
  if (a !== null && b !== null && a >= b) {
    throw new Error('keyBetween requires a < b');
  }

  if (a === null && b === null) {
    return 'n';
  }

  if (a === null) {
    if (b === DIGITS[0]) {
      throw new Error('order key space exhausted');
    }

    return midpoint('', b);
  }

  if (b === null) {
    return midpoint(a, null);
  }

  return midpoint(a, b);
}
