# Contributing

## Development Setup

```bash
git clone https://github.com/SDK-E/crawler.git
cd crawler
pnpm install
```

## Commands

| Command         | Description                   |
| --------------- | ----------------------------- |
| `pnpm build`    | Compile TypeScript to `dist/` |
| `pnpm test`     | Run tests with Vitest         |
| `pnpm test:run` | Run tests once                |
| `pnpm lint`     | Lint and typecheck            |
| `pnpm format`   | Format with Prettier          |
| `pnpm verify`   | Run full verification gate    |

## PR Process

1. Create a branch from `main`
2. Make your changes
3. Run `pnpm verify` — it must pass
4. Open a PR with a clear description of what changed and why

## Commit Convention

Keep it simple. Use imperative mood ("add feature", not "added feature"). No strict format required.

## Code Style

- Strict TypeScript, no `any`
- ESM only (`.ts` extensions in imports)
- No comments unless the logic is non-obvious
