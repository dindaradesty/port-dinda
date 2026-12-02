document.querySelectorAll(".experience-card").forEach((card) => {
  const photoFrame = card.querySelector(".experience-photo");
  const photos = Array.from(photoFrame.querySelectorAll("img"));
  const previousButton = card.querySelector(".experience-photo-prev");
  const nextButton = card.querySelector(".experience-photo-next");
  const counter = card.querySelector(".experience-photo-counter");
  let activePhotoIndex = 0;

  const showPhoto = (index) => {
    activePhotoIndex = (index + photos.length) % photos.length;
    photos.forEach((image, imageIndex) => {
      image.hidden = imageIndex !== activePhotoIndex;
    });
    counter.textContent = `${String(activePhotoIndex + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;

    if (
      photos[activePhotoIndex].complete &&
      photos[activePhotoIndex].naturalWidth > 0
    ) {
      photoFrame.classList.add("has-image");
    } else {
      photoFrame.classList.remove("has-image");
    }
  };

  photos.forEach((image) => {
    image.addEventListener("load", () => {
      if (image === photos[activePhotoIndex]) {
        photoFrame.classList.add("has-image");
      }
    });
    image.addEventListener("error", () => {
      image.hidden = true;
      if (image === photos[activePhotoIndex]) {
        photoFrame.classList.remove("has-image");
      }
    });
  });

  previousButton.addEventListener("click", () =>
    showPhoto(activePhotoIndex - 1),
  );
  nextButton.addEventListener("click", () => showPhoto(activePhotoIndex + 1));
  showPhoto(0);
});

const lightbox = document.querySelector(".lightbox");
const lightboxArt = document.querySelector(".lightbox-art");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxCaption = document.querySelector(".lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");
let lastPhotoTrigger;

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  lastPhotoTrigger?.focus();
}

const cimoryPhotos = [
  {
    filename: "cimory1.jpg",
    alt: "Windmill and colorful barn at the entrance to Cimory Dairyland.",
    title: "A Welcome at the Windmill",
    caption:
      "A bright blue sky frames the park's red barn and its tall yellow windmill.",
  },
  {
    filename: "cimory2.jpg",
    alt: "White ducks and duck decorations beside a garden stream.",
    title: "Ducks by the Garden Stream",
    caption:
      "White ducks wander across the lawn among playful duck figures and a rocky stream.",
  },
  {
    filename: "cimory3.jpg",
    alt: "A row of cows looking out from their shelter.",
    title: "A Row of Curious Cows",
    caption:
      "Cows gather behind the rail in a leafy shelter, each with a colorful ear tag.",
  },
  {
    filename: "cimory4.jpg",
    alt: "Colorful wooden signpost pointing to attractions around the park.",
    title: "Which Way to Explore?",
    caption:
      "A cheerful signpost points toward the Moo Moo Train, Donkey Ranch, windmills, and more.",
  },
  {
    filename: "cimory5.jpg",
    alt: "A small orange animal on a log path inside its enclosure.",
    title: "A Quiet Moment on the Logs",
    caption:
      "A small orange animal pauses on a rustic log walkway inside its habitat.",
  },
  {
    filename: "cimory6.jpg",
    alt: "Two miniature ponies in a grassy paddock behind white fences.",
    title: "Ponies at Miniature Pony Land",
    caption:
      "Two miniature ponies explore their sunny paddock, with the barn just beyond the fence.",
  },
  {
    filename: "cimory7.jpg",
    alt: "An educational sign about the Sumatran porcupine.",
    title: "Meet the Sumatran Porcupine",
    caption:
      "A colorful 'Did You Know' display shares facts about the Sumatran porcupine.",
  },
  {
    filename: "cimory8.jpg",
    alt: "Cimory Dairyland Farm Theme Park building with a windmill and green gardens.",
    title: "The Dairyland Farmhouse",
    caption:
      "The park's farmhouse, windmill, and neatly trimmed gardens stand out against the blue sky.",
  },
];

const kebunRayaPhotos = [
  {
    filename: "krb-1.jpg",
    alt: "A quiet stone bench beneath the trees in a sunlit garden.",
    title: "A Pause in the Shade",
    caption:
      "A simple stone bench rests beneath the tall trees, surrounded by dappled afternoon light.",
  },
  {
    filename: "krb-2.jpg",
    alt: "A Kebun Raya Bogor map board marked 'Anda Berada Disini'.",
    title: "Finding Our Way",
    caption:
      "The garden map marks the spot with an 'Anda Berada Disini' sign and points out nearby paths and attractions.",
  },
  {
    filename: "krb-3.jpg",
    alt: "A botanical identification sign on the textured trunk of a tree.",
    title: "A Name Among the Bark",
    caption:
      "A weathered botanical plaque identifies the tree, set against its rugged, thorny-looking trunk.",
  },
  {
    filename: "krb-4.jpg",
    alt: "A tabby cat stretching on the garden path.",
    title: "A Garden Visitor",
    caption:
      "A relaxed tabby stretches out on the warm pavement, taking a break along the garden path.",
  },
  {
    filename: "krb-5.jpg",
    alt: "Looking up through the spreading branches of a large tree.",
    title: "Canopy Above",
    caption:
      "Branches and green leaves reach across the sky, turning the view upward into a canopy of shade.",
  },
  {
    filename: "krb-6.jpg",
    alt: "White shoes beside a shallow stream scattered with fallen flowers.",
    title: "By the Flower-Lined Water",
    caption:
      "A pair of white shoes pauses at the stream's edge while small fallen flowers gather along the stone bank.",
  },
  {
    filename: "krb-7.jpg",
    alt: "A shallow garden stream flowing between rocks and fallen flowers.",
    title: "Flowers Along the Stream",
    caption:
      "Clear water winds between mossy rocks as fallen flowers dot the banks and float downstream.",
  },
  {
    filename: "krb-8.jpg",
    alt: "The exterior of the Griya Anggrek building among garden trees.",
    title: "At Griya Anggrek",
    caption:
      "The Griya Anggrek sign curves across the building's facade, framed by the garden canopy.",
  },
  {
    filename: "krb-9.jpg",
    alt: "Illustrated orchid information panels inside the orchid house.",
    title: "Stories of the Orchid",
    caption:
      "Botanical illustrations and information panels introduce the shapes and varieties of orchids.",
  },
  {
    filename: "krb-10.jpg",
    alt: "A glass display case with a lush miniature tropical plant habitat.",
    title: "A World Behind Glass",
    caption:
      "A planted glass enclosure recreates a dense tropical habitat, with specimen cards arranged below.",
  },
  {
    filename: "krb-11.jpg",
    alt: "Potted plants by the tall windows inside the garden building.",
    title: "Greenhouse Light",
    caption:
      "Potted greenery lines the tall windows, bringing the garden into a quiet indoor walkway.",
  },
];

const photoCollections = [
  {
    id: "cimory",
    name: "Cimory Dairyland",
    label: "CIMORY",
    folder: "cimory-dairyland",
    photos: cimoryPhotos,
  },
  {
    id: "krb",
    name: "Kebun Raya Bogor",
    label: "KRB",
    folder: "kebun-raya-bogor",
    photos: kebunRayaPhotos,
  },
];

photoCollections.forEach((collection) => {
  const cover = document.querySelector(`#${collection.id}-cover`);
  const gallery = document.querySelector(`#${collection.id}-gallery`);
  const heading = gallery.querySelector("h3");
  const backButton = gallery.querySelector(".collection-back");
  const contactSheet = gallery.querySelector(".contact-sheet");
  const coverArt = cover.querySelector(".collection-cover-art");

  collection.photos.forEach((photo, index) => {
    const frame = document.createElement("button");
    frame.className = "photo-frame";
    frame.type = "button";
    frame.dataset.title = photo.title;
    frame.dataset.caption = photo.caption;
    frame.dataset.alt = photo.alt;
    frame.dataset.placeholder = photo.filename;
    frame.dataset.photoFolder = collection.name;
    frame.setAttribute("aria-label", `Open ${photo.title}`);

    const placeholder = document.createElement("span");
    placeholder.className = "photo-art photo-placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    const placeholderText = document.createElement("span");
    placeholderText.textContent = `PHOTO PLACEHOLDER / ${photo.filename}`;
    placeholder.append(placeholderText);

    const label = document.createElement("span");
    label.textContent = `${String(index + 1).padStart(2, "0")} / ${collection.label}`;
    frame.append(placeholder, label);
    contactSheet.append(frame);

    const image = new Image();
    image.alt = photo.alt;
    image.className = "photo-art photo-image";
    image.decoding = "async";
    image.onload = () => {
      placeholder.replaceWith(image);
      if (index === 0) {
        const coverImage = image.cloneNode();
        coverImage.className = "collection-cover-image";
        coverArt.classList.add("has-image");
        coverArt.prepend(coverImage);
      }
    };
    image.src = `assets/images/photography/${collection.folder}/${photo.filename}`;
  });

  cover.addEventListener("click", () => {
    cover.hidden = true;
    cover.setAttribute("aria-expanded", "true");
    gallery.hidden = false;
    heading.focus();
  });

  backButton.addEventListener("click", () => {
    gallery.hidden = true;
    cover.hidden = false;
    cover.setAttribute("aria-expanded", "false");
    cover.focus();
  });

  contactSheet.addEventListener("click", (event) => {
    const photo = event.target.closest(".photo-frame");
    if (!photo) return;

    lastPhotoTrigger = photo;
    lightboxTitle.textContent = photo.dataset.title;
    lightboxCaption.textContent = photo.dataset.caption;
    lightboxArt.replaceChildren();
    const photoImage = photo.querySelector(".photo-image");
    if (photoImage) {
      const enlargedImage = document.createElement("img");
      enlargedImage.className = "lightbox-image";
      enlargedImage.src = photoImage.src;
      enlargedImage.alt = photo.dataset.alt;
      lightboxArt.append(enlargedImage);
    } else {
      const placeholder = document.createElement("p");
      placeholder.className = "lightbox-placeholder";
      placeholder.textContent = `Photo coming soon — add ${photo.dataset.placeholder} to the ${photo.dataset.photoFolder} photo folder.`;
      lightboxArt.append(placeholder);
    }
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

const pdlSlides = [
  {
    src: "assets/images/pdl-abu.jpg",
    alt: "Front and back views of the Paskibra PDL in ash grey",
    caption: "Ash grey — front and back view.",
  },
  {
    src: "assets/images/pdl-merah.jpg",
    alt: "Front and back views of the Paskibra PDL in maroon red",
    caption: "Maroon red — front and back view.",
  },
  {
    src: "assets/images/pdl-coklat.jpg",
    alt: "Front and back views of the Paskibra PDL in brown",
    caption: "Brown — front and back view.",
  },
  {
    src: "assets/images/celana-pdl.jpg",
    alt: "Right and left side views of the matching PDL trousers",
    caption: "Matching PDL trousers — right and left side view.",
  },
];
const pdlModal = document.querySelector(".pdl-modal");
const pdlModalImage = document.querySelector(".pdl-modal-image");
const pdlModalCaption = document.querySelector(".pdl-modal-caption");
const pdlModalCount = document.querySelector(".pdl-viewer-count");
const pdlModalClose = document.querySelector(".pdl-modal-close");
const pdlPrevious = document.querySelector(".pdl-previous");
const pdlNext = document.querySelector(".pdl-next");
const pdlThumbnails = document.querySelector(".pdl-modal-thumbnails");
const pdlOpenButtons = document.querySelectorAll(
  ".apparel-card:not(.brand-guidelines-card) .pdl-cover, .apparel-card:not(.brand-guidelines-card) .pdl-open-link",
);
let currentPdlSlide = 0;
let lastPdlTrigger;
let pdlTouchStartX = null;

function renderPdlSlide(index) {
  currentPdlSlide = (index + pdlSlides.length) % pdlSlides.length;
  const slide = pdlSlides[currentPdlSlide];
  pdlModalImage.src = slide.src;
  pdlModalImage.alt = slide.alt;
  pdlModalImage.classList.remove("is-changing");
  void pdlModalImage.offsetWidth;
  pdlModalImage.classList.add("is-changing");
  pdlModalCaption.textContent = slide.caption;
  pdlModalCount.textContent = `${String(currentPdlSlide + 1).padStart(2, "0")} / ${String(pdlSlides.length).padStart(2, "0")}`;
  pdlThumbnails.querySelectorAll(".pdl-modal-thumb").forEach((thumbnail, i) => {
    const isActive = i === currentPdlSlide;
    thumbnail.classList.toggle("is-active", isActive);
    thumbnail.setAttribute("aria-pressed", String(isActive));
  });
}

pdlSlides.forEach((slide, index) => {
  const thumbnail = document.createElement("button");
  thumbnail.className = "pdl-modal-thumb";
  thumbnail.type = "button";
  thumbnail.setAttribute("aria-label", `Show design ${index + 1}`);
  thumbnail.setAttribute("aria-pressed", "false");
  const image = document.createElement("img");
  image.src = slide.src;
  image.alt = "";
  image.decoding = "async";
  thumbnail.append(image);
  thumbnail.addEventListener("click", () => renderPdlSlide(index));
  pdlThumbnails.append(thumbnail);
});

function openPdlGallery(trigger) {
  lastPdlTrigger = trigger;
  renderPdlSlide(0);
  pdlModal.hidden = false;
  document.body.style.overflow = "hidden";
  pdlModalClose.focus();
}

function closePdlGallery() {
  pdlModal.hidden = true;
  document.body.style.overflow = "";
  lastPdlTrigger?.focus();
}

pdlOpenButtons.forEach((button) => {
  button.addEventListener("click", () => openPdlGallery(button));
});

const brandGuidelinesSlides = [
  {
    alt: "ANDÉ brand guidelines cover with its mountain-inspired logo and Andean landscape.",
    title: "ANDÉ — Brand Guidelines",
    caption:
      "The cover introduces ANDÉ, a brand rooted in the Andes, with its mountain mark and a woven-pattern border.",
  },
  {
    alt: "Introduction page with Andean culture and landscape photography.",
    title: "Introduction",
    caption:
      "An opening spread brings together Andean people, textile craft, and mountain landscapes.",
  },
  {
    alt: "Brand story explaining the Andes and their influence on the identity.",
    title: "The Andes",
    caption:
      "This page connects the Andes' dramatic landscape and cultural heritage to the strength and warmth of the ANDÉ identity.",
  },
  {
    alt: "Brand story about Quechua culture, community, and ancestral traditions.",
    title: "Quechua Culture",
    caption:
      "The identity draws on Quechua values of community, reciprocity, respect for nature, and enduring tradition.",
  },
  {
    alt: "Tone-of-voice scales balancing traditional and modern brand qualities.",
    title: "Tone of Voice",
    caption:
      "Four scales define the brand voice: traditional yet modern, formal yet casual, premium yet approachable, and expressive.",
  },
  {
    alt: "Logo section divider featuring Andean people and landscape photography.",
    title: "Logo",
    caption:
      "A photographic section opener introduces the logo chapter with scenes of Andean craft, music, and everyday life.",
  },
  {
    alt: "Main ANDÉ mountain logo with an explanation of its geometric form.",
    title: "Main Logo",
    caption:
      "The primary mark combines the silhouette of mountain peaks with geometric lines inspired by traditional Quechua weaving.",
  },
  {
    alt: "Three logo concept panels labeled Mountain, Geometry, and Connection.",
    title: "Logo Concepts",
    caption:
      "Mountain, Geometry, and Connection explain the landscape, textile patterns, and community ideas behind the symbol.",
  },
  {
    alt: "Clear-space diagram showing the minimum space around the ANDÉ logo.",
    title: "White Space",
    caption:
      "A measured clear-space guide protects the logo's visibility and legibility across different layouts.",
  },
  {
    alt: "Examples of the ANDÉ logo at large, medium, small, and minimum sizes.",
    title: "Mark Logo Scale",
    caption:
      "The scale guide shows minimum logo sizes so its distinctive lines remain clear in digital applications.",
  },
  {
    alt: "Approved ANDÉ logo combinations on light, dark, rust, and photographic backgrounds.",
    title: "Permissible Designs",
    caption:
      "Approved logo treatments maintain the official colors, proportions, contrast, and legibility across backgrounds.",
  },
  {
    alt: "Examples of distorted, rotated, blurry, and shadowed logos marked as prohibited.",
    title: "Prohibited Designs",
    caption:
      "Examples show what to avoid: changing the logo's proportions or orientation, using low-quality artwork, or adding effects.",
  },
  {
    alt: "Typography and color chapter divider with Andean culture photographs.",
    title: "Typography & Color",
    caption:
      "A new chapter pairs community and textile imagery with the brand's typography and color system.",
  },
  {
    alt: "Typography specimen comparing Lora and Poppins typefaces.",
    title: "The Voice of ANDÉ",
    caption:
      "Lora adds a traditional editorial character, while Poppins brings a clean, contemporary voice to the identity.",
  },
  {
    alt: "ANDÉ primary, secondary, and supporting color palette with color names and hex codes.",
    title: "The ANDÉ Palette",
    caption:
      "Deep rust and warm cream anchor a palette supported by terracotta, ochre, olive green, dark earth, slate blue, and charcoal.",
  },
  {
    alt: "Andean weaving pattern and the zigzag, diamond, and line graphic elements it inspires.",
    title: "Inspired by Weaving",
    caption:
      "A woven textile motif is distilled into zigzag, diamond, and line elements for a flexible graphic language.",
  },
  {
    alt: "ANDÉ moodboard combining mountain scenery, woven textiles, people, and brand colors.",
    title: "Moodboard",
    caption:
      "The moodboard gathers landscape, textiles, community, and color references into one visual direction.",
  },
  {
    alt: "Brand application divider showing the ANDÉ logo on a patterned tote bag.",
    title: "Application of Patterns",
    caption:
      "A patterned border and logo are applied to a canvas tote, showing how the identity can extend to products.",
  },
  {
    alt: "Implementation chapter divider with Andean people and craft photography.",
    title: "Implementation",
    caption:
      "The implementation chapter moves from brand rules into examples of the identity in everyday settings.",
  },
  {
    alt: "Cream ANDÉ T-shirt mockup with a chest logo and woven-pattern trim.",
    title: "Branded T-Shirt",
    caption:
      "A cream T-shirt carries the mountain mark on the chest and a woven motif along the sleeves and hem.",
  },
  {
    alt: "Large ANDÉ brand banner displayed on the exterior wall of a building.",
    title: "Outdoor Brand Sign",
    caption:
      "The logo, tagline, and woven border come together on a large exterior sign.",
  },
  {
    alt: "ANDÉ branded stationery and printed materials arranged on a table.",
    title: "Brand Stationery",
    caption:
      "Printed pieces use a consistent combination of the logo, warm paper, rust accents, and woven patterns.",
  },
  {
    alt: "Closing ANDÉ brand page with a group in traditional clothing in an Andean landscape.",
    title: "Allin Kawsay",
    caption:
      "The closing page celebrates community in the Andes with the phrase 'Allin Kawsay' — live in perfect harmony.",
  },
].map((slide, index) => ({
  ...slide,
  src: `assets/images/brand-guidelines/bg-${index + 1}.png`,
}));

const brandGuidelinesModal = document.querySelector(".brand-guidelines-modal");
const brandGuidelinesImage = document.querySelector(".brand-guidelines-image");
const brandGuidelinesCaption = document.querySelector(
  ".brand-guidelines-caption",
);
const brandGuidelinesCount = document.querySelector(".brand-guidelines-count");
const brandGuidelinesClose = document.querySelector(".brand-guidelines-close");
const brandGuidelinesThumbnails = document.querySelector(
  ".brand-guidelines-thumbnails",
);
const brandGuidelinesOpenButtons = document.querySelectorAll(
  ".brand-guidelines-cover, .brand-guidelines-open",
);
let currentBrandGuidelinesSlide = 0;
let lastBrandGuidelinesTrigger;
let brandGuidelinesTouchStartX = null;

function renderBrandGuidelinesSlide(index) {
  currentBrandGuidelinesSlide =
    (index + brandGuidelinesSlides.length) % brandGuidelinesSlides.length;
  const slide = brandGuidelinesSlides[currentBrandGuidelinesSlide];
  brandGuidelinesImage.src = slide.src;
  brandGuidelinesImage.alt = slide.alt;
  brandGuidelinesImage.classList.remove("is-changing");
  void brandGuidelinesImage.offsetWidth;
  brandGuidelinesImage.classList.add("is-changing");
  brandGuidelinesCaption.textContent = slide.caption;
  brandGuidelinesCount.textContent = `${String(currentBrandGuidelinesSlide + 1).padStart(2, "0")} / ${String(brandGuidelinesSlides.length).padStart(2, "0")}`;
  brandGuidelinesThumbnails
    .querySelectorAll(".pdl-modal-thumb")
    .forEach((thumbnail, thumbnailIndex) => {
      const isActive = thumbnailIndex === currentBrandGuidelinesSlide;
      thumbnail.classList.toggle("is-active", isActive);
      thumbnail.setAttribute("aria-pressed", String(isActive));
      if (isActive) thumbnail.scrollIntoView({ block: "nearest" });
    });
}

brandGuidelinesSlides.forEach((slide, index) => {
  const thumbnail = document.createElement("button");
  thumbnail.className = "pdl-modal-thumb";
  thumbnail.type = "button";
  thumbnail.setAttribute(
    "aria-label",
    `Show page ${index + 1}: ${slide.title}`,
  );
  thumbnail.setAttribute("aria-pressed", "false");
  const image = document.createElement("img");
  image.src = slide.src;
  image.alt = "";
  image.decoding = "async";
  thumbnail.append(image);
  thumbnail.addEventListener("click", () => renderBrandGuidelinesSlide(index));
  brandGuidelinesThumbnails.append(thumbnail);
});

function openBrandGuidelinesGallery(trigger) {
  lastBrandGuidelinesTrigger = trigger;
  renderBrandGuidelinesSlide(0);
  brandGuidelinesModal.hidden = false;
  document.body.style.overflow = "hidden";
  brandGuidelinesClose.focus();
}

function closeBrandGuidelinesGallery() {
  brandGuidelinesModal.hidden = true;
  document.body.style.overflow = "";
  lastBrandGuidelinesTrigger?.focus();
}

brandGuidelinesOpenButtons.forEach((button) => {
  button.addEventListener("click", () => openBrandGuidelinesGallery(button));
});

brandGuidelinesClose.addEventListener("click", closeBrandGuidelinesGallery);
brandGuidelinesModal.addEventListener("click", (event) => {
  if (event.target === brandGuidelinesModal) closeBrandGuidelinesGallery();
});
brandGuidelinesModal
  .querySelector(".brand-guidelines-previous")
  .addEventListener("click", () =>
    renderBrandGuidelinesSlide(currentBrandGuidelinesSlide - 1),
  );
brandGuidelinesModal
  .querySelector(".brand-guidelines-next")
  .addEventListener("click", () =>
    renderBrandGuidelinesSlide(currentBrandGuidelinesSlide + 1),
  );
brandGuidelinesModal
  .querySelector(".brand-guidelines-viewer")
  .addEventListener("touchstart", (event) => {
    brandGuidelinesTouchStartX = event.changedTouches[0].clientX;
  });
brandGuidelinesModal
  .querySelector(".brand-guidelines-viewer")
  .addEventListener("touchend", (event) => {
    if (brandGuidelinesTouchStartX === null) return;
    const swipeDistance =
      event.changedTouches[0].clientX - brandGuidelinesTouchStartX;
    brandGuidelinesTouchStartX = null;
    if (Math.abs(swipeDistance) < 45) return;
    renderBrandGuidelinesSlide(
      currentBrandGuidelinesSlide + (swipeDistance < 0 ? 1 : -1),
    );
  });

const nekakulturModal = document.querySelector(".nekakultur-modal");
const nekakulturModalClose = document.querySelector(".nekakultur-modal-close");
const nekakulturOpenButton = document.querySelector(".nekakultur-cover");
const nekakulturImage = document.querySelector(".nekakultur-laptop-screen img");
const nekakulturSlideCount = document.querySelector(".nekakultur-slide-count");
const nekakulturPrevious = document.querySelector(".nekakultur-previous");
const nekakulturNext = document.querySelector(".nekakultur-next");
const nekakulturSlides = [
  {
    src: "assets/images/nk-welcome.jpg",
    alt: "Nekakultur welcome page",
  },
  {
    src: "assets/images/nk-login.jpg",
    alt: "Nekakultur login page",
  },
  {
    src: "assets/images/nk-daerah.jpg",
    alt: "Nekakultur regional culture page",
  },
  {
    src: "assets/images/nk-tari.jpg",
    alt: "Nekakultur traditional dance page",
  },
  {
    src: "assets/images/nk-pakaian.jpg",
    alt: "Nekakultur traditional clothing page",
  },
  {
    src: "assets/images/nk-alat.jpg",
    alt: "Nekakultur traditional instruments page",
  },
  {
    src: "assets/images/nk-makanan.jpg",
    alt: "Nekakultur traditional food page",
  },
  {
    src: "assets/images/nk-kuis.jpg",
    alt: "Nekakultur culture quiz page",
  },
];
let currentNekakulturSlide = 0;
let lastNekakulturTrigger;

function renderNekakulturSlide(index) {
  currentNekakulturSlide =
    (index + nekakulturSlides.length) % nekakulturSlides.length;
  const slide = nekakulturSlides[currentNekakulturSlide];
  nekakulturImage.src = slide.src;
  nekakulturImage.alt = slide.alt;
  nekakulturSlideCount.textContent = `${String(currentNekakulturSlide + 1).padStart(2, "0")} / ${String(nekakulturSlides.length).padStart(2, "0")}`;
}

function openNekakulturModal(trigger) {
  lastNekakulturTrigger = trigger;
  renderNekakulturSlide(0);
  nekakulturModal.hidden = false;
  document.body.style.overflow = "hidden";
  nekakulturModalClose.focus();
}

function closeNekakulturModal() {
  nekakulturModal.hidden = true;
  document.body.style.overflow = "";
  lastNekakulturTrigger?.focus();
}

nekakulturOpenButton.addEventListener("click", () =>
  openNekakulturModal(nekakulturOpenButton),
);
nekakulturModalClose.addEventListener("click", closeNekakulturModal);
nekakulturModal.addEventListener("click", (event) => {
  if (event.target === nekakulturModal) closeNekakulturModal();
});
nekakulturPrevious.addEventListener("click", () =>
  renderNekakulturSlide(currentNekakulturSlide - 1),
);
nekakulturNext.addEventListener("click", () =>
  renderNekakulturSlide(currentNekakulturSlide + 1),
);

pdlPrevious.addEventListener("click", () =>
  renderPdlSlide(currentPdlSlide - 1),
);
pdlNext.addEventListener("click", () => renderPdlSlide(currentPdlSlide + 1));
pdlModalClose.addEventListener("click", closePdlGallery);
pdlModal.addEventListener("click", (event) => {
  if (event.target === pdlModal) closePdlGallery();
});
pdlModal
  .querySelector(".pdl-viewer")
  .addEventListener("touchstart", (event) => {
    pdlTouchStartX = event.changedTouches[0].clientX;
  });
pdlModal.querySelector(".pdl-viewer").addEventListener("touchend", (event) => {
  if (pdlTouchStartX === null) return;
  const swipeDistance = event.changedTouches[0].clientX - pdlTouchStartX;
  pdlTouchStartX = null;
  if (Math.abs(swipeDistance) < 45) return;
  renderPdlSlide(currentPdlSlide + (swipeDistance < 0 ? 1 : -1));
});

document.addEventListener("keydown", (event) => {
  if (!nekakulturModal.hidden) {
    if (event.key === "Escape") closeNekakulturModal();
    if (event.key === "ArrowLeft") {
      renderNekakulturSlide(currentNekakulturSlide - 1);
    }
    if (event.key === "ArrowRight") {
      renderNekakulturSlide(currentNekakulturSlide + 1);
    }
    if (event.key === "Tab") {
      const modalButtons = nekakulturModal.querySelectorAll(
        "button:not([disabled])",
      );
      const firstButton = modalButtons[0];
      const lastButton = modalButtons[modalButtons.length - 1];
      if (!nekakulturModal.contains(document.activeElement)) {
        event.preventDefault();
        firstButton.focus();
      } else if (event.shiftKey && document.activeElement === firstButton) {
        event.preventDefault();
        lastButton.focus();
      } else if (!event.shiftKey && document.activeElement === lastButton) {
        event.preventDefault();
        firstButton.focus();
      }
    }
    return;
  }
  if (!pdlModal.hidden) {
    if (event.key === "Escape") closePdlGallery();
    if (event.key === "ArrowLeft") renderPdlSlide(currentPdlSlide - 1);
    if (event.key === "ArrowRight") renderPdlSlide(currentPdlSlide + 1);
    if (event.key === "Tab") {
      const modalButtons = pdlModal.querySelectorAll("button:not([disabled])");
      const firstButton = modalButtons[0];
      const lastButton = modalButtons[modalButtons.length - 1];
      if (!pdlModal.contains(document.activeElement)) {
        event.preventDefault();
        firstButton.focus();
      } else if (event.shiftKey && document.activeElement === firstButton) {
        event.preventDefault();
        lastButton.focus();
      } else if (!event.shiftKey && document.activeElement === lastButton) {
        event.preventDefault();
        firstButton.focus();
      }
    }
    return;
  }
  if (!brandGuidelinesModal.hidden) {
    if (event.key === "Escape") closeBrandGuidelinesGallery();
    if (event.key === "ArrowLeft") {
      renderBrandGuidelinesSlide(currentBrandGuidelinesSlide - 1);
    }
    if (event.key === "ArrowRight") {
      renderBrandGuidelinesSlide(currentBrandGuidelinesSlide + 1);
    }
    if (event.key === "Tab") {
      const modalButtons = brandGuidelinesModal.querySelectorAll(
        "button:not([disabled])",
      );
      const firstButton = modalButtons[0];
      const lastButton = modalButtons[modalButtons.length - 1];
      if (!brandGuidelinesModal.contains(document.activeElement)) {
        event.preventDefault();
        firstButton.focus();
      } else if (event.shiftKey && document.activeElement === firstButton) {
        event.preventDefault();
        lastButton.focus();
      } else if (!event.shiftKey && document.activeElement === lastButton) {
        event.preventDefault();
        firstButton.focus();
      }
    }
    return;
  }
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((element) => revealObserver.observe(element));
document.querySelector("#current-year").textContent = new Date().getFullYear();

document.querySelectorAll(".portrait-image").forEach((image) => {
  if (image.complete && image.naturalWidth > 0) {
    image.parentElement.classList.add("has-image");
  } else {
    image.addEventListener("load", () => {
      image.parentElement.classList.add("has-image");
    });
  }
});
