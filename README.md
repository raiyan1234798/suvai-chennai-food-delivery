# Suvai — Chennai Food Delivery Ecosystem (Demo)

Next-generation multi-vendor food delivery demo for Chennai, built as a deployable static web app. Plain HTML/CSS/JS, no build step.

## Run
Open `index.html` or serve the folder: `python3 -m http.server 8000`

## Demo roles (one-tap switcher in app)
| Role | Route | Demo login | Password |
|---|---|---|---|
| Customer | `#/customer` | customer@demo.in | demo123 |
| Restaurant | `#/restaurant` | restaurant@demo.in | demo123 |
| Delivery rider | `#/delivery` | rider@demo.in | demo123 |
| Super Admin | `#/admin` | admin@demo.in | demo123 |

Use the **Demo Roles** bar for one-tap switching, or **▶ Guided Tour** for a step-by-step walkthrough of one order across all four portals (auto role-switching, restart anytime).

## How it works
- **Shared simulated backend:** one state store in `localStorage` (`suvai-db-v1`), seeded with 12 Chennai restaurants, 72 menu items, 25 customers, 8 riders, 30 historical orders, coupons, campaigns, reviews and a finance ledger. All portals read/write the same state; `storage` event syncs open tabs.
- **E2E flow:** customer orders (transparent bill, coupon, simulated UPI/card/COD) → restaurant accepts/prepares/ready → admin assigns rider (or rider accepts) → pickup → OTP delivery → loyalty points, restaurant settlement, rider earnings and admin analytics update.
- **Acquisition/retention:** referral codes + WhatsApp share, first-order/locality/campaign offers, abandoned-cart coupon prompts, loyalty points, membership tiers, reorder, wishlist, ratings.
- **Finance:** ledger separates customer collections, platform commission, restaurant settlement and rider earnings.

## Honesty notes
Demo only: simulated payments/delivery/OTP, demo restaurants/ratings/reviews, no real money or food. Production would need real auth/OTP, payment gateway (Razorpay/Cashfree), maps, FSSAI/GST verification, and a server backend (e.g. NestJS + PostgreSQL + Redis) replacing the localStorage store.

## Credits
Food photography: Unsplash (downloaded, `assets/food/`). Brand "Suvai" (Tamil: taste) is original to this demo.
