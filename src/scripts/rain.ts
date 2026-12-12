// falling characters behind the page
const canvas = document.querySelector<HTMLCanvasElement>("#rain")!;
const toggle = document.querySelector<HTMLButtonElement>("#rain-toggle")!;
const ctx = canvas.getContext("2d")!;
const glyphs = "01{}[]<>/$#=+;:";
const cell = 18;
const tail = 12;

let drops: { x: number; y: number; speed: number }[] = [];
let timer = 0;

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  const rows = innerHeight / cell;
  drops = Array.from({ length: Math.ceil(innerWidth / 55) }, () => ({
    x: Math.floor((Math.random() * innerWidth) / cell) * cell,
    y: Math.random() * rows,
    speed: 0.3 + Math.random() * 0.5,
  }));
  draw();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "13px 'JetBrains Mono', monospace";
  for (const drop of drops) {
    const head = Math.floor(drop.y);
    for (let i = 0; i < tail; i++) {
      const row = head - i;
      ctx.fillStyle = `rgb(255 179 138 / ${0.2 * (1 - i / tail)})`;
      // same cell keeps the same glyph
      ctx.fillText(glyphs[Math.abs(row * 7 + drop.x) % glyphs.length], drop.x, row * cell);
    }
    drop.y += drop.speed;
    if ((drop.y - tail) * cell > canvas.height) drop.y = 0;
  }
}

function play(on: boolean) {
  clearInterval(timer);
  if (on) timer = window.setInterval(draw, 90);
  toggle.textContent = on ? "Pause FX" : "Play FX";
}

const saved = localStorage.getItem("fx");
let on = saved ? saved === "on" : !matchMedia("(prefers-reduced-motion: reduce)").matches;

toggle.hidden = false;
toggle.addEventListener("click", () => {
  on = !on;
  localStorage.setItem("fx", on ? "on" : "off");
  play(on);
});
addEventListener("resize", resize);
resize();
play(on);

export {};
