const slides = [...document.querySelectorAll(".slide")];
const counter = document.querySelector("#counter");
const progress = document.querySelector("#progress");
let current = 0;

function show(index) {
  current = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
  counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  progress.style.width = `${((current + 1) / slides.length) * 100}%`;
  document.title = `${slides[current].dataset.title} - GAD Testlab`;
}

document.querySelector("#prev").addEventListener("click", () => show(current - 1));
document.querySelector("#next").addEventListener("click", () => show(current + 1));

window.addEventListener("keydown", (event) => {
  if (["ArrowRight", "PageDown", " "].includes(event.key)) show(current + 1);
  if (["ArrowLeft", "PageUp"].includes(event.key)) show(current - 1);
  if (event.key === "Home") show(0);
  if (event.key === "End") show(slides.length - 1);
});

show(0);
