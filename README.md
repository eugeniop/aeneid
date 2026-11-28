# ANNVS VERGILIANVS — MMXXVII

A year with Virgil, beginning January 4, 2027.

## Development
Use Node 22 (22.12 or newer).

```sh
npm install
npm run dev
npm run build
npm run preview
```

Commit the generated package-lock.json and switch CI to npm ci before release. Configure Settings → Pages → Source → GitHub Actions; retain the custom domain aeneid.eugeniopace.org. Enable HTTPS after the certificate is ready.

See [architecture](docs/architecture.md) and [project charter](AGENTS.md). Educational content belongs in content/; presentation in src/.
