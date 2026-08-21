# Deploying to Cloudflare Pages — eclipse.bgbutler.com

This app is a static Vite build (output in `dist/`) deployed as a **Cloudflare Pages**
project named `eclipse-automa`. `wrangler.jsonc` already points Pages at `dist/`.

**Status: live.** The project, first production deploy, and custom domain are set up on
the `Amaust82@gmail.com` account:

- Production: <https://eclipse-automa.pages.dev>
- Custom domain: <https://eclipse.bgbutler.com> (proxied `CNAME → eclipse-automa.pages.dev`)

To ship an update, just run `npm run deploy` (steps 1–4 below are the one-time setup that's
already done).

> These steps need Cloudflare account access and can't be run from a non-interactive
> agent session — run them yourself in a normal terminal (they take ~2 minutes total).

## 1. Authenticate

```bash
npm run cf:login      # opens a browser for OAuth; approve access
npm run cf:whoami     # confirm you're logged into the right account
```

(CI alternative: set `CLOUDFLARE_API_TOKEN` with a token scoped to *Pages: Edit*
instead of `wrangler login`.)

## 2. Create the Pages project (one time)

```bash
npx wrangler pages project create eclipse-automa --production-branch main
```

## 3. Build and deploy

```bash
npm run deploy        # runs: vite build && wrangler pages deploy
```

The first deploy prints the live URL: `https://eclipse-automa.pages.dev`.
Re-run `npm run deploy` any time to ship an update.

## 4. Attach the custom domain `eclipse.bgbutler.com`

**Prerequisite:** the `bgbutler.com` zone must be on this same Cloudflare account.
If it is, Cloudflare creates the required DNS record for you automatically.

Dashboard route (recommended — most reliable for Pages domains):

1. Cloudflare dashboard → **Workers & Pages** → **eclipse-automa** → **Custom domains**.
2. **Set up a custom domain** → enter `eclipse.bgbutler.com` → **Continue** → **Activate**.
3. Cloudflare adds a `CNAME eclipse → eclipse-automa.pages.dev` (proxied) in the
   `bgbutler.com` zone and provisions the TLS cert. Live in a minute or two.

If `bgbutler.com` is **not** on this Cloudflare account, instead add this record at
your DNS host and then complete the domain activation in the dashboard:

```
Type:  CNAME
Name:  eclipse
Value: eclipse-automa.pages.dev
```

## Notes

- No SPA redirect rule is needed — the app is a single `index.html` with in-memory tab
  state (no client-side router / deep links).
- `dist/` is git-ignored; the build is produced fresh on each deploy.
