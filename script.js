const body = document.body;
const palettes = ["moss", "deep", "ocean", "orchid"];
let paletteIndex = 0;
document.getElementById("paletteToggle").addEventListener("click", () => {
  paletteIndex = (paletteIndex + 1) % palettes.length;
  body.dataset.palette = palettes[paletteIndex];
});

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".work-card");
filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    const category = filter.dataset.filter;
    cards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

const dialog = document.getElementById("workDialog");
const dialogArt = document.getElementById("dialogArt");
cards.forEach((card) => {
  card.addEventListener("click", () => {
    document.getElementById("dialogTitle").textContent = card.dataset.title;
    document.getElementById("dialogYear").textContent = `PROJECT / ${card.dataset.year}`;
    document.getElementById("dialogMedium").textContent = card.dataset.medium;
    document.getElementById("dialogDescription").textContent = card.dataset.description;
    dialogArt.className = `dialog-art art-${card.dataset.art}`;
    dialog.showModal();
  });
});
document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
