const galleryItems = [
  { src: "best_house_picture_from_outside.jpeg", category: "exterior", caption: "Fachada principal y jardines" },
  { src: "master_terrace_great_landscape.jpeg", category: "exterior", caption: "Terraza principal frente a Tominé" },
  { src: "living_room.jpeg", category: "interior", caption: "Sala principal con vista al embalse" },
  { src: "tennis_court_and_nice_view.jpeg", category: "recreacion", caption: "Cancha de tenis y baloncesto" },
  { src: "master_bedroom.jpeg", category: "interior", caption: "Alcoba principal con vista panorámica" },
  { src: "game_bbq_room_1.jpeg", category: "recreacion", caption: "Quiosco de juegos" },
  { src: "spa.jpeg", category: "bienestar", caption: "Spa privado" },
  { src: "drone_pic_with_outline_jpeg.jpeg?v=20260731-2", category: "exterior", caption: "Vista aérea del lote" },
  { src: "great_side_profile_of_house_and_tennis_court.jpeg", category: "exterior", caption: "Casa, jardines y cancha" },
  { src: "kitchen.jpeg", category: "interior", caption: "Cocina integral" },
  { src: "ping_pong_table_with_very_nice_view.jpeg", category: "recreacion", caption: "Terraza con mesa de ping-pong" },
  { src: "jaccuzzi_filled.jpeg", category: "bienestar", caption: "Jacuzzi" },
  { src: "outside_view_1.jpeg", category: "exterior", caption: "Arquitectura y entorno campestre" },
  { src: "master_terrace.jpeg", category: "exterior", caption: "Terraza de la alcoba principal" },
  { src: "master_bathroom.jpeg", category: "interior", caption: "Baño principal" },
  { src: "sauna.jpeg", category: "bienestar", caption: "Sauna privado" },
  { src: "game_bbq_room_from_outside.jpeg", category: "recreacion", caption: "Quiosco y zona de asados" },
  { src: "soccer_volleyball_court_with_rainbow.jpeg", category: "recreacion", caption: "Cancha de fútbol y voleibol" },
  { src: "main_entrance.jpeg", category: "interior", caption: "Entrada principal" },
  { src: "second_floor_small_living_room.jpeg", category: "interior", caption: "Sala del segundo piso" },
  { src: "bar.jpeg", category: "recreacion", caption: "Bar y karaoke" },
  { src: "gym_3_nice_view.jpeg", category: "bienestar", caption: "Gimnasio con vista" },
  { src: "outside_view_with_parking_lot.jpeg", category: "exterior", caption: "Fachada y zona de parqueo" },
  { src: "green_area.jpeg", category: "exterior", caption: "Amplias zonas verdes" },
  { src: "hockey_table.jpeg", category: "recreacion", caption: "Mesa de air hockey" },
  { src: "study_room.jpeg", category: "interior", caption: "Estudio independiente" },
  { src: "secondary_terrace.jpeg", category: "exterior", caption: "Terraza secundaria" },
  { src: "second_floor_bedroom.jpeg", category: "interior", caption: "Alcoba del segundo piso" },
  { src: "lower_level_bedroom.jpeg", category: "interior", caption: "Alcoba del primer nivel" },
  { src: "attic.jpeg", category: "interior", caption: "Altillo" },
  { src: "gym.jpeg", category: "bienestar", caption: "Zona de gimnasio" },
  { src: "parking_lot_seen_from_above.jpeg", category: "exterior", caption: "Parqueadero visto desde la casa" },
  { src: "exterior_dining_table_near_parking.jpeg", category: "exterior", caption: "Comedor exterior" },
  { src: "covered_picnic_table_with_tennis_court_in_the_back.jpeg", category: "recreacion", caption: "Zona de picnic junto a la cancha" },
  { src: "third_bedroom_second_floor.jpeg", category: "interior", caption: "Alcoba familiar" },
  { src: "first_floor_bathroom.jpeg", category: "interior", caption: "Baño del primer nivel" },
  { src: "vestibule.jpeg", category: "interior", caption: "Vestíbulo" },
  { src: "stairs_with_decoration.jpeg", category: "interior", caption: "Escalera interior" },
  { src: "laundry_room.jpeg", category: "interior", caption: "Lavandería independiente" },
  { src: "green_area_dog_and_kid_with_kite.jpeg", category: "exterior", caption: "Jardines para disfrutar en familia" },
  { src: "just_the_sunset_2.jpeg", category: "exterior", caption: "Atardecer sobre Tominé" }
];

