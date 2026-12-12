# velluno-ui

Customer-facing web shop for Velluno. Currently a landing page.
Built with React, Vite (JavaScript) and Tailwind CSS. Served by nginx in production.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # output in dist/
```

## Container image

The multi-stage [Dockerfile](Dockerfile) builds the app with Node and serves `dist/` with
`nginxinc/nginx-unprivileged` on port 8080 ([nginx.conf](nginx.conf)):

- SPA fallback to `index.html`
- `/healthz` endpoint for probes
- long-lived caching for hashed `/assets/*`, `no-cache` for `index.html`

```bash
docker build -t velluno-ui:local .
docker run --rm --read-only --tmpfs /tmp -p 8080:8080 velluno-ui:local

# release (cluster nodes are amd64)
docker buildx build --platform linux/amd64 -t docker.io/lazycomputing/velluno-ui:<version> --push .
```

## Deploy to Kubernetes

The Helm chart is in [helm/velluno-ui](helm/velluno-ui). Defaults target the `solobit` cluster:
namespace `vl`, ingress class `nginx`, host `velluno.solobit.nl` (TLS handled by Cloudflare).

```bash
helm upgrade --install velluno-ui ./helm/velluno-ui \
  -n vl --kube-context solobit --set image.tag=<version>
```

If `image.tag` isn't set, the chart's `appVersion` is used. Useful values:
`replicaCount`, `ingress.hosts`, `resources`, `autoscaling.enabled`.
