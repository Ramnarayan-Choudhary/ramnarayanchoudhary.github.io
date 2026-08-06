# Deployment guide

The portfolio is a static Astro site deployed to GitHub Pages by GitHub Actions.

## First-time repository setup

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

This setting replaces the legacy branch-root deployment. The workflow in `.github/workflows/deploy.yml` publishes the generated `dist/` directory.

## Release checklist

Run locally before merging or pushing to `main`:

```bash
npm ci
npm run check
npm run build
```

Then verify:

- primary navigation and project links
- CV opens and downloads correctly
- desktop and mobile layouts
- page titles, descriptions, canonical URLs, and social preview image
- no draft, demo, or localhost links in the production build

## Deploy

A push to `main` triggers the deployment workflow. GitHub exposes the deployment status under **Actions** and the environment URL under **Deployments**.

Manual deployment is also available through **Actions → Deploy portfolio to GitHub Pages → Run workflow**.

## Rollback

Revert the problematic commit on `main` and push the revert. The same workflow will rebuild and replace the deployed artifact. Git history remains the source of truth; do not edit generated files in `dist/`.
