# My Vura app

A small full-stack app built with [Vura](https://vura.io): a plain HTML page, a page that
runs in the browser, and the API route it talks to.

## Run it

You need Node.js 22 or newer and [pnpm](https://pnpm.io/installation).

```sh
pnpm install
pnpm dev
```

Open the address it prints. The page reloads when you save a file.

| File | Address |
| --- | --- |
| `src/pages/index.tsx` | `/` |
| `src/pages/hello.tsx` | `/hello` |
| `src/api/hello.ts` | `/api/hello` |

A new file is a new address: `src/pages/about.tsx` answers at `/about`. The header and footer
are in `src/pages/_layout.tsx`, the styles in `src/styles.ts`.

`pnpm run typecheck` checks the types. `pnpm test` builds the app and tests the result.

Add packages with `pnpm add`, not with npm. Vura installs from `pnpm-lock.yaml` and stops the
build when that file is out of date.

## Deploy it on Vura

**You made this app with New project on [app.vura.io](https://app.vura.io).** It is connected
to Vura already. A push to `main` goes live, and a push to any other branch gets its own
preview address.

**You copied it yourself.** Deploy from your computer, with a token from
[your settings](https://app.vura.io/settings#tokens):

```sh
npx vura-platform@latest login
pnpm build
npx vura-platform@latest deploy --team your-team   # a preview
npx vura-platform@latest deploy --prod             # live
```

The pages are served as files and the API route runs as a function when it is called, so
this app needs no server of its own.

## Learn more

- [Vura, step by step](https://vura.io/ladder/1-static/): static pages, server pages, API routes, tasks
- [Page modes](https://vura.io/reference/page-modes/): what runs when you build, on request and in the browser
- [What Framework](https://whatfw.com/docs/), which renders the pages
