(function () {
  var data = window.PORTFOLIO || {};
  var projects = data.projects || [];
  var skills = data.skills || [];
  var root = document.documentElement;

  // Theme: follow the system until the visitor picks one.
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved) root.dataset.theme = saved;
  document.querySelector(".theme").addEventListener("click", function () {
    var dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function link(label, href, cls) {
    var a = el("a", cls, label + " ↗");
    a.href = href; a.target = "_blank"; a.rel = "noopener";
    return a;
  }

  var name = data.name || "Portfolio";
  var values = {
    name: name,
    role: data.role || "",
    intro: data.intro || "",
    year: String(new Date().getFullYear()),
    initials: name.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase(),
    count: projects.length ? projects.length + (projects.length === 1 ? " project" : " projects") : "",
  };
  document.querySelectorAll("[data-bind]").forEach(function (n) { n.textContent = values[n.dataset.bind]; });
  document.querySelectorAll("[data-href]").forEach(function (n) { n.href = data[n.dataset.href] || "#"; });
  document.querySelectorAll('[data-if="skills"]').forEach(function (n) { n.hidden = !skills.length; });
  document.title = name + " · Portfolio";

  var list = document.getElementById("projects");
  if (!projects.length) list.appendChild(el("p", "empty", "Projects are on their way."));
  projects.forEach(function (p, i) {
    var card = el("article", "project" + (p.image ? "" : " no-image"));
    if (p.image) {
      var fig = el("figure", "shot");
      var img = el("img");
      img.src = p.image; img.alt = "Screenshot of " + p.title; img.loading = "lazy";
      fig.appendChild(img);
      card.appendChild(fig);
    }
    var body = el("div", "body");
    var meta = el("p", "eyebrow", String(i + 1).padStart(2, "0") + (p.year ? " · " + p.year : ""));
    if (p.status) meta.appendChild(el("span", "status", p.status));
    body.appendChild(meta);
    body.appendChild(el("h3", null, p.title));
    if (p.summary) body.appendChild(el("p", "summary", p.summary));
    if (p.highlights && p.highlights.length) {
      var ul = el("ul", "highlights");
      p.highlights.forEach(function (h) { ul.appendChild(el("li", null, h)); });
      body.appendChild(ul);
    }
    if (p.tags && p.tags.length) {
      var tags = el("ul", "tags");
      p.tags.forEach(function (t) { tags.appendChild(el("li", null, t)); });
      body.appendChild(tags);
    }
    var links = el("div", "actions");
    if (p.live) links.appendChild(link("Visit site", p.live, "btn solid"));
    if (p.repo) links.appendChild(link("Source", p.repo, "btn"));
    if (links.children.length) body.appendChild(links);
    card.appendChild(body);
    list.appendChild(card);
  });

  var sk = document.getElementById("skills");
  skills.forEach(function (s) { sk.appendChild(el("li", null, s)); });
})();