const language = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "es";
const isEnglish = language === "en";

const englishGalleryCaptions = {
  "best_house_picture_from_outside.jpeg": "Main façade and gardens",
  "master_terrace_great_landscape.jpeg": "Main terrace overlooking Tominé",
  "living_room.jpeg": "Main living room with reservoir views",
  "tennis_court_and_nice_view.jpeg": "Tennis and basketball court",
  "master_bedroom.jpeg": "Primary bedroom with panoramic views",
  "game_bbq_room_1.jpeg": "Game pavilion",
  "spa.jpeg": "Private spa",
  "drone_pic_with_outline_jpeg.jpeg": "Aerial view of the property",
  "great_side_profile_of_house_and_tennis_court.jpeg": "House, gardens and court",
  "kitchen.jpeg": "Fully equipped kitchen",
  "ping_pong_table_with_very_nice_view.jpeg": "Terrace with ping-pong table",
  "jaccuzzi_filled.jpeg": "Hot tub",
  "outside_view_1.jpeg": "Country architecture and surroundings",
  "master_terrace.jpeg": "Primary bedroom terrace",
  "master_bathroom.jpeg": "Primary bathroom",
  "sauna.jpeg": "Private sauna",
  "game_bbq_room_from_outside.jpeg": "Game pavilion and BBQ area",
  "soccer_volleyball_court_with_rainbow.jpeg": "Soccer and volleyball court",
  "main_entrance.jpeg": "Main entrance",
  "second_floor_small_living_room.jpeg": "Upstairs sitting room",
  "bar.jpeg": "Bar and karaoke",
  "gym_3_nice_view.jpeg": "Gym with a view",
  "outside_view_with_parking_lot.jpeg": "Façade and parking area",
  "green_area.jpeg": "Expansive lawns",
  "hockey_table.jpeg": "Air hockey table",
  "study_room.jpeg": "Private study",
  "secondary_terrace.jpeg": "Secondary terrace",
  "second_floor_bedroom.jpeg": "Upstairs bedroom",
  "lower_level_bedroom.jpeg": "Main-floor bedroom",
  "attic.jpeg": "Loft",
  "gym.jpeg": "Gym area",
  "parking_lot_seen_from_above.jpeg": "Parking area viewed from the house",
  "exterior_dining_table_near_parking.jpeg": "Outdoor dining area",
  "covered_picnic_table_with_tennis_court_in_the_back.jpeg": "Picnic area beside the court",
  "third_bedroom_second_floor.jpeg": "Family bedroom",
  "first_floor_bathroom.jpeg": "Main-floor bathroom",
  "vestibule.jpeg": "Entry hall",
  "stairs_with_decoration.jpeg": "Interior staircase",
  "laundry_room.jpeg": "Separate laundry room",
  "green_area_dog_and_kid_with_kite.jpeg": "Gardens for the whole family",
  "just_the_sunset_2.jpeg": "Sunset over Tominé"
};

const galleryGrid = document.querySelector("#gallery-grid");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const closeButton = document.querySelector(".lightbox-close");
const previousButton = document.querySelector(".lightbox-prev");
const nextButton = document.querySelector(".lightbox-next");
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const languageSwitch = document.querySelector("#language-switch");

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
}

function setTexts(selector, values) {
  document.querySelectorAll(selector).forEach((element, index) => {
    if (values[index] !== undefined) element.textContent = values[index];
  });
}

function setHTML(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.innerHTML = value;
}

