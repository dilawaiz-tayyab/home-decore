# KINFOLK – Home Decor

A static, responsive home decor storefront built with **React 19**, **Vite**, **HTML5**, **CSS3** (separate modular stylesheets, no Tailwind or Bootstrap), and **JavaScript (ES6+)**, ready for **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Output is generated inside `dist/` with relative asset paths (`base: './'` in `vite.config.js`), so the site works seamlessly from any GitHub Pages repository subdirectory.

## GitHub Pages Deployment

1. Push this project to a GitHub repository (for example, `kinfolk-home-decor`) on the `main` branch.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow at `.github/workflows/deploy.yml` will automatically build `dist/` and publish the site on every push to `main`.
