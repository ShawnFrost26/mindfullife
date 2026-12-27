# Articles Content Directory

`index.ts` stores the 10 published educational articles grounded in
`docs/25-article-starters.md`, completely decoupled from React/UI components.

Each article includes structured `sections`, `takeaways`, `readerQuestion`,
`relatedService`, and real calculated reading time via
`calculateReadingTimeMinutes()` in `lib/articles.ts`.

To migrate to a headless CMS (such as Sanity or Storyblok) later, replace the
data source import inside `lib/articles.ts`.
