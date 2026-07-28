# Portfolio-Page

## GitHub Pages deployment

This repository is configured to deploy the static site from:

`Portfolio_Page/src/main/webapp`

### One-time setup in GitHub

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy-pages.yml` will publish the site on push to `main` (and can also be run manually).

After deployment, the site is available at:

`https://shubhamshinde228.github.io/Portfolio-Page/`