# hritvik16.github.io

My portfolio site: [hritvik16.github.io](https://hritvik16.github.io). Plain HTML, CSS and JavaScript, with no build step.

## Update a project

Edit [`projects.json`](projects.json) and push to `main`. Cards and category filters are built from it.

- `live_url`: use `null` if there is no demo.
- `image`: a 1200 × 675 WebP in `assets/`, ideally under 300 KB. Describe it in `image_alt`.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly won't work, because browsers block loading the JSON file that way.
