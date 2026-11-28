# Technical decisions

- React with Vite, plain CSS, Markdown and YAML. No server or database.
- Content lives under content/{lessons,books,syllabus,bibliography,vocabulary,reflections}/. File names determine stable hash routes. Use zero-padded lesson and book numbers.
- Front matter requires title and status (draft or published); optional date (quoted ISO date), author, week, book and line references. Only published entries are displayed. Drafts remain public in the repository and may be included in the bundle: never store confidential reflections here.
- Use separate reflection entries with explicit author attribution. Do not publish AI-generated text as the author's reflection.
- Hash routes work on static hosting without rewrite rules; tradeoff: weaker per-page search indexing and no JavaScript-free reading. Consider static prerendering before the full archive is published.
- Preserve the master branch and existing MIT license. Decide educational content licensing separately before publication.
- System fonts, no tracking, no external assets. Accessibility testing is required before release.
