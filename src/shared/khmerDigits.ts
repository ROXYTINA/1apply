const KHMER_DIGITS = "០១២៣៤៥៦៧៨៩";

export const toKhmerDigits = (value: number | string): string =>
  String(value).replace(/\d/g, (d) => KHMER_DIGITS[Number(d)] ?? d);
