/**
 * Mongolian ordinal suffix for a number written in digits: «3 дугаар анги»,
 * «4 дүгээр анги», «12 дугаар сар». The suffix follows the vowel of the last
 * spoken word: нэг, дөрөв, ес, дөч, ерэн take «дүгээр»; the rest «дугаар».
 */
export function ordinalSuffix(n: number) {
  const last = n % 10;
  if (last === 1 || last === 4 || last === 9) return "дүгээр";
  if (last === 0) {
    const tens = Math.floor(n / 10) % 10;
    if (tens === 4 || tens === 9) return "дүгээр";
  }
  return "дугаар";
}

/** «12 дугаар» */
export function ordinal(n: number) {
  return `${n} ${ordinalSuffix(n)}`;
}

/**
 * A range takes the suffix of its last number: «3–4 дүгээр анги»,
 * «11–12 дугаар анги». One grade is just «2 дугаар анги».
 */
export function ordinalRange(from: number, to: number) {
  return from === to ? ordinal(to) : `${from}–${to} ${ordinalSuffix(to)}`;
}
