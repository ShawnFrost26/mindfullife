# Articles Content Directory

`index.ts` stores the 10 editorial starter briefs from `docs/25-article-starters.md`
separately from all React components.

All entries remain `reviewStatus: "Draft"` with empty `body`, `references`, and
null `authorName` / `reviewedBy` / `reviewedAt` / `publishedAt` until clinically
reviewed and approved by the client.

To migrate to a headless CMS (such as Sanity or Storyblok) later, replace the
data source import inside `lib/articles.ts`.
