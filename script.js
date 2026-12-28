const heartIcon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28c7-4.7 11-9.3 11-14a6 6 0 0 0-11-3.4A6 6 0 0 0 5 14c0 4.7 4 9.3 11 14z"/></svg>';
const starIcon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="m16 2 4.2 8.6 9.5 1.4-6.9 6.7 1.6 9.4L16 23.7l-8.4 4.4 1.6-9.4-6.9-6.7 9.5-1.4L16 2z"/></svg>';
const arrowPrev = '<button class="carousel-arrow prev" type="button" aria-label="Previous"><svg viewBox="0 0 32 32"><path d="M20 28 8.7 16.7a1 1 0 0 1 0-1.4L20 4"/></svg></button>';
const arrowNext = '<button class="carousel-arrow next" type="button" aria-label="Next"><svg viewBox="0 0 32 32"><path d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28"/></svg></button>';

const exploreItems = [
  ["All homes", "icon-all.png"],
  ["Amazing views", "icon-homes.png"],
  ["Beachfront", "icon-hotels.png"],
  ["Cabins", "icon-homes.png"],
  ["Trending", "icon-experiences.png"],
  ["Design", "icon-all.png"],
  ["Countryside", "icon-homes.png"],
  ["Pools", "icon-hotels.png"],
  ["Tiny homes", "icon-homes.png"],
  ["Treehouses", "icon-all.png"],
  ["OMG!", "icon-experiences.png"],
  ["Camping", "icon-services.png"],
  ["Lakefront", "icon-homes.png"],
  ["Skiing", "icon-hotels.png"],
  ["National parks", "icon-homes.png"],
  ["Castles", "icon-all.png"],
  ["Farms", "icon-services.png"],
  ["Luxe", "icon-hotels.png"]
];

const nanyukiStays = [
  ["stay-n1.jpg", "Apartment in Nanyuki", "KSh 2,485", "4.8", "", "https://www.airbnb.com/rooms/1826306300840287354?check_in=2027-01-01&check_out=2027-01-03&photo_id=2918110647&source_impression_id=p3_47e767fb-d16c-4193-af67-e0558efe6947_1826306300840287354_0&previous_page_section_name=1000"],
  ["stay-n2.jpg", "Apartment in Nanyuki", "KSh 5,886", "4.81", "Guest favorite"],
  ["stay-n3.jpg", "Apartment in Nanyuki", "KSh 2,093", "4.79", ""],
  ["stay-n4.jpg", "Apartment in Nanyuki", "KSh 4,120", "4.92", "Guest favorite"],
  ["stay-n5.jpg", "Apartment in Nanyuki", "KSh 3,476", "4.94", "Guest favorite"],
  ["stay-n6.jpg", "Apartment in Nanyuki", "KSh 4,029", "5.0", ""],
  ["stay-n7.jpg", "Apartment in Nanyuki", "KSh 24,331", "4.9", "Guest favorite"],
  ["stay-n8.jpg", "Home in Mureru Farm", "KSh 8,110", "5.0", ""]
];

const destinations = [
  ["dest-dar.jpg", "Dar es Salaam", "For a trip abroad"],
  ["dest-dubai.jpg", "Dubai", "Prime beach spot"],
  ["dest-paris.jpg", "Paris", "For the Eiffel Tower"],
  ["dest-london.jpg", "London", "Vibrant nightlife"],
  ["dest-toronto.jpg", "Toronto", "World-class dining"],
  ["dest-istanbul.jpg", "Istanbul", "Epic architecture"],
  ["dest-mississauga.jpg", "Mississauga", "For a trip abroad"],
  ["dest-bangkok.jpg", "Bangkok", "Vibrant nightlife"],
  ["dest-rome.jpg", "Rome", "World-class dining"],
  ["dest-nyc.jpg", "New York City", "Epic architecture"],
  ["dest-barcelona.jpg", "Barcelona", "Prime beach spot"],
  ["dest-budapest.jpg", "Budapest", "For a trip abroad"],
  ["dest-lisbon.jpg", "Lisbon", "Top destination"],
  ["dest-marrakesh.jpg", "Marrakesh", "For a trip abroad"],
  ["dest-ottawa.jpg", "Ottawa", "For Parliament Hill"],
  ["dest-madrid.jpg", "Madrid", "For a trip abroad"],
  ["dest-montreal.jpg", "Downtown Montreal", "Top destination"],
  ["dest-madinah.jpg", "Al Madinah al Munawwarah", "For a trip abroad"],
  ["dest-edinburgh.jpg", "Edinburgh", "For a trip abroad"],
  ["dest-washington.jpg", "Washington D.C.", "For the National Mall"]
];