function setAttribute(selector, attribute, value) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

function setAttributes(selector, attribute, values) {
  document.querySelectorAll(selector).forEach((element, index) => {
    if (values[index] !== undefined) element.setAttribute(attribute, values[index]);
  });
}

function galleryCaption(item) {
  const filename = item.src.split("?")[0];
  return isEnglish ? englishGalleryCaptions[filename] : item.caption;
}

function configureLanguageSwitch() {
  const targetUrl = new URL(window.location.href);
  targetUrl.hash = "";

  if (isEnglish) {
    targetUrl.searchParams.delete("lang");
    languageSwitch.textContent = "Español";
    languageSwitch.hreflang = "es";
    languageSwitch.title = "Español";
    languageSwitch.setAttribute("aria-label", "Switch to the Spanish version");
  } else {
    targetUrl.searchParams.set("lang", "en");
    languageSwitch.textContent = "English";
    languageSwitch.hreflang = "en";
    languageSwitch.title = "English";
    languageSwitch.setAttribute("aria-label", "Ver la versión en inglés");
  }

  languageSwitch.href = targetUrl.href;
}

function applyEnglishContent() {
  document.documentElement.lang = "en";
  document.title = "Country Estate for Sale in Sesquilé | Views of Tominé Reservoir";
  setAttribute(
    'meta[name="description"]',
    "content",
    "Country estate for sale in Sesquilé, Colombia: a 68,889 sq ft lot overlooking Tominé Reservoir, with 4 bedrooms, a spa, sports courts and game pavilion."
  );

  setText(".skip-link", "Skip to content");
  setAttribute(".brand", "aria-label", "Casa Tominé, back to the top");
  setText(".brand small", "Sesquilé · Cundinamarca · Colombia");
  setAttribute(".main-nav", "aria-label", "Main navigation");
  setTexts(".main-nav a", ["The property", "Spaces", "Gallery", "Contact"]);

  setText(".hero .eyebrow", "Country estate for sale · Sesquilé");
  setHTML("#hero-title", "Life overlooking Tominé<br />changes your perspective.");
  setText(
    ".hero-copy",
    "A 68,889 sq ft country estate surrounded by nature, with exceptional views of the reservoir."
  );
  setTexts(".hero-actions .button", ["Explore the property", "Message on WhatsApp"]);
  setAttribute(".price-card", "aria-label", "Property price");
  setText(".price-card span", "Sale price");
  setText(".price-card strong", "$580,000 USD");
  setText(".price-card small", "United States dollars · No HOA fee");
  setAttribute(".scroll-cue", "aria-label", "Continue to the property description");
  setText(".scroll-cue span", "Discover it");

  setAttribute(".quick-facts", "aria-label", "Key property facts");
  setTexts(".quick-facts strong", ["68,889 sq ft", "4,521 sq ft", "4 + loft", "5 bathrooms", "15 vehicles"]);
  setTexts(".quick-facts span", [
    "private lot",
    "main house",
    "bedrooms",
    "for complete comfort",
    "parking capacity"
  ]);

  setText("#propiedad .section-heading .eyebrow", "Complete country living");
  setText("#propiedad .section-heading h2", "Much more than a home with a remarkable view.");
  setText(
    "#propiedad .lead",
    "Expansive gardens, social spaces, wellness and sports come together in a property designed for family life and entertaining friends."
  );
  setText(
    "#propiedad .intro-copy > p:nth-of-type(2)",
    "Located in the countryside of Sesquilé, approximately 5 minutes from town and 50 minutes from Bogotá. The main house is complemented by a separate 646 sq ft caretaker’s cottage, storage room, laundry room and generous service areas."
  );
  setText(".location-note strong", "Sesquilé, Cundinamarca, Colombia");
  setText(".location-note small", "On the road to Guatavita · Views of Tominé Reservoir");
  setText(".nearby-note span", "Nearby Attractions");
  setText(
    ".nearby-note p",
    "The region also offers mountain biking and water sports, including kayaking, jet skiing and sailing on Tominé Reservoir, or at Sisga Reservoir approximately 25 minutes away."
  );

  setTexts(".story-overlay span", ["01 · The view", "02 · Sports", "03 · Wellness", "04 · Gatherings"]);
  setTexts(".story-overlay h3", [
    "The landscape enters the home.",
    "Your own private club, at home.",
    "Time to unwind.",
    "A pavilion made for celebrating."
  ]);
  setTexts(".story-overlay p", [
    "The living room, primary bedroom and terraces look directly over the reservoir.",
    "Tennis, basketball, five-a-side soccer and volleyball surrounded by scenery.",
    "A spa, hot tub, sauna and gym within the property.",
    "Board games, foosball and a separate BBQ area."
  ]);
  setAttributes(".story-card img", "alt", [
    "Main living room with large windows overlooking Tominé Reservoir",
    "Tennis court with Tominé Reservoir in the background",
    "Bright private spa with hot tub and mountain views",
    "Game pavilion with foosball and reservoir views"
  ]);

  setText(".amenities-intro .eyebrow", "Everything included");
  setText("#amenities-title", "Space for every way of enjoying life.");
  setText(
    ".amenities-intro > p:last-child",
    "A large country estate, approximately 20 years old, with spaces for everyday life, relaxation and entertainment."
  );
  setTexts(".amenities-grid h3", ["Indoor living", "Wellness", "Recreation", "Conveniences"]);
  setTexts(".amenities-grid li", [
    "4 bedrooms + loft",
    "5 bathrooms",
    "2 living rooms and fireplace",
    "2 private studies",
    "Fully equipped kitchen",
    "Spa and hot tub",
    "Sauna",
    "Gym",
    "3 terraces",
    "Expansive gardens",
    "Tennis and basketball court",
    "Five-a-side soccer and volleyball court",
    "Game pavilion",
    "BBQ pavilion",
    "Bar and karaoke",
    "Parking for up to 15 vehicles",
    "646 sq ft caretaker’s cottage",
    "Separate laundry room",
    "Storage room",
    "No HOA fee"
  ]);

  setAttribute(
    ".aerial-image img",
    "alt",
    "Aerial view of the property with the 68,889-square-foot boundary outlined"
  );
  setText(".aerial-copy .eyebrow", "Aerial view");
  setText(".aerial-copy h2", "68,889 sq ft to breathe, play and take in the scenery.");
  setText(
    ".aerial-copy > p:not(.eyebrow)",
    "The lot brings together the main house, sports courts, gardens, parking areas and auxiliary buildings in a peaceful, private country setting."
  );
  setTexts(".aerial-copy dt", ["Main house", "Caretaker’s cottage", "HOA fee"]);
  setTexts(".aerial-copy dd", ["4,521 sq ft", "646 sq ft", "$0"]);

  setText(".gallery-heading .eyebrow", "Tour the property");
  setText("#gallery-title", "Every room comes with a view.");
  setText(".gallery-heading > p", "Select a photograph to view it full size.");
  setAttribute(".gallery-filters", "aria-label", "Filter photographs");
  setTexts(".filter-button", ["All", "Exterior and views", "Interiors", "Wellness", "Recreation"]);

  setAttribute(".contact-photo", "aria-label", "Sunset over Tominé Reservoir");
  setText(".contact-panel .eyebrow", "Schedule a visit");
  setHTML(".contact-panel h2", "Come see<br />your next property.");
  setText(
    ".contact-panel > p:not(.eyebrow)",
    "Message us on WhatsApp for more information or to schedule a visit to the property."
  );
  setTexts(".contact-options span", ["WhatsApp · Colombia", "WhatsApp · United States"]);
  setText(".contact-note", "Please contact us through WhatsApp only.");

  setText(".site-footer > div > span", "Country estate for sale · Sesquilé, Cundinamarca, Colombia");
  setHTML(".site-footer > p", '© <span id="current-year"></span> · Information subject to verification.');
  setText(".whatsapp-float b", "WhatsApp");
  setAttribute(".whatsapp-float", "aria-label", "Ask about the property on WhatsApp");

  setAttribute(".lightbox", "aria-label", "Photo viewer");
  setAttribute(".lightbox-close", "aria-label", "Close photograph");
  setAttribute(".lightbox-prev", "aria-label", "Previous photograph");
  setAttribute(".lightbox-next", "aria-label", "Next photograph");

  const englishMessage = encodeURIComponent(
    "Hello, I would like more information about the country estate for sale in Sesquilé."
  );
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    const number = link.href.match(/wa\.me\/(\d+)/)?.[1];
    if (number) link.href = `https://wa.me/${number}?text=${englishMessage}`;
  });
}

