# Rainbow Holystic

The landing page. Its buttons save journeys in the customer's cart, and the cart opens the shared checkout. Login, cart,
account and checkout all come from `checkout-api` through `src/lib/shop.ts`, which is the same file in `siddhi-buddhi/lib`. They need the
settings in `.env.example`. On your own computer, start `checkout-api` and `checkout-siddhi` as well.

    npm install
    npm run dev      # http://localhost:3000

Prices charged are set in the shop's admin. The prices written on this page are only text, so change both.
