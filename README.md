# Website Builder

## Deploy on Render

This repository includes a Render Blueprint in `render.yaml` for the Express API and Vite frontend.

1. Push the repository to GitHub or another Git provider supported by Render.
2. In Render, choose **New → Blueprint**, connect the repository, and apply the blueprint.
3. Enter the environment variable values requested by Render:
   - **API service:** `MONGODB_URL`, `JWT_SECRET`, `OPENROUTER_API_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `FRONTEND_URL`.
   - **Frontend static site:** `VITE_SERVER_URL` and `VITE_FIREBASE_API_KEY`.
4. Set `FRONTEND_URL` to the deployed frontend's full origin (for example, `https://websitebuilder-client.onrender.com`, with no trailing slash). Set `VITE_SERVER_URL` to the deployed API's full origin (for example, `https://websitebuilder-api.onrender.com`).
5. Add the deployed API URL plus `/api/stripe/webhook` as the webhook endpoint in Stripe, and configure the webhook signing secret as `STRIPE_WEBHOOK_SECRET`.

The API health check is available at `/health`. The frontend rewrite sends client-side routes back to `index.html`.