let visibleItems = galleryItems;
let currentIndex = 0;

function renderGallery(filter = "all") {
  visibleItems = filter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.category === filter);

  galleryGrid.innerHTML = "";
  const fragment = document.createDocumentFragment();

  visibleItems.forEach((item, index) => {
    const translatedCaption = galleryCaption(item);
    const button = document.createElement("button");
    button.className = "gallery-card";
    button.type = "button";
    button.setAttribute(
      "aria-label",
      isEnglish ? `View photograph: ${translatedCaption}` : `Ver fotografía: ${translatedCaption}`
    );
    button.dataset.index = index;

    const image = document.createElement("img");
    image.src = item.src;
    image.alt = translatedCaption;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("span");
    caption.textContent = translatedCaption;

    button.append(image, caption);
    fragment.append(button);
  });

  galleryGrid.append(fragment);
}

function showImage(index) {
  currentIndex = (index + visibleItems.length) % visibleItems.length;
  const item = visibleItems[currentIndex];
  const translatedCaption = galleryCaption(item);
  lightboxImage.src = item.src;
  lightboxImage.alt = translatedCaption;
  lightboxCaption.textContent = isEnglish
    ? `${translatedCaption} · ${currentIndex + 1} of ${visibleItems.length}`
    : `${translatedCaption} · ${currentIndex + 1} de ${visibleItems.length}`;
}

