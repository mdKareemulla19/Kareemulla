const scripts = [
  {file: 4, reel: "DX0RhwZzKB_", title: "The Generations Story", description: "Telugu brand storytelling · A bakery’s legacy since 1968"},
  {file: 1, reel: "DZL1HPKzQWD", title: "Made with a Sister’s Love", description: "Telugu festive campaign · Rakhi production and wholesale"},
  {file: 2, reel: "DZQ-MA0zKI9", title: "What Can ₹1 Buy?", description: "Telugu product promotion · A price-led opening"},
  {file: 3, reel: "DZXD4Wgz_MS", title: "Direct from the Maker", description: "Telugu B2B promotion · How direct sourcing changes the price"},
  {file: 5, reel: "DcOMTGyCsLa", title: "Sperm Count and Frequency", description: "Telugu health explainer · A common fertility question"},
  {file: 6, reel: "DfmeO_bjNx8", title: "How Sperm Donation Works", description: "Telugu health explainer · Donor eligibility and screening"},
];

const reels = [
  ["DX0RhwZzKB_", "The Generations Story", "Golden Cake House"],
  ["DWaUl1_xOHJ", "Cake Delivery in Siddipet", "Golden Cake House"],
  ["DYyAokAvlGi", "Shahi Tukda for Eid", "Golden Cake House"],
  ["DZL1HPKzQWD", "Made with a Sister’s Love", "SVL Rakhi"],
  ["DZQ-MA0zKI9", "What Can ₹1 Buy?", "SVL Rakhi"],
  ["DZXD4Wgz_MS", "Direct from the Maker", "SVL Rakhi"],
  ["DaAkkugT4lF", "Planning for Rakhi Season", "SVL Rakhi"],
  ["DaZBmNDpnB4", "Three Bathroom Design Rules", "Trilok Interiors"],
  ["DaAkDWPtYVt", "When to Plan Your Interiors", "Trilok Interiors"],
  ["DgKoIMAhNYV", "Five Details for a New Home", "Trilok Interiors"],
  ["DcOMTGyCsLa", "Sperm Count and Frequency", "Avi Fertility"],
  ["DfmeO_bjNx8", "How Sperm Donation Works", "Avi Fertility"],
];

const instagram = (id) => `https://www.instagram.com/reel/${id}/`;

const reader = document.querySelector("#reader");
const readerTitle = document.querySelector("#reader-title");
const readerImage = document.querySelector("#reader-image");
const fullScript = document.querySelector("#full-script");

for (const script of scripts) {
  const path = `assets/script-${script.file}.png`;
  const article = document.createElement("article");
  article.className = "script-card reveal";
  const card = document.createElement("a");
  card.className = "script-preview";
  card.href = path;
  card.setAttribute("aria-haspopup", "dialog");
  const preview = document.createElement("img");
  preview.className = "sample";
  preview.src = path;
  preview.alt = "";
  preview.loading = "lazy";

  const copy = document.createElement("span");
  copy.className = "card-copy";
  const title = document.createElement("strong");
  title.textContent = script.title;
  const description = document.createElement("span");
  description.textContent = script.description;
  copy.append(title, description);
  const sampleWindow = document.createElement("span");
  sampleWindow.className = "sample-window";
  sampleWindow.append(preview);
  card.append(sampleWindow, copy);
  card.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    readerTitle.textContent = script.title;
    readerImage.src = path;
    readerImage.alt = `Original Telugu script page for ${script.title}`;
    fullScript.href = path;
    reader.showModal();
    reader.scrollTop = 0;
  });
  const actions = document.createElement("div");
  actions.className = "sample-actions";
  const read = document.createElement("button");
  read.type = "button";
  read.textContent = "Read script";
  read.addEventListener("click", () => card.click());
  const watch = document.createElement("a");
  watch.href = instagram(script.reel);
  watch.target = "_blank";
  watch.rel = "noopener noreferrer";
  watch.textContent = "Watch finished reel";
  actions.append(read, watch);
  article.append(card, actions);
  document.querySelector("#script-grid").append(article);
}

reader.addEventListener("click", (event) => {
  if (event.target !== reader) return;
  const bounds = reader.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) reader.close();
});

reels.forEach(([id, title, brand]) => {
  const link = document.createElement("a");
  link.className = "reel reveal";
  link.href = instagram(id);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  const icon = document.createElement("span");
  icon.className = "play";
  icon.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.textContent = title;
  const platform = document.createElement("small");
  platform.textContent = brand;
  label.append(platform);
  link.append(icon, label);
  document.querySelector("#reel-grid").append(link);
});

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.15});
  for (const grid of document.querySelectorAll(".script-grid, .reel-grid")) {
    Array.from(grid.children).forEach((element, index) => {
      element.style.setProperty("--delay", `${(index % 3) * 65}ms`);
    });
  }
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}


const hero = document.querySelector(".hero");
const portrait = document.querySelector(".portrait");
const navSections = Array.from(document.querySelectorAll("nav a"), (link) => ({
  link,
  section: document.querySelector(link.hash),
}));

let scrollFrame = 0;
function updateScroll() {
  scrollFrame = 0;
  const root = document.documentElement;
  const distance = root.scrollHeight - root.clientHeight;
  const progress = distance > 0 ? window.scrollY / distance : 0;
  root.style.setProperty("--progress", Math.min(1, Math.max(0, progress)));
  if (!reducedMotion.matches) {
    const offset = Math.min(18, Math.max(0, -hero.getBoundingClientRect().top * .045));
    portrait.style.setProperty("--portrait-shift", `${offset}px`);
  } else {
    portrait.style.removeProperty("--portrait-shift");
  }
  const active = navSections.findLast(({section}) => section.getBoundingClientRect().top <= window.innerHeight * .5);
  for (const item of navSections) {
    if (item === active) item.link.setAttribute("aria-current", "location");
    else item.link.removeAttribute("aria-current");
  }
}
function scheduleScrollUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
}
window.addEventListener("scroll", scheduleScrollUpdate, {passive: true});
window.addEventListener("resize", scheduleScrollUpdate);
reducedMotion.addEventListener("change", scheduleScrollUpdate);
scheduleScrollUpdate();