const palmBeachStays = [
  ["stay-p1.jpg", "Home in Diani Beach", "KSh 5,468", "4.86", "Guest favorite"],
  ["stay-p2.jpg", "Home in Diani Beach", "KSh 3,924", "5.0", "Guest favorite"],
  ["stay-p3.png", "Home in Diani Beach", "KSh 16,351", "5.0", ""],
  ["stay-p4.jpg", "Apartment in Ukunda", "KSh 6,017", "5.0", ""],
  ["stay-p5.jpg", "Room in Diani Beach", "KSh 11,773", "5.0", ""],
  ["stay-p6.jpg", "Place to stay in Diani Beach", "KSh 26,947", "4.85", ""],
  ["stay-p7.jpg", "Apartment in Diani Beach", "KSh 8,915", "4.79", "Guest favorite"],
  ["stay-p8.jpg", "Apartment in Diani Beach", "KSh 12,165", "4.9", ""]
];

const capeTownStays = [
  ["stay-c1.jpg", "Room in Sea Point", "KSh 16,603", "4.95", "Guest favorite"],
  ["stay-c2.jpg", "Apartment in Sea Point", "KSh 27,473", "4.93", "Guest favorite"],
  ["stay-c3.jpg", "Apartment in Cape Town City Centre", "KSh 20,724", "4.93", "Guest favorite"],
  ["stay-c4.jpg", "Apartment in Misty Cliffs", "KSh 32,438", "4.91", "Guest favorite"],
  ["stay-c5.jpg", "Apartment in Cape Town City Centre", "KSh 28,385", "5.0", "Guest favorite"],
  ["stay-c6.jpg", "Apartment in Cape Town City Centre", "KSh 34,657", "4.95", "Guest favorite"],
  ["stay-c7.jpg", "Apartment in Cape Town City Centre", "KSh 51,149", "4.93", "Guest favorite"],
  ["stay-c8.jpg", "Home in Cape Town", "KSh 66,854", "4.92", "Guest favorite"]
];

const photographyServices = [
  ["svc-1.jpg", "Narrative photography by Bobo", "From KSh 26,162 / group"],
  ["svc-2.jpg", "Professional Airbnb Photography", "From KSh 10,988 / group"],
  ["svc-3.jpg", "Natural Love Stories By Joram", "From KSh 7,849 / guest"],
  ["svc-4.jpg", "Creative portrait sessions by Kevin", "From KSh 26,162 / guest"],
  ["svc-5.jpg", "StoryZangu Hub", "From KSh 19,622 / group"],
  ["svc-6.jpg", "Nairobi Urban & Kibera slum photo tours by Benard", "From KSh 13,081 / guest"],
  ["svc-7.jpg", "Event and birthday visuals by Symoh", "From KSh 13,081 / guest"],
  ["svc-8.jpg", "Jay's Photography Services", "From KSh 15,697 / group"]
];

function stayCard(item) {
  const [image, title, price, rating, badge, link] = item;
  const media = `<img src="images/${image}" alt="${title}" loading="lazy">
        ${badge ? `<span class="guest-favorite">${badge}</span>` : ""}`;
  return `
    <article class="stay-card">
      <div class="image-wrap">
        ${link ? `<a class="image-link" href="${link}" target="_blank" rel="noopener">${media}</a>` : media}
        <button class="heart-button" type="button" data-id="${image}" aria-label="Save ${title}" aria-pressed="false">${heartIcon}</button>
      </div>
      <div class="card-line">
        <h3 class="card-title">${link ? `<a href="${link}" target="_blank" rel="noopener">${title}</a>` : title}</h3>
        <span class="card-rating">${starIcon}${rating}</span>
      </div>
      <p class="card-price"><strong>${price}</strong> for 1 night</p>
    </article>`;
}

function destCard(item) {
  const [image, title, subtitle] = item;
  return `
    <article class="dest-card">
      <div class="image-wrap"><img src="images/${image}" alt="${title}" loading="lazy"></div>
      <h3>${title}</h3>
      <p>${subtitle}</p>
    </article>`;
}

