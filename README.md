<div align="center">

<a href="https://omergulcicek.com/en">
  <img src=".github/cover.webp" alt="The logo of Ömer Gülçiçek: a rose made of four curly brackets" width="800" />
</a>

# omergulcicek.com

My personal website: the products I build, what I write and the things I use.

[Website](https://omergulcicek.com/en) · [Türkçe](https://omergulcicek.com) · [Blog](https://omergulcicek.com/en/blog) · [Projects](https://omergulcicek.com/en/projects)

</div>

## Highlights

- **Static first:** pages are prerendered at build time. There is no database; posts are MDX files in this repo.
- **Drawn in code:** project covers, post icons and the forest in the footer are SVG, CSS and canvas. They hold still when reduced motion is on.
- **Two languages:** Turkish at `/` and English at `/en`, with typed messages.
- **Share cards from the page itself:** Open Graph images read their title and description from the page and are redrawn when the text changes.
- **Readable by machines:** RSS feeds, a sitemap, `llms.txt` and a Markdown version of every post.

## Tech stack

- **Framework:** [TanStack Start](https://tanstack.com/start), [React 19](https://react.dev) with React Compiler, [Vite](https://vite.dev)
- **UI:** [Tailwind CSS 4](https://tailwindcss.com), [Base UI](https://base-ui.com), [Lucide](https://lucide.dev)
- **Content:** [MDX](https://mdxjs.com), [Shiki](https://shiki.style)
- **Languages:** [Paraglide JS](https://inlang.com/m/gerre34r/library-inlang-paraglideJs)
- **Quality:** TypeScript, [Zod](https://zod.dev), [Vitest](https://vitest.dev), ESLint, Prettier
- **Hosting:** [Vercel](https://vercel.com)

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

| Command                       | What it does                                              |
| :---------------------------- | :-------------------------------------------------------- |
| `pnpm build`                  | Builds the site and prerenders its pages                  |
| `pnpm test`                   | Runs the tests                                            |
| `pnpm lint && pnpm typecheck` | Checks the code                                           |
| `pnpm share-cards`            | Redraws the Open Graph images that changed (needs Chrome) |

## Structure

```text
content/        posts and notes, one MDX file per language
public/         images and the generated share cards
scripts/        share cards, prerendered routes
src/
├── routes/     pages, feeds and other files the site serves
├── features/   blog, projects, books, films, uses…
├── components/ layout, shared and UI components
└── messages/   Turkish and English texts
```

Built with [ViraStack Start](https://virastack.com/start).

## License

[MIT](LICENSE) © Ömer Gülçiçek
