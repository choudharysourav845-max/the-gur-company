# The Gur Company API

The Express API is separate from the Vite frontend. Configure the environment locally before starting it:

1. Copy `backend/.env.example` to `backend/.env`.
2. Set `MONGODB_URI` to your MongoDB connection string.
3. Set `JWT_SECRET` to a randomly generated secret with at least 32 characters.
4. Set `CORS_ORIGINS` to the exact frontend origin(s), separated by commas.
   The defaults allow both `http://localhost:5173` and
   `http://127.0.0.1:5173`.
5. Set `VITE_API_BASE_URL` in the frontend root `.env.local` to this API's
   `/api` URL (for local development, `http://localhost:5000/api`).
6. Run `npm install` in `backend`, then `npm run dev`.

The API listens on port `5000` by default. Check
`http://localhost:5000/api/health` for its health response. Shipping is
calculated by the API from `SHIPPING_FEE_INR` and
`FREE_SHIPPING_THRESHOLD_INR`; the example values retain the existing
₹50-below-₹1,000 policy. Set these to the store's approved rates before
production. Checkout obtains the fee and threshold from the API, and the API
recalculates the final total when it creates each order quote.

Never commit `backend/.env` or send secrets in chat. Checkout orders are
created from the server catalog and require a signed-in customer. Configure
real product stock in the admin catalog before accepting orders; seeded
products start with zero stock. COD is available when the API and database are
configured.

Razorpay checkout is restricted to test-mode key IDs beginning with `rzp_test_`.
The key secret must remain in `backend/.env`; live keys are rejected. Payment
orders are only marked paid after the server verifies the signature and fetches
a captured payment from Razorpay. Coupon codes are disabled by default; to
enable one, configure both `CHECKOUT_COUPON_CODE` and
`CHECKOUT_COUPON_PERCENT` in the backend environment.
