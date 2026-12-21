# Waystone

Waystone is an unofficial Path of Exile and Path of Exile 2 campaign tracker built with Next.js, React, and CSS. The first milestone establishes a static Next.js app.

## Local development

Use Node.js 24 LTS. On Windows with WSL, keep the checkout in the Ubuntu filesystem and open it from the project directory with `code .`.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Production build

```sh
npm run build
```

Next.js writes the deployable static files to `out/`.
