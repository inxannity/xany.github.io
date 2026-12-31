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
  const img = item.querySelector('img:not([src=""])');
  $("dialogArt").className = "dialog-art";
  $("dialogArt").style.background = img ? `center / contain no-repeat url("${img.src}")` : "";
  const video = embedUrl(item.dataset.video);
  if (video) {
    const frame = document.createElement("iframe");
    frame.src = video;
    frame.title = item.dataset.title + " video";
    frame.allow = "autoplay; fullscreen; picture-in-picture";
    frame.allowFullscreen = true;
    frame.style.cssText = "width:100%;height:100%;border:0";
    $("dialogArt").style.background = "#000";
    $("dialogArt").append(frame);
  }
  $("workDialog").showModal();
}));
// turns a normal YouTube or Vimeo link into one that can play inside the page
function embedUrl(link) {
  if (!link) return "";
  const yt = link.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
  if (yt) return "https://www.youtube.com/embed/" + yt[1];
  const vimeo = link.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (vimeo) return "https://player.vimeo.com/video/" + vimeo[1] + (vimeo[2] ? "?h=" + vimeo[2] : "");
  return link;
}
$("workDialog").addEventListener("close", () => { $("dialogArt").style.background = ""; $("dialogArt").replaceChildren(); });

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
