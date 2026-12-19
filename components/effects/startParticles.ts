/**
 * Draws the background on #particles. It is also sent as text in the HTML, so that it
 * runs before the page's JavaScript arrives: keep it self-contained (no imports, nothing
 * from outside the function).
 */
export function startParticles() {
  const canvas = document.getElementById("particles") as HTMLCanvasElement | null;
  const context = canvas?.getContext("2d");
  // The flag stops a second loop when React takes over a canvas that is already running.
  if (!canvas || !context || canvas.dataset.running) return;
  canvas.dataset.running = "true";

  type Point = { x: number; y: number };
  type Dot = Point & { vx: number; vy: number; r: number };

  const linkDistance = 130;
  // Phones often have "reduce motion" or battery saver on, which used to freeze the background.
  // The dots keep drifting, only slower, so the page is never static.
  const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.4 : 1;
  const pointer = { x: -999, y: -999 };
  let dots: Dot[] = [];
  let width = 0;
  let height = 0;

  function line(a: Point, b: Point, color: string, strength: number) {
    const distance = Math.hypot(a.x - b.x, a.y - b.y);
    if (distance > linkDistance) return;
    context!.strokeStyle = `rgb(${color} / ${(1 - distance / linkDistance) * strength})`;
    context!.beginPath();
    context!.moveTo(a.x, a.y);
    context!.lineTo(b.x, b.y);
    context!.stroke();
  }

  function draw() {
    context!.clearRect(0, 0, width, height);
    dots.forEach((dot, index) => {
      context!.fillStyle = "rgb(150 175 255 / 0.75)";
      context!.beginPath();
      context!.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
      context!.fill();
      for (let next = index + 1; next < dots.length; next++) {
        line(dot, dots[next], "120 150 255", 0.28);
      }
      line(pointer, dot, "255 194 26", 0.6);
    });
  }

  function resize() {
    if (!canvas!.isConnected) return stop();
    const ratio = window.devicePixelRatio || 1;
    // Phones change only the height while scrolling (address bar): keep the same dots then.
    const sameWidth = width === window.innerWidth;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas!.width = width * ratio;
    canvas!.height = height * ratio;
    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (!sameWidth) {
      const count = Math.min(110, Math.round((width * height) / 13000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
      }));
    }
    draw();
  }

  function tick() {
    // Changing language replaces the canvas; the old loop ends here.
    if (!canvas!.isConnected) return stop();
    for (const dot of dots) {
      dot.x += dot.vx * speed;
      dot.y += dot.vy * speed;
      if (dot.x < 0 || dot.x > width) dot.vx *= -1;
      if (dot.y < 0) dot.vy = Math.abs(dot.vy);
      if (dot.y > height) dot.vy = -Math.abs(dot.vy);
    }
    draw();
    requestAnimationFrame(tick);
  }

  function move(event: PointerEvent) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }

  function stop() {
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", move);
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", move);
  requestAnimationFrame(tick);
}
