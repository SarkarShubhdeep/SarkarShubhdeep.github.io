# sarkarshubhdeep.github.io

Personal portfolio. Next.js (static export), Tailwind, shadcn/ui, GSAP.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # static site in ./out
```

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
The repo is named `SarkarShubhdeep.github.io`, so the site is served from the domain root (no basePath).

Content lives in `src/lib/site.ts`; screenshots in `public/work/`.
