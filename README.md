# ravithapa.com

My portfolio site, built with [Astro](https://astro.build). Static pages, no
client-side JavaScript.

## Run it

Needs Node 26.

```
npm ci
npm run dev      # http://localhost:4321
npm run lint     # type check and formatting
npm run build    # static files in dist/
```

Name, links and the menu are in `src/site.ts`, pages in `src/pages/`, colours in
`src/styles/global.css`. Dark mode follows the system setting.