function serviceCard(item) {
  const [image, title, price] = item;
  return `
    <article class="service-card">
      <div class="image-wrap">
        <img src="images/${image}" alt="${title}" loading="lazy">
        <button class="heart-button" type="button" data-id="${image}" aria-label="Save ${title}" aria-pressed="false">${heartIcon}</button>
      </div>
      <h3>${title}</h3>
      <p>${price}</p>
    </article>`;
}

function sectionMarkup(id, title, cards) {
  return `
    <section class="section-block" id="${id}">
      <h2 class="section-heading">${title}</h2>
      <div class="carousel">
        ${arrowPrev}
        <div class="card-track">${cards.join("")}</div>
        ${arrowNext}
      </div>
    </section>`;
}

document.getElementById("exploreTrack").innerHTML = exploreItems.map(([label, icon], index) => `
  <button class="explore-item${index === 0 ? " active" : ""}" type="button" aria-pressed="${index === 0}">
    <img src="images/${icon}" alt="">
    <span>${label}</span>
  </button>`).join("");

document.getElementById("sections").innerHTML = [
  sectionMarkup("nanyuki", "Available in Nanyuki this weekend", nanyukiStays.map(stayCard)),
  sectionMarkup("destinations", "Destinations for you", destinations.map(destCard)),
  sectionMarkup("palm-beach", "Available in Diani Beach this weekend", palmBeachStays.map(stayCard)),
  sectionMarkup("cape-town", "Available next month in Cape Town", capeTownStays.map(stayCard)),
  sectionMarkup("photography", "Capture memories nearby", photographyServices.map(serviceCard))
].join("");

const $ = (selector) => document.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Neutral placeholder for any picture that fails to load
const placeholder = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="#e4e4e4"/></svg>');
function useFallback(img) {
  if (img.src === placeholder) return;
  img.classList.add("img-missing");
  img.src = placeholder;
}
document.addEventListener("error", (e) => e.target.tagName === "IMG" && useFallback(e.target), true);
$$("img").forEach((img) => img.complete && !img.naturalWidth && useFallback(img));

// Saved listings survive a reload
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem("saved") || "[]")); } catch {}
function paintHeart(button) {
  const on = saved.has(button.dataset.id);
  button.classList.toggle("saved", on);
  button.setAttribute("aria-pressed", on);
}
$$(".heart-button").forEach(paintHeart);

const state = { category: "all", query: "", savedOnly: false };
const sectionTypes = { nanyuki: "homes", destinations: "destinations", "palm-beach": "homes", "cape-town": "homes", photography: "services" };

function applyFilters() {
  const max = Number($("#maxPrice").value) || Infinity;
  const favorites = $("#favoritesOnly").checked;
  const query = state.query.trim().toLowerCase();
  const filtering = query || favorites || max !== Infinity || state.savedOnly;
  let total = 0;

  $$(".section-block").forEach((section) => {
    const type = sectionTypes[section.id];
    const categoryMatch = state.category === "all" || state.category === type;
    const heading = section.querySelector("h2").textContent.toLowerCase();
    let visible = 0;
    $$(".card-track > article", section).forEach((card) => {
      const price = Number((card.querySelector(".card-price strong")?.textContent || "").replace(/\D/g, ""));
      const heart = card.querySelector(".heart-button");
      const show = categoryMatch
        && (!query || `${heading} ${card.querySelector("h3").textContent.toLowerCase()}`.includes(query))
        && (!favorites || card.querySelector(".guest-favorite"))
        && (max === Infinity || (price && price <= max))
        && (!state.savedOnly || (heart && saved.has(heart.dataset.id)));
      card.hidden = !show;
      if (show) visible++;
    });
    section.hidden = !visible;
    total += visible;
  });

  $("#filterButton").classList.toggle("on", favorites || max !== Infinity);
  const status = $("#status");
  status.hidden = !filtering && total > 0;
  status.innerHTML = `${total ? `${total} result${total === 1 ? "" : "s"}` : "Nothing matches yet."} <button type="button" id="clearAll">Clear filters</button>`;
  requestAnimationFrame(updateArrows);
}

function setCategory(category) {
  state.category = category;
  $$(".category-tab, .search-tab").forEach((tab) => {
    const on = (tab.dataset.category || tab.dataset.tab) === category;
    tab.classList.toggle("active", on);
    tab.setAttribute("aria-pressed", on);
  });
  applyFilters();
}

function clearAll() {
  $("#searchForm").reset();
  $("#maxPrice").value = "";
  $("#favoritesOnly").checked = false;
  $("#checkOut").min = today;
  state.query = "";
  state.savedOnly = false;
  $("#savedToggle").setAttribute("aria-pressed", "false");
  $("#savedToggle").textContent = "Show saved only";
  setCategory("all");
}

