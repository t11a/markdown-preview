# Cloudflare Pages Deployment Instructions

Your current Cloudflare configuration is set up for Server-Side Rendering (SSR) using `next-on-pages`, but your application is built as a Static Single Page Application (SPA).

**You must change the Build Configuration in Cloudflare Pages to the following:**

1.  Go to **Settings** > **Builds & deployments**.
2.  Click **Edit configuration**.
3.  Change the settings to:

| Setting                    | Value           |
| :------------------------- | :-------------- |
| **Framework preset**       | `None`          |
| **Build command**          | `npm run build` |
| **Build output directory** | `out`           |

> **Note**: Do **NOT** use `npx @cloudflare/next-on-pages@1`. That command is for dynamic server-side apps. Since we are building a static SPA, we just need the standard `npm run build`.

4.  Click **Save**.
5.  Go to the **Deployments** tab and **Retry deployment** (or push a new commit).
