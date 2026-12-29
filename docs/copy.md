# Portfolio copy

The bilingual copy lives in the Svelte sections and routes. The project descriptions come from projects/.

## Voice

- First person.
- Problem before technology.
- One sentence per idea.
- Metrics only where they add something.
- Every project uses the same fields. **The hard part** is optional: if there isn't a real one, leave it out.

## Pages

- Home introduces Christian and illustrates how an invoice becomes a record ready for approval.
- Profile covers experience, results and previous employers.
- Services lists six ways to help a business, each with examples.
- Work opens with a sample conversation about solar panels. Actual projects follow, with implementation details under each summary.
- Contact explains how to get in touch and what happens after the first conversation.

## Projects

One file per project in [`projects/`](projects/). Adding a project means adding a file. The site reads the folder at build time.

Frontmatter:

- `name`
- `order`: position on the Work page.
- `oneliner`: what it is and who it's for, in one sentence.
- `stack`: list of technologies. Shown in the expandable project details.
- `code`: repo URL, or `private`.
- `links`: optional list of `{ label, url }` (demo, workshop).
- `note`: optional caveat shown next to the links.
- `image`: optional screenshot path under `static/` (e.g. `/img/projects/rutero-resumen.png`).
- `image_alt`: alt text for `image`.

Body sections:

- `## Problem`: what hurt, in two sentences at most.
- `## What I built`: what it does, in first person.
- `## The hard part`: optional. Leave it out if there isn't a real one.
