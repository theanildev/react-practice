// Helper utilities for DEMO / TEST payment card formatting only.
// Never use real credit card numbers in learning demos.

export function onlyDigits(value) {
  return value.replace(/\D/g, '');
}

export function formatCardNumber(raw) {
  const digits = onlyDigits(raw).slice(0, 16);
  const groups = digits.match(/.{1,4}/g);
  return groups ? groups.join(' ') : '';
}

export function formatExpiry(raw) {
  const digits = onlyDigits(raw).slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function isValidExpiry(formatted) {
  if (!/^\d{2}\/\d{2}$/.test(formatted)) return false;
  const [mmStr] = formatted.split('/');
  const month = Number(mmStr);
  return month >= 1 && month <= 12;
}

export function detectTestNetwork(raw) {
  const digits = onlyDigits(raw);
  if (!digits) return 'Unknown';
  if (digits.startsWith('4')) return 'Visa (Test Pattern)';
  if (/^5[1-5]/.test(digits)) return 'Mastercard (Test Pattern)';
  if (/^3[47]/.test(digits)) return 'Amex (Test Pattern)';
  return 'Generic Demo Card';
}

/**
 * Luhn checksum algorithm:
 * 1. Walk digits from right to left.
 * 2. Double every second digit; if > 9, subtract 9.
 * 3. Valid when total sum is divisible by 10.
 */
export function passesLuhn(raw) {
  const digits = onlyDigits(raw);
  if (digits.length < 13) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let num = Number(digits[i]);
    if (shouldDouble) {
      num *= 2;
      if (num > 9) num -= 9;
    }
    sum += num;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}
