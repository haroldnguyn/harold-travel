const journeys = {
  food: {
    title: "A Taste of Hanoi",
    meta: "HÀ NỘI · 3–4 HOURS",
    service: "Hanoi food tour",
    highlights: ["Old Quarter on foot", "Seasonal tastings", "Vietnamese coffee"],
    intro: "A private walk through the Old Quarter with time to taste, ask questions and meet Hanoi at street level.",
    days: [
      ["Start near Hoàn Kiếm", "Meet your guide near the lake and walk into the Old Quarter."],
      ["Follow the food stalls", "Try dishes such as bún chả, phở or bánh mì, with market snacks and seasonal alternatives."],
      ["Finish over coffee", "Try egg coffee or another Vietnamese coffee before going on with your day."]
    ],
    note: "Stops vary by opening hours and dietary needs. Share any allergies before confirming so ingredients and cross-contact can be discussed."
  },
  "ninh-binh": {
    title: "Rivers & Rice Fields",
    meta: "NINH BÌNH · 1 OR 3 DAYS",
    service: "Custom private trip",
    highlights: ["Sampan ride", "Hoa Lư or Hang Múa", "One or three days"],
    intro: "A countryside trip from Hanoi built around waterways, limestone hills and time outside.",
    days: [
      ["One-day option", "Choose a sampan ride in Tràng An or Tam Cốc, then pair it with Hoa Lư or the Hang Múa viewpoint depending on pace and weather."],
      ["Three days · Day 1", "Transfer from Hanoi, settle into a stay near Tam Cốc and spend the evening around Hoa Lư Old Town."],
      ["Three days · Day 2", "Start with a Tràng An boat route. Add a countryside walk or a visit to Thung Ui or Thung Nham if it suits the group."],
      ["Three days · Day 3", "Visit Hang Múa or take a gentler countryside stop before returning to Hanoi or continuing to Hạ Long."]
    ],
    note: "Boat routes and countryside stops vary with weather and operations. Hang Múa includes a steep stair climb. Tam Cốc rice-field scenery changes with the season."
  },
  "north-loop": {
    title: "City, Country & Bay",
    meta: "HÀ NỘI · NINH BÌNH · HẠ LONG · 3 DAYS",
    service: "Custom private trip",
    highlights: ["Hanoi to Hạ Long", "Overnight cruise", "Flexible countryside stop"],
    intro: "A compact route between the capital, Ninh Bình’s karst countryside and an overnight bay cruise.",
    days: [
      ["Day 1 · Hanoi to Ninh Bình", "Start with a short Hanoi food or heritage walk before heading to Ninh Bình for the night."],
      ["Day 2 · Countryside to the bay", "Take an early boat trip near Tràng An or Tam Cốc if the confirmed boarding schedule allows. Otherwise, move boating to Day 1 and travel straight to port. Spend the night on the cruise."],
      ["Day 3 · Bay to Hanoi", "Enjoy the final activities scheduled by your cruise operator, disembark and return to Hanoi."]
    ],
    note: "The chosen cruise determines boarding time, sailing route and activities. Standard departures and some cruise transfers may be shared. An extra night in Ninh Bình gives the countryside more room."
  },
  hanoi: {
    title: "Hanoi, In Detail",
    meta: "HÀ NỘI · 3 DAYS · 2 NIGHTS",
    service: "Custom private trip",
    highlights: ["Bát Tràng ceramics", "Hanoi’s lakes", "Local food and coffee"],
    intro: "Spend three days getting to know the capital, from the lake and Old Quarter to the workshops of Bát Tràng.",
    days: [
      ["Day 1 · Lakes and the Old Quarter", "Start around Hoàn Kiếm and Ngọc Sơn Temple, then visit the Temple of Literature and finish near West Lake and Trấn Quốc Pagoda."],
      ["Day 2 · History and ceramics", "Visit the Hồ Chí Minh complex or the Vietnam Museum of Ethnology, then try a pottery workshop in Bát Tràng."],
      ["Day 3 · Coffee and city life", "Choose Hỏa Lò Prison Museum or the Imperial Citadel, stop for chả cá, and browse Đồng Xuân Market before an egg coffee."]
    ],
    note: "Opening hours and workshop availability shape the route. Vạn Phúc silk village can be requested as a swap."
  },
  "ten-days": {
    title: "Northern Vietnam, Slowly",
    meta: "HÀ NỘI · SA PA · NINH BÌNH · HẠ LONG · 10 DAYS",
    service: "Custom private trip",
    highlights: ["Sa Pa walking options", "Tam Cốc at your pace", "Bay cruise"],
    intro: "Ten days with time to walk in Sa Pa, stay near Tam Cốc and spend a night aboard a bay cruise.",
    days: [
      ["Day 1 · Arrive in Hanoi", "Transfer from Nội Bài and take an easy first walk near your hotel."],
      ["Day 2 · Hanoi and onward to Sa Pa", "Spend the day in Hanoi, then take an overnight train to Lào Cai with onward transfer to Sa Pa, or an agreed road connection."],
      ["Day 3 · Mường Hoa Valley", "Choose a guided walk around Ý Linh Hồ, Lao Chải and Tả Van, adapted to trail conditions and fitness."],
      ["Day 4 · Ô Quy Hồ Pass", "Head towards Silver Waterfall and Love Waterfall with viewpoints and the glass bridge as optional additions."],
      ["Day 5 · Fansipan and Hanoi", "Take the Fansipan cable car if conditions suit before transferring back to Hanoi."],
      ["Day 6 · Ninh Bình", "Explore Hoa Lư, take a Tam Cốc sampan ride and add Hang Múa if the group wants the climb."],
      ["Day 7 · Tam Cốc", "Keep a free day for cycling, village walks or time at your stay."],
      ["Day 8 · Transfer to the bay", "Travel from Tam Cốc to the port for an overnight cruise around Hạ Long or Lan Hạ, depending on the operator."],
      ["Day 9 · Bay to Hanoi", "Disembark after the cruise morning program and return to Hanoi."],
      ["Day 10 · Departure", "Arrange the airport transfer around your flight time."]
    ],
    note: "Train, hotel and cruise choices are confirmed separately in your quote. Trekking, cable cars and sailing depend on conditions and operating schedules."
  }
};

