# Credit Card Input Formatter

**Topic:** 08_Forms_Validation
**Difficulty:** Advanced
**Concepts:** Input masking/formatting, regex sanitization, Luhn checksum algorithm, card network detection

## Problem Statement
Format demo payment card inputs with 4-digit spacing, MM/YY expiry masking, CVV filtering, and Luhn algorithm validation (using test/fake card numbers only).

## Requirements
- Clearly label the UI **Test / Fake Cards Only** — never enter real card details.
- Strip non-digit characters and format the card number in groups of 4 digits (max 16 digits).
- Format expiry date automatically as `MM/YY` and check month bounds (`01`–`12`).
- Restrict CVV to 3–4 digits.
- Implement the **Luhn algorithm** helper in `cardUtils.js` to validate the formatted test number.
- Provide quick-fill buttons with publicly known fake test card numbers.

## Sample Input / Expected Output
- **Input:** `4242424242424242` (fake test number)
- **Output:** Formatted as `4242 4242 4242 4242`, detected as `Visa (Test)`, Luhn check `PASS`.
- **Input:** `4242424242424241`
- **Output:** Luhn check `FAIL`.

## Key Concepts Explained
- **Sanitize then format:** Always strip non-digits (`value.replace(/\D/g, '')`) before slicing and inserting spaces or slashes.
- **Luhn algorithm:** Doubles every second digit from the right (subtracting 9 if > 9), sums all digits, and checks `sum % 10 === 0`.
- **Test-only safety:** Real applications delegate card capture to PCI-compliant hosted fields rather than storing raw numbers in React state.
