# AI Summit 2026 Recap

Single-page recap site for the Centercode AI Summit held on April 16, 2026, celebrating Centercode's 25th Anniversary. Captures key themes, insights, and highlights from six talks exploring the intersection of AI, product development, and human judgment.

**Live site:** https://tunr.github.io/ai-summit-recap/

## Project structure

```
index.html              Main site (inline CSS, no framework)
build-highlights.js     Parses markdown → injects HTML into index.html
02-highlights/          Markdown source files for each talk's highlights
```

## Editing highlights

Talk highlights are authored in markdown under `02-highlights/`. Each file maps to a `<ul class="highlights-list" data-src="...">` element in `index.html` via its filename.

To update content:

1. Edit the relevant markdown file in `02-highlights/`
2. Run `node build-highlights.js`
3. Commit the updated `index.html`