const form = document.getElementById("trip-form");
const serviceField = form.elements.namedItem("service");
const nameField = form.elements.namedItem("name");
const tourDialog = document.getElementById("tour-dialog");
const inquiryDialog = document.getElementById("inquiry-dialog");
const messageField = document.getElementById("inquiry-message");
const copyStatus = document.getElementById("copy-status");
const sendWhatsApp = document.getElementById("send-whatsapp");
const sendEmail = document.getElementById("send-email");

const contact = window.businessContact ?? {};
const phone = String(contact.whatsappNumber ?? "").replace(/[+\s().-]/g, "");
const instagram = String(contact.instagramHandle ?? "").trim().replace(/^@/, "");
const email = String(contact.email ?? "").trim();
const facebook = String(contact.facebookUrl ?? "").trim();
const links = {
  whatsapp: /^[1-9]\d{7,14}$/.test(phone) ? "https://wa.me/" + phone : "",
  instagram: /^[A-Za-z0-9_.]{1,30}$/.test(instagram) ? "https://www.instagram.com/" + instagram + "/" : "",
  facebook: /^https:\/\/(?:www\.|m\.)?facebook\.com\/[\w.\/-]+\/?(?:\?id=\d+)?$/i.test(facebook) ? facebook : "",
  email: /^[^\s@<>?]+@[^\s@<>?]+\.[^\s@<>?]+$/.test(email) ? "mailto:" + email : ""
};

document.querySelectorAll("[data-channel]").forEach((link) => {
  const url = links[link.dataset.channel];
  if (url) {
    link.href = url;
    link.hidden = false;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.querySelector(".icon").textContent = open ? "close" : "menu";
  nav.classList.toggle("is-open", open);
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", (event) => {
  if (menu.getAttribute("aria-expanded") === "true" && !event.target.closest(".site-header")) setMenu(false);
});
nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;
  setMenu(false);
  markCurrentNavigation(link.hash);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia("(max-width: 780px)").addEventListener("change", () => setMenu(false));

const journeyGrid = document.querySelector(".journey-grid");
const filters = document.querySelectorAll("[data-filter]:is(button)");
const cards = journeyGrid.querySelectorAll(".journey-card");
const regionFilter = document.getElementById("region-filter");
let durationFilter = "all";

const routeStops = document.querySelectorAll(".route-line [data-stop]");

function filterJourneys() {
  journeyGrid.dataset.filter = durationFilter;
  routeStops.forEach((stop) => stop.setAttribute("aria-pressed", String(stop.dataset.stop === regionFilter.value)));
  let visibleCount = 0;
  cards.forEach((card) => {
    const matchesDuration = durationFilter === "all" || card.dataset.length.split(" ").includes(durationFilter);
    const matchesRegion = regionFilter.value === "all" || card.dataset.regions.split(" ").includes(regionFilter.value);
    card.hidden = !matchesDuration || !matchesRegion;
    if (!card.hidden) visibleCount += 1;
  });
  document.getElementById("journey-empty").hidden = visibleCount !== 0;
  document.getElementById("filter-status").textContent =
    visibleCount === 0 ? "No matching journeys." : visibleCount + (visibleCount === 1 ? " journey shown." : " journeys shown.");
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    durationFilter = button.dataset.filter;
    filters.forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
    filterJourneys();
  });
});
regionFilter.addEventListener("change", filterJourneys);
routeStops.forEach((stop) => {
  stop.addEventListener("click", () => {
    regionFilter.value = stop.dataset.stop;
    filterJourneys();
  });
});
document.getElementById("reset-filters").addEventListener("click", () => {
  regionFilter.value = "all";
  filters[0].click();
  filters[0].focus();
});

