const $ = (id) => document.getElementById(id);
const world = $("world"), warp = $("warp");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".planet").forEach((planet) => planet.addEventListener("click", () => {
  const { world: category, theme, name } = planet.dataset;
  const enter = () => {
    world.dataset.theme = theme;
    $("worldName").textContent = name;
    const matches = document.querySelectorAll(`.work-card[data-category="${category}"]`);
    $("worldList").replaceChildren(...[...matches].map((card) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = card.dataset.title;
      button.onclick = () => card.click();
      return button;
    }));
    world.showModal();
  };
  if (calm) return enter();
  warp.dataset.theme = theme;
  warp.classList.add("go");
  setTimeout(enter, 420);
  setTimeout(() => warp.classList.remove("go"), 720);
}));
$("back").onclick = () => world.close();

document.querySelectorAll(".feature").forEach((item) => item.addEventListener("click", () => {
  $("dialogTitle").textContent = item.dataset.title;
  $("dialogYear").textContent = "3D project";
  $("dialogMedium").textContent = "";
  $("dialogDescription").textContent = item.dataset.description;
  const img = item.querySelector("img");
  $("dialogArt").className = "dialog-art";
  $("dialogArt").style.background = img ? `center / contain no-repeat url("${img.src}")` : "";
  $("workDialog").showModal();
}));
$("workDialog").addEventListener("close", () => { $("dialogArt").style.background = ""; });

const pages = [...document.querySelectorAll(".page")];
let current = 0;
function turn(step) {
  current = Math.max(0, Math.min(pages.length - 1, current + step));
  pages.forEach((page, i) => {
    page.style.zIndex = pages.length - i;
    page.classList.toggle("turned", i < current);
    page.inert = i !== current;
  });
  $("prev").disabled = current === 0;
  $("next").disabled = current === pages.length - 1;
}
$("prev").onclick = () => turn(-1);
$("next").onclick = () => turn(1);
turn(0);
