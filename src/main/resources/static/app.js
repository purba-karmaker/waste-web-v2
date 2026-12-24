const $ = (s) => document.querySelector(s);
const form = $("#entry"),
  fields = form.elements;
const escapeText = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const storageKey = "wasteWeb.v1";
let posts = JSON.parse(localStorage.getItem(storageKey) || "[]");
let current;
const fmt = (n) => Number(n.toFixed(3));
for (const name of Object.keys(materials))
  fields.category.add(new Option(name));
$(".chips")
  .querySelectorAll("button")
  .forEach((button, i) => {
    button.onclick = () => {
      fields.description.value = samples[i].description;
      fields.category.value = samples[i].category;
      fields.kg.value = samples[i].kg;
      fields.zip.value = samples[i].zip;
      fields.description.focus();
    };
  });
$("#help").onclick = () => $("dialog").showModal();
async function getJSON(url, options = {}) {
  const r = await fetch(url, {
    signal: AbortSignal.timeout(16000),
    ...options,
  });
  if (!r.ok) throw Error("Request failed");
  return r.json();
}
getJSON("/api/health")
  .then((h) => {
    $("#mode").textContent = h.groqConfigured
      ? "Groq key detected · Connection checked on submission · Item details go to Groq. ZIP lookup via Zippopotam.us."
      : "Built-in guide · ZIP lookup via Zippopotam.us";
  })
  .catch(() => ($("#mode").textContent = "Local guide · Server offline"));
async function lookup(zip) {
  try {
    const data = await getJSON("https://api.zippopotam.us/us/" + zip, {
      signal: AbortSignal.timeout(4000),
    });
    const city = data.places[0];
    return city["place name"] + ", " + city["state abbreviation"] + " " + zip;
  } catch {
    return zip + " (city lookup unavailable)";
  }
}
form.onsubmit = async (event) => {
  event.preventDefault();
  const description = fields.description.value.trim();
  if (!description) return fields.description.focus();
  const item = {
    description,
    category: fields.category.value,
    kg: Number(fields.kg.value),
  };
  const zip = fields.zip.value;
  const button = $("#submit"),
    label = button.textContent;
  button.disabled = true;
  button.textContent = "Finding reuse ideas…";
  const [place, analysis] = await Promise.all([
    lookup(zip),
    getJSON("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    }).catch(() => ({ source: "Server unavailable", ideas: [] })),
  ]);
  button.disabled = false;
  button.textContent = label;
  if (location.hash && location.hash !== "#home") return;
  current = { ...item, zip, id: crypto.randomUUID() };
  const guide = materials[item.category];
  const matches = directory.filter(
    (m) => m.zip === zip && m.accepts.includes(item.category),
  );
  const ideas = analysis.ideas.length
    ? analysis.ideas
    : localGuide(item, guide);
  const query = encodeURIComponent(guide[4] + " near " + zip);
  $("#results").innerHTML = `
   <a href="#home">← Edit item</a><h1>${escapeText(description)}</h1>
   <p>${item.kg} kg · ${item.category} · ${escapeText(place)}</p>
   <article><small>${analysis.ideas.length ? "GROQ AI" : "BUILT-IN GUIDE · " + escapeText(analysis.source)}</small>
   <h2>Ideas for a second life</h2><ol>${ideas.map((x) => "<li>" + escapeText(x) + "</li>").join("")}</ol>
   <p>Check safety and local acceptance before reuse or disposal.</p>
   <h3>Local matches</h3><p>${matches.length ? matches.map((m) => escapeText(m.name) + " · Sample partner in " + zip).join("<br>") : "No sample partners match this ZIP and material."}</p>
   <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${query}">Search Google Maps for nearby options ↗</a>
   <div id="actions"></div></article>`;
  location.hash = "results";
};
function actions() {
  const post = posts.find((x) => x.id === current.id);
  $("#actions").innerHTML = post?.done
    ? '<p>Reuse recorded. <a href="#impact">View impact →</a></p>'
    : `<button class="primary" id="done">Mark as reused</button>${post ? "<p>Posted to demo feed</p>" : '<button class="secondary" id="post">Post to demo feed</button>'}`;
  if ($("#done")) $("#done").onclick = () => save(current, true);
  if ($("#post"))
    $("#post").onclick = () => {
      save(current, false);
      location.hash = "feed";
    };
}
function save(item, done) {
  posts = posts.filter((x) => x.id !== item.id);
  if (done !== null) posts.unshift({ ...item, done });
  localStorage.setItem(storageKey, JSON.stringify(posts));
  render();
}
function card(x) {
  const article = document.createElement("article");
  article.innerHTML = `<small>${x.id ? (x.done ? "REUSED" : "YOUR POST") : "SAMPLE · " + escapeText(x.owner)}</small><h3>${escapeText(x.description)}</h3>
 <p>${x.category} · ${x.kg} kg · ZIP ${x.zip}</p>`;
  function action(label, fn) {
    const b = document.createElement("button");
    b.className = "secondary";
    b.textContent = label;
    b.onclick = fn;
    article.append(b);
  }
  if (x.id) {
    if (!x.done) action("Mark as reused", () => save(x, true));
    action(x.done ? "Remove from impact" : "Remove listing", () =>
      save(x, null),
    );
  } else
    action("View pickup details", () => {
      const info = document.createElement("p");
      info.textContent =
        x.pickup + " · ZIP " + x.zip + " · Sample only, no real exchange.";
      article.querySelector("button").replaceWith(info);
    });
  return article;
}
function feed() {
  const q = $("#search").value.toLowerCase();
  const items = [...posts, ...samples].filter(
    (x) =>
      !x.done &&
      [x.description, x.category, x.zip, x.owner]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );
  $("#list").replaceChildren(...items.map(card));
  if (!items.length)
    $("#list").textContent = "No matches. Try another ZIP or material.";
}
$("#search").oninput = feed;
function render() {
  const page = location.hash.slice(1) || "home";
  if (
    !["home", "feed", "impact", "results"].includes(page) ||
    (page === "results" && !current)
  ) {
    location.hash = "home";
    return;
  }
  document
    .querySelectorAll("section")
    .forEach((s) => (s.hidden = s.id !== page));
  document
    .querySelectorAll("#links a")
    .forEach((a) =>
      a.classList.toggle(
        "active",
        a.hash === "#" + (page === "results" ? "home" : page),
      ),
    );
  const done = posts.filter((x) => x.done);
  const kg = done.reduce((n, x) => n + x.kg, 0);
  const carbon = done.reduce((n, x) => n + x.kg * materials[x.category][0], 0);
  $("#totals").innerHTML =
    `<div class="numbers"><div><strong>${fmt(kg)} <span>kg</span></strong>Waste diverted</div><div><strong>${fmt(carbon)} <span>kg</span></strong>Est. CO₂e saved</div></div>`;
  $("#summary").innerHTML =
    $("#totals").innerHTML +
    "Estimated CO₂e uses sample material factors × kg reused. Other materials are excluded from CO₂e totals.";
  $("#history").replaceChildren(...done.map(card));
  if (!done.length)
    $("#history").innerHTML =
      '<p>No items reused yet. <a href="#home">Analyze an item →</a></p>';
  feed();
  if (page === "results") actions();
}
window.onhashchange = () => {
  render();
  window.scrollTo(0, 0);
};
render();
