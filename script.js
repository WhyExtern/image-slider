const slides = [
  { src: "images/1.jpg", alt: "Изображение 1 — закат в горах" },
  { src: "images/2.jpg", alt: "Изображение 2 — лесная тропа" },
  { src: "images/3.jpg", alt: "Изображение 3 — морской берег" },
  { src: "images/4.jpg", alt: "Изображение 4 — ночной город" },
  { src: "images/5.jpg", alt: "Изображение 5 — цветущее поле" },
];

const image = document.getElementById("slide");
const counter = document.getElementById("counter");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");

let currentIndex = 0;

function showSlide(index) {
  currentIndex = (index + slides.length) % slides.length;
  const slide = slides[currentIndex];

  image.classList.remove("is-visible");
  image.src = slide.src;
  image.alt = slide.alt;
  counter.textContent = 'Изображение ' + (currentIndex + 1) + ' из ' + slides.length;

  requestAnimationFrame(() => image.classList.add("is-visible"));
}

prevButton.addEventListener("click", () => showSlide(currentIndex - 1));
nextButton.addEventListener("click", () => showSlide(currentIndex + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showSlide(currentIndex - 1);
  if (event.key === "ArrowRight") showSlide(currentIndex + 1);
});

// Свайп для сенсорных устройств
let touchStartX = 0;

image.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

image.addEventListener("touchend", (event) => {
  const delta = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(delta) > 50) {
    showSlide(currentIndex + (delta < 0 ? 1 : -1));
  }
}, { passive: true });

image.addEventListener("error", () => {
  image.alt = "Изображение не загрузилось";
});

showSlide(currentIndex);
