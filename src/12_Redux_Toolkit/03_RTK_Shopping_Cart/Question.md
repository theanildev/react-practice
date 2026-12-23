# Redux Toolkit Shopping Cart

**Topic:** 12_Redux_Toolkit
**Difficulty:** Intermediate
**Concepts:** cartSlice, Coupons, Tax Calculation, Derived Order Summary, configureStore

## Problem Statement
Create a Redux Toolkit shopping cart (`cartSlice.js` and `store.js`) featuring a product catalog, quantity controls, coupon codes (`SAVE10`, `REACT20`), tax calculation, and an order summary.

## Requirements
- Create `cartSlice.js` managing `items`, `appliedCoupon`, and `couponError`.
- Support actions: `addItem`, `incrementQty`, `decrementQty`, `removeItem`, `applyCoupon`, `removeCoupon`, and `clearCart`.
- Validate coupon codes case-insensitively: `SAVE10` gives **10% off** and `REACT20` gives **20% off**.
- Compute `subtotal`, `discount`, `tax` (8% of discounted subtotal), and `grandTotal` dynamically in the summary.
- Wrap everything in `<Provider store={store}>` with an isolated store factory.

## Sample Input / Expected Output
| Cart State | Coupon | Discount | Tax (8%) | Total |
| --- | --- | --- | --- | --- |
| 1× Studio Headphones (\$120) | None | \$0.00 | \$9.60 | \$129.60 |
| 1× Studio Headphones (\$120) | `SAVE10` | −\$12.00 | \$8.64 | \$116.64 |
| 1× Studio Headphones (\$120) | `REACT20` | −\$24.00 | \$7.68 | \$103.68 |

## Key Concepts Explained
- **Single Source of Truth for Pricing**: Storing only raw cart items and the active coupon code prevents stale totals after quantity changes.
- **Validation inside Reducers**: Validating coupon codes in `applyCoupon` keeps business rules centralized and easy to test.
- **Tax After Discount**: Applying tax to `subtotal - discount` accurately mirrors standard e-commerce checkout math.
