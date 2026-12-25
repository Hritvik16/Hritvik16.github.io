const featured = document.getElementById("featured");
const groups = document.getElementById("groups");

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

// Each card shows a picture, one sentence and its links. The rest is folded away.
function card(project, eager = false) {
  const img = el("img", {
    loading: eager ? "eager" : "lazy", width: 1200, height: 675,
    alt: project.image_alt || "", src: project.image,
  });
  const isDemo = Boolean(project.live_url) && !project.report;
  const primary = project.live_url || project.report_url;
  const shot = el("a", { className: isDemo ? "shot demo" : "shot", href: primary }, img);
  const primaryLabel = project.live_url ? project.live_label || "Open demo" : "Report";
  shot.setAttribute("aria-label", `${primaryLabel}: ${project.title}`);

  const links = el("div", { className: "links" });
  if (project.live_url) links.append(link(primaryLabel, project.live_url, project));
  if (project.report_url) links.append(link("Report", project.report_url, project));
  if (project.github_url) links.append(link("Code", project.github_url, project));

  const details = el("details", {},
    el("summary", { textContent: "Details" }),
    el("ul", {}, ...project.highlights.map((text) => el("li", { textContent: text }))),
    el("p", { textContent: `Built with ${project.stack.join(", ")}.` }));
  if (project.credit) details.append(el("p", { textContent: project.credit }));
  details.firstChild.setAttribute("aria-label", `Details: ${project.title}`);

  return el("article", {}, shot,
    el("h3", { textContent: project.title }),
    el("p", { className: "date", textContent: project.date }),
    el("p", { className: "tagline", textContent: project.tagline }),
    links, details);
}

const slug = (category) => category.toLowerCase().split(" ")[0];

async function start() {
  try {
    const response = await fetch("projects.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const projects = await response.json();
    featured.append(...projects.filter((p) => p.featured).map((p, i) => card(p, i < 2)));
    const rest = projects.filter((p) => !p.featured);
    for (const category of new Set(rest.map((p) => p.category))) {
      const heading = el("h2", { textContent: category, id: `${slug(category)}-title` });
      const section = el("section", { className: "wrap", id: slug(category) }, heading,
        el("div", { className: "grid" }, ...rest.filter((p) => p.category === category).map((p) => card(p))));
      section.setAttribute("aria-labelledby", heading.id);
      groups.append(section);
    }
    // The sections arrive after load, so honour links such as /#ai here.
    if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch (error) {
    console.error(error);
    groups.append(el("p", { className: "wrap" }, "The project list didn't load. You can see the projects on ",
      el("a", { href: "https://github.com/Hritvik16", textContent: "GitHub" }), "."));
  }
}

start();