for (const dialog of [tourDialog, inquiryDialog]) {
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });
}

let selectedJourney;
let preferredJourney;
const applyTour = document.getElementById("apply-tour");
function openJourney(key) {
  if (!Object.hasOwn(journeys, key)) return;
  selectedJourney = journeys[key];
  const shareLink = new URL(location.href);
  shareLink.search = new URLSearchParams({ journey: key }).toString();
  shareLink.hash = "";
  document.getElementById("tour-link").href = shareLink.href;
  document.getElementById("tour-meta").textContent = selectedJourney.meta;
  document.getElementById("tour-title").textContent = selectedJourney.title;
  document.getElementById("tour-intro").textContent = selectedJourney.intro;
  document.getElementById("tour-note").textContent = selectedJourney.note;
  const highlights = selectedJourney.highlights.map((highlight) => {
    const item = document.createElement("li");
    item.textContent = highlight;
    return item;
  });
  document.getElementById("tour-highlights").replaceChildren(...highlights);
  const days = selectedJourney.days.map(([label, description]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = label;
    detail.textContent = description;
    row.append(term, detail);
    return row;
  });
  document.getElementById("tour-days").replaceChildren(...days);
  tourDialog.scrollTop = 0;
  tourDialog.showModal();
}

document.querySelectorAll("[data-tour]").forEach((button) => {
  button.addEventListener("click", () => openJourney(button.dataset.tour));
});

const initialJourney = new URLSearchParams(location.search).get("journey");
if (initialJourney) openJourney(initialJourney);

applyTour.addEventListener("click", () => {
  preferredJourney = selectedJourney.title;
  serviceField.value = selectedJourney.service;
  serviceDetailField.value = "";
  updateServiceDetail();
  const chosenRoute = document.getElementById("chosen-route");
  chosenRoute.textContent = "Selected itinerary: " + preferredJourney;
  chosenRoute.hidden = false;
  tourDialog.close();
  nameField.focus({ preventScroll: true });
});

function clearTour() {
  preferredJourney = undefined;
  document.getElementById("chosen-route").hidden = true;
}

const serviceDetail = document.getElementById("service-detail");
const serviceDetailField = form.elements.namedItem("serviceDetail");
const procurementFields = document.getElementById("procurement-fields");
const procurementServices = new Set([
  "Remote product sourcing",
  "Business visit and introductions",
  "Sample, inspection and freight coordination"
]);
const serviceDetailOptions = {
  "Remote product sourcing": ["Products and specifications", "e.g. Printed kraft packaging, size and finish"],
  "Sample, inspection and freight coordination": ["Support you need", "e.g. Check samples and quote LCL to Rotterdam"],
  "Nội Bài airport pickup": ["Flight and drop-off", "e.g. VN 310, arriving 18:20, hotel near Hoàn Kiếm"],
  "Business visit and introductions": ["Industry or visit goal", "e.g. Furniture sourcing, two factory visits near Hanoi"],
  "Hotels and accommodations": ["Room needs and neighborhood", "e.g. Two rooms in the Old Quarter, near the lake"],
  "Property and relocation": ["Neighborhood and type of home", "e.g. A two-bedroom rental around West Lake"],
  "Private car and driver": ["Pickup, stops and drop-off", "e.g. Hotel in Hanoi, factory in Bắc Ninh, back by 18:00"],
  "Interpreting for meetings and visits": ["Languages and subject", "e.g. English and Vietnamese, two meetings on injection moulding"],
  "Private guide": ["Guiding language and interests", "e.g. English-speaking guide for Hanoi history"]
};

const alsoNeeded = document.getElementById("also-needed");
const alsoNeededOptions = [...alsoNeeded.querySelectorAll("[data-for]")];
const tripServices = new Set(alsoNeededOptions.map((option) => option.dataset.for));

function updateAlsoNeeded() {
  const relevant = tripServices.has(serviceField.value);
  alsoNeeded.hidden = !relevant;
  alsoNeeded.disabled = !relevant;
  alsoNeededOptions.forEach((option) => {
    const chosen = option.dataset.for === serviceField.value;
    option.hidden = chosen;
    option.querySelector("input").disabled = chosen;
  });
}

