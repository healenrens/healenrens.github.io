// The two layers are drawn only on resize. Only the larger stars change opacity.
const sky = document.querySelector(".galaxy");
const starLayers = [...sky.querySelectorAll("canvas")];
const starColors = ["#778da9", "#9c9ab7", "#ffffff"];
const glintShape = new Path2D("M0 -1 Q.1 -.1 1 0 Q.1 .1 0 1 Q-.1 .1 -1 0 Q-.1 -.1 0 -1Z");

const stars = Array.from({ length: 360 }, (_, index) => {
  const x = Math.random();
  const midline = .85 - .36 * x - .09 * Math.sin(Math.PI * 2 * x);
  const spread = (Math.random() + Math.random() - 1) * .26;
  return {
    x,
    y: index % 3 === 0 ? Math.random() : midline + spread,
    radius: .4 + Math.random() * .65,
    opacity: .24 + Math.random() * .48,
    color: starColors[index % starColors.length],
    glint: index % 27 === 4,
  };
});

function drawGalaxy() {
  const width = sky.clientWidth;
  const height = starLayers[0].clientHeight;
  const ratio = Math.min(window.devicePixelRatio, 2);
  const [dust, glints] = starLayers.map(canvas => {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const context = canvas.getContext("2d");
    context.scale(ratio, ratio);
    return context;
  });

  glints.fillStyle = "#8296b5";
  const count = Math.min(stars.length, Math.round(width / 5));
  for (let i = 0; i < count; i++) {
    const star = stars[i];
    const x = star.x * width;
    const y = star.y * height;
    dust.fillStyle = star.color;
    dust.globalAlpha = star.opacity;
    dust.beginPath();
    dust.arc(x, y, star.radius, 0, Math.PI * 2);
    dust.fill();

    if (star.glint) {
      glints.save();
      glints.translate(x, y);
      glints.scale(2.6 + star.radius, 3.3 + star.radius);
      glints.fill(glintShape);
      glints.restore();
    }
  }
}

new ResizeObserver(drawGalaxy).observe(sky);
