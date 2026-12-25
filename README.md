# hritvik16.github.io

My portfolio site: [hritvik16.github.io](https://hritvik16.github.io). Plain HTML, CSS and JavaScript, with no build step.

## Update a project

Edit [`projects.json`](projects.json) and push to `main`. Cards and category filters are built from it.

- `date`: when the project was made, such as `Nov 2026`.
- `category`: used for the filter buttons.
- `featured`: `true` shows the project as a large row at the top.
- `live_url` and `github_url`: use `null` if there isn't one.
- `live_label`: optional text for the demo link. The default is "Open demo".
- `report`: `true` if `live_url` is a report, so it doesn't get a "Live demo" badge.
- `report_url`: optional project report, shown as "Read the report" next to the demo link.
- `credit`: optional line for teammates.
- `image`: a 1200 × 675 WebP in `assets/`, ideally under 300 KB. Describe it in `image_alt`.

The island at the top of the page is drawn by [`hero.js`](hero.js). [`demos/`](demos) holds demos that don't have their own repo. [`reports/`](reports) holds project reports.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly won't work, because browsers block loading the JSON file that way.
