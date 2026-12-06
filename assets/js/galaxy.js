// Keep the star pattern in place on resize. CSS fades only the brighter stars.
const stars = Array.from({ length: 900 }, (_, index) => {
  const x = Math.random();
  const spread = Math.random() + Math.random() + Math.random() - 1.5;
  return {
    x,
    y: index % 3 === 0 ? Math.random() : .88 - x * .44 + spread * .15,
    radius: index % 17 === 0 ? 1.12 : .26 + Math.random() * .56,
    opacity: .32 + Math.random() * .68,
    color: index % 7 === 0 ? "#ffe7c9" : "#e3efff",
  };
});

function drawSky(field, { width, height }) {
  const ratio = Math.min(window.devicePixelRatio, 2);
  const [dust, starlight] = [...field.querySelectorAll("canvas")].map(canvas => {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const context = canvas.getContext("2d");
    context.scale(ratio, ratio);
    return context;
  });

  const count = Math.min(stars.length, Math.round(width * .55));
  for (let index = 0; index < count; index++) {
    const star = stars[index];
    const x = star.x * width;
    const y = star.y * height;
    const bright = star.radius > 1;
    const context = bright ? starlight : dust;
    context.globalAlpha = star.opacity;
    if (bright) {
      const glow = context.createRadialGradient(x, y, 0, x, y, 4.5);
      glow.addColorStop(0, "#e1efff9c");
      glow.addColorStop(1, "#e1efff00");
      context.fillStyle = glow;
      context.fillRect(x - 4.5, y - 4.5, 9, 9);
    }
    context.fillStyle = star.color;
    context.beginPath();
    context.arc(x, y, star.radius, 0, 2 * Math.PI);
    context.fill();
  }
}

const skyResize = new ResizeObserver(entries => {
  for (const entry of entries) drawSky(entry.target, entry.contentRect);
});
for (const field of document.querySelectorAll(".starfield")) skyResize.observe(field);
