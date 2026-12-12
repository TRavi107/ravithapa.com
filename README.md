# ravithapa.com

My portfolio site, built with [Astro](https://astro.build). Static pages with a
little JavaScript for the terminal, pipeline demo and background.

## Run it

Needs Node 26.

```
npm ci
npm run dev      # http://localhost:4321
npm run lint     # type check and formatting
npm run build    # static files in dist/
```

## Docker

nginx, non-root, port 8080. Runs with a read-only filesystem, only `/tmp` is writable.

```
docker build -t ravithapa.com .
docker run --rm --read-only --tmpfs /tmp -p 8080:8080 ravithapa.com
```

`/healthz` is the health check. Security headers are in `nginx.conf`.

Every commit on main is scanned, pushed to `ghcr.io/travi107/ravithapa.com:<short sha>` and
signed. To check an image before running it:

```
cosign verify ghcr.io/travi107/ravithapa.com:<sha> \
  --certificate-identity https://github.com/TRavi107/ravithapa.com/.github/workflows/image.yml@refs/heads/main \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

## Where things are

Text, jobs and the menu are in `src/site.ts`, projects in `src/projects.ts`, pages in `src/pages/`, colours in
`src/styles/global.css`.
