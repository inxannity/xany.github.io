const canvas = document.getElementById("sky"), ctx = canvas.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let sparks = [];
const size = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
addEventListener("resize", size); size();

function burst(x, y, count, speed) {
  if (still) return;
  for (let i = 0; i < count; i++) {
    sparks.push({ x, y, vx: (Math.random() - .5) * speed, vy: (Math.random() - .5) * speed, life: 1, hue: 170 + Math.random() * 160 });
  }
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sparks = sparks.filter((s) => (s.life -= .018) > 0);
  for (const s of sparks) {
    s.x += s.vx; s.y += s.vy;
    ctx.fillStyle = `hsl(${s.hue} 85% 60% / ${s.life})`;
    ctx.font = `${8 + s.life * 14}px serif`;
    ctx.fillText("✦", s.x, s.y);
  }
  requestAnimationFrame(draw);
}
draw();

const creature = document.getElementById("creature");
addEventListener("pointermove", (e) => {
  burst(e.clientX, e.clientY, 1, 1);
  const box = creature.getBoundingClientRect();
  const angle = Math.atan2(e.clientY - box.y - box.height / 2, e.clientX - box.x - box.width / 2);
  creature.style.setProperty("--x", `${Math.cos(angle) * 4}px`);
  creature.style.setProperty("--y", `${Math.sin(angle) * 4}px`);
});
addEventListener("click", (e) => burst(e.clientX, e.clientY, 24, 7));

// EDIT ME: color pairs, one for each of the 7 squishes
const colors = [["#ffb38a","#ff6f91"],["#ffe27a","#ffab4c"],["#b8f28b","#45c48b"],["#8ff0e6","#2aa9c8"],["#9cc5ff","#6674f0"],["#d3a8ff","#9a5be0"],["#ff9ed8","#8d7bff"]];
let squishes = 0, following = false, timer;
const says = document.getElementById("says");
says.textContent = "Squish me 7 times!";
creature.addEventListener("click", () => {
  if (following) squishes = 0;
  following = false;
  clearTimeout(timer);
  creature.classList.remove("following", "boing");
  void creature.offsetWidth;
  creature.classList.add("boing");
  const [one, two] = colors[squishes % 7];
  creature.style.setProperty("--f1", one);
  creature.style.setProperty("--f2", two);
  squishes++;
  says.textContent = squishes < 7 ? `Squish ${squishes} of 7` : "Yay! I'll follow you now.";
  if (squishes < 7) {
    timer = setTimeout(() => { squishes = 0; says.textContent = "Squish me 7 times!"; }, 10000);
    return;
  }
  if (!still) { following = true; creature.classList.add("following"); }
  timer = setTimeout(() => {
    squishes = 0;
    following = false;
    creature.classList.remove("following");
    says.textContent = "Squish me 7 times!";
  }, 5000);
});
addEventListener("pointermove", (e) => {
  if (!following) return;
  const x = e.clientX + 30 + 100 > innerWidth ? e.clientX - 130 : e.clientX + 30;
  creature.classList.toggle("left", x < lastX);
  creature.style.translate = `${x}px ${e.clientY + 20}px`;
  lastX = x;
});

document.querySelectorAll(".feature").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    if (still) return;
    const b = card.getBoundingClientRect();
    card.style.setProperty("--ry", `${((e.clientX - b.x) / b.width - .5) * 18}deg`);
    card.style.setProperty("--rx", `${(.5 - (e.clientY - b.y) / b.height) * 18}deg`);
  });
  card.addEventListener("pointerleave", () => { card.style.removeProperty("--rx"); card.style.removeProperty("--ry"); });
});

let lastX = 24;
function swim() {
  if (following) return;
  const x = 16 + Math.random() * (innerWidth - 130);
  const y = 90 + Math.random() * (innerHeight - 180);
  creature.classList.toggle("left", x < lastX);
  creature.style.translate = `${x}px ${y}px`;
  lastX = x;
}
if (!still) { swim(); setInterval(swim, 4000); }
