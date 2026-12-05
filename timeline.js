/* ==========================================================
   EDIT YOUR EVENTS HERE.
   Add or remove { ... } blocks. The tabs at the bottom are
   created automatically, one per event.
   ========================================================== */
const EVENTS = [
  { year: 1572, era: "Spanish Colonial Period.", label: "Taal",
    img: "./Images/founding_of_taal.jpg", caption: "Founding of Taal",
    text: "Taal was established by Augustinian missionaries in 1572 at its original settlement in Balangon, near present-day San Nicolas. It became one of the earliest Spanish settlements in the region and an important center of religious activity." },
  { year: 1581, era: "Spanish Colonial Period.", label: "Establishment of the Province",
    img: "./Images/Batangas_province_1918_map.JPG", caption: "Map of Batangas Province",
    text: "The province was formally established in 1581 under Spanish colonial administration. Its early territorial boundaries included areas that are now part of other provinces. Historical accounts refer to its early administrative organization as the Province of Balayan" },
  { year: 1754, era: "Spanish Colonial Period", label: "Great Eruption of Taal Volcano",
    img: "./Images/taal volcano eruption 1754.jpeg", caption: "Map showing the 1754 Eruption of Taal Volcano ",
    text: "Taal Volcano experienced its most destructive recorded eruption, devastating the old town of Taal. The disaster forced residents to relocate to the town's present location. The provincial capital was subsequently transferred to Batangas, now Batangas City." },
  { year: 1896, era: "Spanish Colonial Period", label: "Batangas Joins the Philippine Revolution",
    img: "./Images/philippine revolution.jpg", caption: "The Philippine Revolution in Batangas",
    text: "Batangas became one of the eight provinces placed under martial law by Spanish Governor-General Ramón Blanco on August 30, 1896. Batangueño revolutionaries, including General Miguel Malvar, participated in the struggle against Spanish colonial rule" },
  { year: 1901, era: "American Colonial Period", label: "Establishment of American Civil Government",
    img: "./Images/capitol batangas.jpg", caption: "Provincial Capitol of Batangas",
    text: "Following the Philippine-American War, the American administration established civil government in Batangas in 1901. This marked a new period of provincial administration and the development of local government institutions." },
  { year: 1969, era: "Post-Colonial Period", label: "Establishment of Batangas City",
    img: "./Images/old bats city pci.jpg", caption: "Batangas City",
    text: "Republic Act No. 5495, which converted the municipality of Batangas into a chartered city, was signed on June 21, 1969. The Batangas City Government was formally organized on July 23 of the same year.." },
  { year: 2026, era: "Contemporary Era", label: "Batangas in the Modern Era",
    img: "./Images/batangas port.jpg", caption: "Batangas Province in the Modern Era",
    text: "oday, Batangas continues to develop as an important province in CALABARZON. Known for its rich cultural heritage, agriculture, tourism, and industrial activities, it remains an important center of economic growth and commerce in Southern Luzon." }
];

/* ---------- Animation code (you don't need to edit below) ---------- */
const $ = id => document.getElementById(id);
const stage = $("stage"), tabsEl = $("tabs");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let current = 0, busy = false, raf;

// Build the tabs
EVENTS.forEach((e, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "tab";
  b.setAttribute("role", "tab");
  b.innerHTML = '<span class="bar"></span><span class="tab-year">' + e.year +
                '</span><span class="tab-label">' + e.label + '</span>';
  b.addEventListener("click", () => go(i));
  tabsEl.appendChild(b);
});

// Year counts up/down to the new year
function countYear(from, to) {
  cancelAnimationFrame(raf);
  if (reduced || isNaN(from) || isNaN(to)) { $("year").textContent = to; return; }
  const t0 = performance.now(), dur = 800;
  const step = t => {
    const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
    $("year").textContent = Math.round(from + (to - from) * e);
    if (p < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
}

function render(i, prev) {
  const e = EVENTS[i];
  countYear(prev === undefined ? e.year : EVENTS[prev].year, e.year);
  $("era").textContent = e.era;
  $("img").src = e.img;
  $("img").alt = e.caption;
  $("caption").textContent = e.caption;
  $("text").textContent = e.text;
  [...tabsEl.children].forEach((t, n) => {
    t.classList.toggle("active", n === i);
    t.setAttribute("aria-selected", n === i);
  });
}

function slideIn() {
  stage.classList.add("in-start");
  void stage.offsetWidth;              // let the browser register the start position
  stage.classList.remove("in-start");
}

function go(i) {
  if (i === current || busy || i < 0 || i >= EVENTS.length) return;
  busy = true;
  stage.style.setProperty("--dir", i > current ? 1 : -1);   // slide direction
  stage.classList.add("out");
  setTimeout(() => {
    const prev = current;
    current = i;
    stage.classList.remove("out");
    render(i, prev);
    slideIn();
    busy = false;
  }, reduced ? 0 : 380);
}

// Arrow keys also switch events
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") go(current + 1);
  if (e.key === "ArrowLeft") go(current - 1);
});

// First load: show event 1 with the entrance animation
stage.classList.add("in-start");
render(0);
requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.remove("in-start")));
