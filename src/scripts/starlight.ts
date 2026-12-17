export function initStarlight(): void {
  const canvas = document.getElementById('starlight-canvas') as HTMLCanvasElement | null;
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = 0;

  interface StarParticle {
    x: number;
    y: number;
    r: number;
    alpha: number;
    speed: number;
    phase: number;
    driftX: number;
    driftY: number;
    color: string;
    isCross: boolean;
  }

  const palette = [
    'rgba(112, 82, 207, 0.38)',
    'rgba(214, 181, 121, 0.52)',
    'rgba(130, 158, 214, 0.42)',
    'rgba(255, 255, 255, 0.9)',
  ];

  let particles: StarParticle[] = [];

  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(54, Math.max(22, Math.floor((width * height) / 30000)));
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.0 + Math.random() * 2.2,
      alpha: 0.22 + Math.random() * 0.48,
      speed: 0.009 + Math.random() * 0.016,
      phase: Math.random() * Math.PI * 2,
      driftX: (Math.random() - 0.5) * 0.09,
      driftY: -0.04 - Math.random() * 0.09,
      color: palette[i % palette.length],
      isCross: i % 6 === 0,
    }));
  }

  function render() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.phase += p.speed;
      p.x += p.driftX;
      p.y += p.driftY;

      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const twinkle = 0.48 + 0.52 * Math.sin(p.phase);
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      if (p.isCross) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(p.x - p.r * 2.4, p.y);
        ctx.lineTo(p.x + p.r * 2.4, p.y);
        ctx.moveTo(p.x, p.y - p.r * 2.4);
        ctx.lineTo(p.x, p.y + p.r * 2.4);
        ctx.stroke();
      }
    }

    ctx.globalAlpha = 1;
    rafId = window.requestAnimationFrame(render);
  }

  resize();
  render();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pagehide', () => window.cancelAnimationFrame(rafId), { once: true });
}
