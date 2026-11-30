# DROP

Streetwear clothing e-commerce storefront.

Published via Cursor Cloud.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Client-side cart (`localStorage`)
- Demo checkout (no real payments yet)

## Scripts

```bash
npm install
npm run dev
npm run build
```

## MVP routes

| Route | Purpose |
| --- | --- |
| `/` | Brand hero + featured drop |
| `/shop` | Catalogue + category filters |
| `/product/[slug]` | Product detail, size/color, add to bag |
| `/cart` | Bag |
| `/checkout` | Demo checkout |
| `/checkout/success` | Confirmation |

## Next phases

1. Stripe (or similar) real payments
2. Auth + order history
3. Admin product management
4. Inventory / variants in a database
