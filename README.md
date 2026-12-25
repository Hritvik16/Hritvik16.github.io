# hritvik16.github.io

My portfolio site: [hritvik16.github.io](https://hritvik16.github.io). Plain HTML, CSS and JavaScript, with no build step.

## Update a project

Edit [`projects.json`](projects.json) and push to `main`. The cards and topic sections are built from it.

- `date`: when the project was made, such as `Nov 2026`.
- `category`: the section a project appears in. The menu links in `index.html` use its first word, such as `#games`.
- `featured`: `true` puts the project under Featured instead of its topic.
- `live_url` and `github_url`: use `null` if there isn't one.
- `live_label`: optional text for the demo link. The default is "Open demo".
- `report`: `true` if `live_url` is a report, so it doesn't get a "Live demo" badge.
- `report_url`: optional project report, shown as "Report" next to the demo link.
- `highlights` and `stack`: shown when a visitor opens "Details" on a card.
- `credit`: optional line for teammates.
- `image`: a 1200 × 675 WebP in `assets/`, ideally under 300 KB. Describe it in `image_alt`.

The island at the top of the page is drawn by [`hero.js`](hero.js). [`demos/`](demos) holds demos that don't have their own repo. [`reports/`](reports) holds project reports.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` directly won't work, because browsers block loading the JSON file that way.
