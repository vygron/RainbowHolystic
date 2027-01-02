# Rainbow Holystic website

The landing page of Rainbow Holystic Foundation, with its cart and customer accounts. Next.js (App Router), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # types and lint
npm run build
```

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/app/` | Pages: the landing page, `cart`, `account`, `login`, `signup`, and `auth` for Google login |
| `src/components/home/` | Sections of the landing page |
| `src/components/layout/` | Header, menu, footer |
| `src/components/products/` | Buy buttons, courses and book covers |
| `src/components/account/`, `cart/` | Cart and customer account |
| `src/components/ui/` | Small shared parts |
| `src/lib/content.ts` | The page's own wording |
| `src/lib/products.ts` | Joins that wording with the shop's products and prices |
| `src/lib/shop/` | Talks to the checkout project |
| `src/assets/` | Pictures |

Prices, product texts, preview links and testimonials are changed in the shop admin, not here.

## Product and policy pages

- `/products/<name>`: one page for each product on sale, from `getProductPages()` in `src/lib/products.ts`. Don't change an address once it is shared.
- `/policies/<name>`: written and published in the shop admin. The footer links to the published ones.

## Search engines and link previews

- `src/app/opengraph-image.jpg` is the picture shown when a link is shared on WhatsApp or Facebook (1200 × 630). Replace the file to change it.
- `src/app/sitemap.ts` lists the pages for Google, `src/app/robots.ts` points to it. Cart, login and account pages are kept out of search.
- `src/lib/site-url.ts` holds the public address. On Vercel it follows your own domain by itself.

## Shop connection

Products, prices, testimonials and customer accounts come from checkout-api (`API_URL`). The cart opens the checkout website at `CHECKOUT_URL` (see `.env.example`).
On your own computer, start checkout-api (port 3003) and the checkout website (port 3001), then this site (port 3000).

- Buy buttons open `/cart?add=ID` in a cart tab. The cart is the only way into the checkout.
- If the shop can't be reached, a live site keeps its last good page.
- If `CHECKOUT_URL` is not set, the cart opens a message to us.
- `SHOP_API_KEY` must be the same here and in checkout-api.

## Shared with the Siddhi Buddhi website

Both websites use the same cart and account. These files are identical in both projects, so change them in both:

- `src/lib/shop/` (except `config.ts`), `src/components/account/`, `src/components/cart/cart-view.tsx`, `src/components/cart/cart-offers.tsx`, `src/components/policies/`, `src/components/ui/structured-data.tsx`
- `src/app/account/`, `src/app/auth/`, `src/app/cart/`, `src/app/login/`, `src/app/signup/`, `src/app/forgot-password/`, `src/app/reset-password/`, `src/app/policies/`
- `src/styles/shop.css`. Each website sets its own colours for it at the end of `globals.css`.