function updateServiceDetail() {
  updateAlsoNeeded();
  const details = serviceDetailOptions[serviceField.value];
  const procurement = procurementServices.has(serviceField.value);
  procurementFields.hidden = !procurement;
  procurementFields.disabled = !procurement;
  serviceDetail.hidden = !details;
  serviceDetailField.disabled = !details;
  if (details) {
    serviceDetail.querySelector(".service-detail-label").textContent = details[0];
    serviceDetailField.placeholder = details[1];
  }
}

serviceField.addEventListener("change", () => {
  clearTour();
  serviceDetailField.value = "";
  updateServiceDetail();
});
updateServiceDetail();
document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    clearTour();
    serviceField.value = link.dataset.service;
    serviceDetailField.value = "";
    updateServiceDetail();
    nameField.focus({ preventScroll: true });
  });
});

nameField.addEventListener("input", () => nameField.setCustomValidity(""));
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameField.value.trim();
  if (!name) {
    nameField.setCustomValidity("Enter your name.");
    nameField.reportValidity();
    return;
  }
  const input = new FormData(form);
  const service = String(input.get("service"));
  const dates = String(input.get("dates")).trim();
  const travelers = String(input.get("travelers")).trim();
  const budget = String(input.get("budget")).trim();
  const extraDetails = String(input.get("serviceDetail") ?? "").trim();
  const notes = String(input.get("notes")).trim();
  const company = String(input.get("company") ?? "").trim();
  const quantity = String(input.get("quantity") ?? "").trim();
  const market = String(input.get("market") ?? "").trim();
  const message = [
    "Hello Harold Let’s Go,",
    "",
    "I’d like to inquire about " + service.toLowerCase() + ".",
    "Name: " + name,
    company && "Company: " + company,
    quantity && "Target quantity: " + quantity,
    market && "Destination market: " + market,
    dates && "Travel dates: " + dates,
    input.has("flexibleDates") && "Travel dates are flexible.",
    travelers && "Travelers: " + travelers,
    preferredJourney && "Preferred itinerary: " + preferredJourney,
    budget && "Budget range: " + budget,
    extraDetails && serviceDetailOptions[service][0] + ": " + extraDetails,
    input.has("alsoNeeded") && "Also needed: " + input.getAll("alsoNeeded").join(", "),
    notes && "Details: " + notes
  ].filter((line, index) => line || index === 1).join("\n");
  messageField.value = message;
  copyStatus.textContent = "";
  const status = document.getElementById("inquiry-status");
  status.textContent = links.whatsapp || links.email
    ? "Check the details below, then open your preferred channel and send the message when you’re ready."
    : "Contact channels are being set up. You can copy this inquiry to keep it for later.";
  sendWhatsApp.hidden = !links.whatsapp;
  if (links.whatsapp) sendWhatsApp.href = links.whatsapp + "?text=" + encodeURIComponent(message);
  sendEmail.hidden = !links.email;
  if (links.email) {
    const subject = ["Vietnam inquiry", service, dates].filter(Boolean).join(" · ");
    sendEmail.href = links.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(message);
  }
  inquiryDialog.showModal();
});

document.getElementById("copy-inquiry").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(messageField.value);
    copyStatus.textContent = "Inquiry copied.";
  } catch {
    messageField.focus();
    messageField.select();
    copyStatus.textContent = "Inquiry selected. Press Ctrl+C or Command+C, or choose Copy on your phone."
  }
});

document.getElementById("edit-inquiry").addEventListener("click", () => {
  inquiryDialog.close();
  nameField.focus();
});

form.querySelector("button[type=submit]").disabled = false;

function updateNavigationLocation() {
  markCurrentNavigation(location.hash);
}

function markCurrentNavigation(section) {
  nav.querySelectorAll("a").forEach((item) => {
    if (item.hash === section) {
      item.setAttribute("aria-current", "location");
    } else {
      item.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("hashchange", updateNavigationLocation);
updateNavigationLocation();

// Header turns solid once the page scrolls past the top of the hero.
const siteHeader = document.querySelector(".site-header");
if (document.body.classList.contains("home") && siteHeader) {
  const setHeaderState = () => siteHeader.classList.toggle("is-solid", window.scrollY > 24);
  window.addEventListener("scroll", setHeaderState, { passive: true });
  setHeaderState();
}

// Gentle reveal of sections as they come into view, unless the visitor prefers less motion.
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealItems = document.querySelectorAll(".statement-text, .statement-facts li, .section-intro, .journey-card, .core-row, .sourcing-grid article, .cine-band-copy, .portrait, .about-intro, .services-grid article");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  document.documentElement.classList.add("reveal-ready");
  revealItems.forEach((item) => revealObserver.observe(item));
}
