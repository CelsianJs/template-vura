# Working on this app

A [Vura](https://vura.io) 0.14 app: What Framework pages in `src/pages/`, API routes in
`src/api/`. The docs for agents are at https://vura.io/llms.txt. The rules of What's signals
and hooks are in `node_modules/what-framework/skills/what/SKILL.md`.

## Commands

Use pnpm, not npm: Vura installs from `pnpm-lock.yaml`.

| Command | What it does |
| --- | --- |
| `pnpm dev` | The app with reload, on http://127.0.0.1:3000 |
| `pnpm run typecheck` | Type errors, without a build |
| `pnpm test` | Builds the app, then runs `test/` on the result |
| `pnpm build` | Writes `dist/` |

## Rules that are easy to get wrong

- File names are addresses: `src/pages/blog/[slug].tsx` is `/blog/:slug`, `src/api/orders/[id].ts`
  is `/api/orders/:id` (`req.params.id`).
- Every page exports `page` with a `mode`. `static`: HTML when you build, no JavaScript.
  `client`: only in the browser. `hybrid`: HTML when you build, then live in the browser.
  `server`: HTML for each request, with data from an exported `loader`.
- `page` and `route` exports are literals: no variables, calls or spreads. `styles: [styles]`
  is the exception.
- Relative imports end in `.js`, also for `.ts` and `.tsx` files.
- A component runs once. Text that changes is a function: `{() => name()}`, not `{name()}`.
- Each page and API route is its own bundle, so they share no variables. Keep shared state in
  a database.
- Leave out WebSockets and `compute: { class: 'dedicated' }`: both need a server that stays
  on, and this app has none.
