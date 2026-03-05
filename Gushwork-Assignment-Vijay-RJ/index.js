/* ======================================================
   STICKY HEADER
====================================================== */

const header = document.querySelector(".header");
const hero = document.querySelector(".hero");

let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  const heroHeight = hero.offsetHeight;

  if (currentScroll > heroHeight && currentScroll > lastScroll) {
    header.classList.add("show-header");
  } else if (currentScroll < lastScroll) {
    header.classList.remove("show-header");
  }

  lastScroll = currentScroll;
});


/* ======================================================
   IMAGE ZOOM
====================================================== */

const mainImage = document.getElementById("mainImage");
const container = document.getElementById("imageContainer");
const lens = document.getElementById("lens");
const preview = document.getElementById("zoomPreview");

function showZoom() {
  lens.style.display = "block";
  preview.style.display = "block";
  preview.style.backgroundImage = `url(${mainImage.src})`;
}

function hideZoom() {
  lens.style.display = "none";
  preview.style.display = "none";
}

container.addEventListener("mouseenter", showZoom);
container.addEventListener("mouseleave", hideZoom);
container.addEventListener("mousemove", moveLens);

function moveLens(e) {
  const rect = container.getBoundingClientRect();

  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;

  const lensWidth = lens.offsetWidth;
  const lensHeight = lens.offsetHeight;

  /* keep lens inside image */

  x = Math.max(lensWidth / 2, Math.min(x, rect.width - lensWidth / 2));
  y = Math.max(lensHeight / 2, Math.min(y, rect.height - lensHeight / 2));

  lens.style.left = `${x - lensWidth / 2}px`;
  lens.style.top = `${y - lensHeight / 2}px`;

  /* zoom ratio */

  const zoomX = preview.offsetWidth / lensWidth;
  const zoomY = preview.offsetHeight / lensHeight;

  preview.style.backgroundSize =
    `${rect.width * zoomX}px ${rect.height * zoomY}px`;

  preview.style.backgroundPosition =
    `-${(x * zoomX) - preview.offsetWidth / 2}px -${(y * zoomY) - preview.offsetHeight / 2}px`;
}


/* ======================================================
   IMAGE CAROUSEL
====================================================== */

const images = [
  "assets/carousel-img.jpg",
  "assets/carousel-img.jpg",
  "assets/carousel-img.jpg",
  "assets/carousel-img.jpg",
  "assets/carousel-img.jpg"
];

let currentIndex = 0;

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const thumbnails = document.querySelectorAll(".thumb");

function updateImage() {
  mainImage.src = images[currentIndex];

  /* update zoom preview */
  preview.style.backgroundImage = `url(${mainImage.src})`;

  /* update active thumbnail */
  thumbnails.forEach((thumb, index) => {
    thumb.classList.toggle("active", index === currentIndex);
  });

  /* reset zoom lens */
  lens.style.display = "none";
}

/* next image */

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
});

/* previous image */

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
});

/* thumbnail click */

thumbnails.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    currentIndex = index;
    updateImage();
  });
});