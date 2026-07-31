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

let visibleItems = galleryItems;
let currentIndex = 0;

function renderGallery(filter = "all") {
  visibleItems = filter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.category === filter);

  galleryGrid.innerHTML = "";
  const fragment = document.createDocumentFragment();

  visibleItems.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = "gallery-card";
    button.type = "button";
    button.setAttribute("aria-label", `Ver fotografía: ${item.caption}`);
    button.dataset.index = index;

    const image = document.createElement("img");
    image.src = item.src;
    image.alt = item.caption;
    image.loading = "lazy";
    image.decoding = "async";

    const caption = document.createElement("span");
    caption.textContent = item.caption;

    button.append(image, caption);
    fragment.append(button);
  });

  galleryGrid.append(fragment);
}

function showImage(index) {
  currentIndex = (index + visibleItems.length) % visibleItems.length;
  const item = visibleItems[currentIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.caption;
  lightboxCaption.textContent = `${item.caption} · ${currentIndex + 1} de ${visibleItems.length}`;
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
}

menuButton.addEventListener("click", () => {
  const willOpen = menuButton.getAttribute("aria-expanded") === "false";
  menuButton.setAttribute("aria-expanded", String(willOpen));
  mainNav.classList.toggle("open", willOpen);
  document.body.classList.toggle("menu-open", willOpen);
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

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderGallery();