// Carousel arrows: hide when nothing to scroll, disable at each end
function updateArrows() {
  $$(".carousel, .explore-categories").forEach((scope) => {
    const track = scope.querySelector(".card-track, .explore-track");
    const max = track.scrollWidth - track.clientWidth;
    $$(".carousel-arrow, .explore-arrow", scope).forEach((arrow) => {
      const prev = arrow.classList.contains("prev");
      arrow.hidden = max <= 4 || (prev ? track.scrollLeft <= 4 : track.scrollLeft >= max - 4);
    });
  });
}
$$(".card-track, .explore-track").forEach((track) => track.addEventListener("scroll", updateArrows, { passive: true }));
window.addEventListener("resize", updateArrows);

// Dates: no past check-in, check-out always after check-in
const isoDate = (date) => new Date(date - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const today = isoDate(new Date());
$("#checkIn").min = $("#checkOut").min = today;
$("#checkIn").addEventListener("change", ({ target }) => {
  if (!target.value) return;
  const next = new Date(`${target.value}T12:00`);
  next.setDate(next.getDate() + 1);
  $("#checkOut").min = isoDate(next);
  if ($("#checkOut").value && $("#checkOut").value <= target.value) $("#checkOut").value = "";
});

$("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = $("#where").value;
  applyFilters();
  $("#site-content .content-shell").scrollIntoView();
});
$("#maxPrice").addEventListener("change", applyFilters);
$("#favoritesOnly").addEventListener("change", applyFilters);

function closePopovers(except) {
  [["#userMenu", ".user-menu-button"], ["#filterPanel", "#filterButton"]].forEach(([panel, button]) => {
    if (panel === except) return;
    $(panel).hidden = true;
    $(button).setAttribute("aria-expanded", "false");
  });
}
function togglePopover(panel, button) {
  closePopovers(panel);
  $(panel).hidden = !$(panel).hidden;
  button.setAttribute("aria-expanded", !$(panel).hidden);
}
document.addEventListener("keydown", (e) => e.key === "Escape" && closePopovers());

document.addEventListener("click", (event) => {
  const hit = (selector) => event.target.closest(selector);
  if (!hit(".popover, .user-menu-button, #filterButton")) closePopovers();

  const heart = hit(".heart-button");
  if (heart) {
    const id = heart.dataset.id;
    saved.has(id) ? saved.delete(id) : saved.add(id);
    try { localStorage.setItem("saved", JSON.stringify([...saved])); } catch {}
    paintHeart(heart);
    if (state.savedOnly) applyFilters();
    return;
  }

  const arrow = hit(".carousel-arrow, .explore-arrow");
  if (arrow) {
    const track = arrow.parentElement.querySelector(".card-track, .explore-track");
    const direction = arrow.classList.contains("prev") ? -1 : 1;
    track.scrollBy({ left: track.clientWidth * 0.9 * direction, behavior: "smooth" });
    return;
  }

  const item = hit(".explore-item");
  if (item) {
    $$(".explore-item").forEach((other) => {
      other.classList.toggle("active", other === item);
      other.setAttribute("aria-pressed", other === item);
    });
    return;
  }

  const tab = hit(".category-tab, .search-tab");
  if (tab) return setCategory(tab.dataset.category || tab.dataset.tab);

  if (hit(".search-icon-button")) return $("#where").focus();
  if (hit(".user-menu-button")) return togglePopover("#userMenu", hit(".user-menu-button"));
  if (hit("#filterButton")) return togglePopover("#filterPanel", hit("#filterButton"));
  if (hit("#clearAll")) return clearAll();

  if (hit("#savedToggle")) {
    state.savedOnly = !state.savedOnly;
    $("#savedToggle").setAttribute("aria-pressed", state.savedOnly);
    $("#savedToggle").textContent = state.savedOnly ? "Show all listings" : "Show saved only";
    closePopovers();
    applyFilters();
  }

  const tax = hit("#taxToggle");
  if (tax) {
    const on = tax.getAttribute("aria-pressed") !== "true";
    tax.setAttribute("aria-pressed", on);
    $$(".stay-card .card-price").forEach((line) => {
      line.lastChild.textContent = on ? " for 1 night, before taxes" : " for 1 night";
    });
  }
});

setCategory("all");
