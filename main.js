const filters = document.getElementById("filters");
const grid = document.getElementById("grid");
const status = document.getElementById("status");

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function list(className, items) {
  return el("ul", { className }, ...items.map((text) => el("li", { textContent: text })));
}

function link(text, href, project, className = "") {
  const a = el("a", { textContent: text, href, className });
  a.setAttribute("aria-label", `${text}: ${project.title}`);
  return a;
}

function card(project, index) {
  const links = el("div", { className: "links" });
  if (project.live_url) links.append(link("Live Demo", project.live_url, project, "live"));
  links.append(link("GitHub Repo", project.github_url, project));

  const article = el("article", { className: "card" });
  if (project.image) {
    article.append(el("img", {
      loading: index < 3 ? "eager" : "lazy",
      width: 1200,
      height: 675,
      alt: project.image_alt || "",
      src: project.image,
    }));
  }
  article.append(el("div", { className: "body" },
    el("p", { className: "category", textContent: project.category }),
    el("h3", { textContent: project.title }),
    el("p", { className: "tagline", textContent: project.tagline }),
    list("highlights", project.highlights),
    list("stack", project.stack),
    links,
  ));
  return article;
}

function show(projects, category) {
  const visible = projects.filter((p) => category === "All" || p.category === category);
  grid.replaceChildren(...visible.map(card));
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.textContent === category));
  }
  status.textContent = `Showing ${visible.length} of ${projects.length} projects`;
}

async function start() {
  try {
    const response = await fetch("projects.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const projects = await response.json();
    for (const category of ["All", ...new Set(projects.map((p) => p.category))]) {
      filters.append(el("button", {
        type: "button",
        textContent: category,
        onclick: () => show(projects, category),
      }));
    }
    show(projects, "All");
  } catch (error) {
    console.error(error);
    grid.append(el("p", {}, "The project list didn't load. You can see the projects on ",
      el("a", { href: "https://github.com/Hritvik16", textContent: "GitHub" }), "."));
  }
}

start();
