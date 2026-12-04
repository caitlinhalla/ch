# GitHub Actions

- `ci.yml` runs lint and the Playwright + axe accessibility tests on every pull request.
- `deploy.yml` runs on every merge to `main`: it reruns `ci.yml`, builds the site, and publishes `dist/` to GitHub Pages. It can also be run by hand from the Actions tab.

`main` is protected, so changes only reach it through a pull request.

## One-time GitHub Pages setup

These settings need the repository owner:

1. **Settings → Pages → Build and deployment → Source:** GitHub Actions.
2. **Settings → Pages → Custom domain:** `caitlinhalla.com`, then tick **Enforce HTTPS** once GitHub has issued the certificate.
3. **DNS at the registrar (Namecheap):**

   | Type | Host | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `caitlinhalla.github.io.` |

No secrets are needed: the workflow publishes with GitHub's built-in OIDC token.

## Deep links

GitHub Pages can't rewrite unknown paths to `index.html`, so the workflow copies it to `404.html`. A visitor who opens `/speaking` directly gets the app, and React Router renders the page. The response status is 404, which search engines may notice. A prerender step would fix that if it matters.
