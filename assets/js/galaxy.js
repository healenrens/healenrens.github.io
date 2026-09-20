// Draw only on resize; CSS handles the slow twinkle without a rendering loop.
const galaxy = document.querySelector(".galaxy");
const starLayers = [...galaxy.querySelectorAll("canvas")];
const stars = Array.from({ length: 900 }, (_, index) => {
  const x = Math.random();
  const spread = Math.random() + Math.random() + Math.random() - 1.5;
  return {
    x,
    y: index % 3 === 0 ? Math.random() : 0.88 - x * 0.44 + spread * 0.15,
    radius: index % 17 === 0 ? 1.1 : 0.25 + Math.random() * 0.55,
    opacity: 0.3 + Math.random() * 0.7,
    warm: index % 7 === 0,
  };
});

function drawGalaxy() {
  const width = galaxy.clientWidth;
  const height = galaxy.clientHeight;
  const ratio = Math.min(window.devicePixelRatio, 2);
  const count = Math.min(stars.length, Math.round(width * 0.65));

  starLayers.forEach((canvas, layer) => {
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const context = canvas.getContext("2d");
    context.scale(ratio, ratio);

    for (let index = layer; index < count; index += starLayers.length) {
      const star = stars[index];
      const x = star.x * width;
      const y = star.y * height;
      context.globalAlpha = star.opacity;
      context.fillStyle = star.warm ? "#f8e6d2" : "#dceeff";
      context.beginPath();
      context.arc(x, y, star.radius, 0, Math.PI * 2);
      context.fill();

      if (star.radius > 1) {
        const glow = context.createRadialGradient(x, y, 0, x, y, 6);
        glow.addColorStop(0, "#e3f1ffb0");
        glow.addColorStop(1, "#e3f1ff00");
        context.fillStyle = glow;
        context.fillRect(x - 6, y - 6, 12, 12);
      }
    }
  });
}

new ResizeObserver(drawGalaxy).observe(galaxy);
