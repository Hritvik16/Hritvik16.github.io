const featured = document.getElementById("featured");
const filters = document.getElementById("filters");
const grid = document.getElementById("grid");
const status = document.getElementById("status");

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function link(text, href, project) {
  const a = el("a", { textContent: text, href });
  a.setAttribute("aria-label", `${text}: ${project.title}`);
  return a;
}

// A report is a live page, but not a demo.
const isDemo = (project) => Boolean(project.live_url) && !project.report;

function picture(project, eager) {
  const img = el("img", {
    loading: eager ? "eager" : "lazy",
    width: 1200,
    height: 675,
    alt: project.image_alt || "",
    src: project.image,
  });
  const href = project.live_url || project.report_url;
  if (!href) return el("div", { className: "shot" }, img);
  const a = el("a", { className: isDemo(project) ? "shot demo" : "shot", href }, img);
  const label = project.live_url ? project.live_label || "Open demo" : "Read the report";
  a.setAttribute("aria-label", `${label}: ${project.title}`);
  return a;
}

function card(project, eager = false) {
  const body = el("div", { className: "body" },
    el("p", { className: "date", textContent: project.date }),
    el("h3", { textContent: project.title }),
    el("p", { className: "tagline", textContent: project.tagline }));
  if (project.credit) body.append(el("p", { className: "credit", textContent: project.credit }));
  body.append(
    el("ul", { className: "highlights" }, ...project.highlights.map((text) => el("li", { textContent: text }))),
    el("p", { className: "stack", textContent: project.stack.join(", ") }));

  const links = el("div", { className: "links" });
  if (project.live_url) links.append(link(project.live_label || "Open demo", project.live_url, project));
  if (project.report_url) links.append(link("Read the report", project.report_url, project));
  if (project.github_url) links.append(link("View code", project.github_url, project));
  if (links.children.length) body.append(links);
  return el("article", {}, picture(project, eager), body);
}

const LIVE = "Live demos";

function show(projects, filter) {
  const visible = projects.filter((p) => filter === "All" || (filter === LIVE ? isDemo(p) : p.category === filter));
  grid.replaceChildren(...visible.map((p) => card(p)));
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.textContent === filter));
  }
  status.textContent = `Showing ${visible.length} of ${projects.length} projects`;
}

async function start() {
  try {
    const response = await fetch("projects.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const projects = await response.json();
    featured.append(...projects.filter((p) => p.featured).map((p, i) => card(p, i === 0)));
    const rest = projects.filter((p) => !p.featured);
    for (const filter of ["All", LIVE, ...new Set(rest.map((p) => p.category))]) {
      filters.append(el("button", {
        type: "button",
        textContent: filter,
        onclick: () => show(rest, filter),
      }));
    }
    show(rest, "All");
  } catch (error) {
    console.error(error);
    grid.append(el("p", {}, "The project list didn't load. You can see the projects on ",
      el("a", { href: "https://github.com/Hritvik16", textContent: "GitHub" }), "."));
  }
}

start();