function openLightbox(index) {
  showImage(index);
  lightbox.showModal();
  document.body.classList.add("lightbox-open");
}

function closeLightbox() {
  lightbox.close();
}

galleryGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".gallery-card");
  if (card) openLightbox(Number(card.dataset.index));
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    renderGallery(button.dataset.filter);
  });
});

closeButton.addEventListener("click", closeLightbox);
previousButton.addEventListener("click", () => showImage(currentIndex - 1));
nextButton.addEventListener("click", () => showImage(currentIndex + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

lightbox.addEventListener("close", () => {
  document.body.classList.remove("lightbox-open");
  lightboxImage.src = "";
});

lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showImage(currentIndex - 1);
  if (event.key === "ArrowRight") showImage(currentIndex + 1);
});

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  mainNav.classList.remove("open");
  document.body.classList.remove("menu-open");
  updateMenuLabel(false);
}

function updateMenuLabel(isOpen) {
  setText(
    ".menu-toggle .sr-only",
    isEnglish
      ? (isOpen ? "Close menu" : "Open menu")
      : (isOpen ? "Cerrar menú" : "Abrir menú")
  );
}

menuButton.addEventListener("click", () => {
  const willOpen = menuButton.getAttribute("aria-expanded") === "false";
  menuButton.setAttribute("aria-expanded", String(willOpen));
  mainNav.classList.toggle("open", willOpen);
  document.body.classList.toggle("menu-open", willOpen);
  updateMenuLabel(willOpen);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reducedMotion || !("IntersectionObserver" in window)) {
  document.querySelectorAll(".reveal").forEach((item) => item.classList.add("visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
}

configureLanguageSwitch();
if (isEnglish) applyEnglishContent();
updateMenuLabel(false);
document.querySelector("#current-year").textContent = new Date().getFullYear();
renderGallery();
