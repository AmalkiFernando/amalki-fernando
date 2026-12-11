import { useEffect, useRef } from "react";

const LAYERS = [3, 5, 5, 2];

// A small feed-forward network that fires signals through itself.
// Hovering or touching it injects extra activations at the nearest inputs.
export default function NeuralCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let nodes = [];
    let edges = [];
    let pulses = [];
    let colors = readColors();
    const pointer = { x: -999, y: -999, last: 0 };

    function readColors() {
      const s = getComputedStyle(document.documentElement);
      const get = (n) => s.getPropertyValue(n).trim();
      return { ink: get("--ink"), accent: get("--accent"), paper: get("--paper") };
    }

    function layout() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const padX = Math.min(40, w * 0.08);
      const padY = Math.min(40, h * 0.1);
      nodes = [];
      LAYERS.forEach((count, l) => {
        for (let i = 0; i < count; i++) {
          nodes.push({
            l,
            x: padX + (l / (LAYERS.length - 1)) * (w - padX * 2),
            y: padY + ((i + 0.5) / count) * (h - padY * 2),
            act: 0,
          });
        }
      });
      edges = [];
      nodes.forEach((a, ai) =>
        nodes.forEach((b, bi) => {
          if (b.l === a.l + 1) edges.push({ a: ai, b: bi });
        })
      );
      pulses = [];
      if (reduce) {
        // Static frame: a few lit nodes so the picture still reads.
        nodes.forEach((n, i) => (n.act = i % 3 === 0 ? 0.9 : 0.15));
        draw();
      }
    }

    function fire(ni, strength = 1) {
      const n = nodes[ni];
      n.act = Math.max(n.act, strength);
      edges.forEach((e, ei) => {
        if (e.a === ni && Math.random() < 0.7) {
          pulses.push({ e: ei, t: 0, speed: 0.012 + Math.random() * 0.012 });
        }
      });
    }

    function drawFrame(now) {
      // Auto-fire inputs on a gentle rhythm.
      if (now - drawFrame.last > 650) {
        drawFrame.last = now;
        const inputs = nodes.filter((n) => n.l === 0);
        fire(nodes.indexOf(inputs[Math.floor(Math.random() * inputs.length)]));
      }
      for (const p of pulses) p.t += p.speed;
      pulses = pulses.filter((p) => {
        if (p.t < 1) return true;
        const target = edges[p.e].b;
        nodes[target].act = 1;
        if (nodes[target].l < LAYERS.length - 1 && Math.random() < 0.85) fire(target, 1);
        return false;
      });
      for (const n of nodes) n.act *= 0.965;
      draw();
    }
    drawFrame.last = 0;

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors.ink;
      ctx.globalAlpha = 0.14;
      ctx.beginPath();
      for (const e of edges) {
        ctx.moveTo(nodes[e.a].x, nodes[e.a].y);
        ctx.lineTo(nodes[e.b].x, nodes[e.b].y);
      }
      ctx.stroke();

      ctx.fillStyle = colors.accent;
      for (const p of pulses) {
        const a = nodes[edges[p.e].a];
        const b = nodes[edges[p.e].b];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.arc(a.x + (b.x - a.x) * Math.max(0, p.t - 0.08), a.y + (b.y - a.y) * Math.max(0, p.t - 0.08), 3, 0, 7);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, 7);
        ctx.fill();
      }

      for (const n of nodes) {
        const r = 9 + n.act * 4;
        ctx.globalAlpha = 1;
        ctx.fillStyle = colors.paper;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, 7);
        ctx.fill();
        if (n.act > 0.02) {
          ctx.globalAlpha = Math.min(1, n.act);
          ctx.fillStyle = colors.accent;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, 7);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = colors.ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, 7);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function loop(now) {
      if (visible) drawFrame(now);
      raf = requestAnimationFrame(loop);
    }

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      const now = performance.now();
      if (reduce || now - pointer.last < 110) return;
      nodes.forEach((n, i) => {
        if (Math.hypot(n.x - pointer.x, n.y - pointer.y) < 70) {
          pointer.last = now;
          fire(i);
        }
      });
    }

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(canvas);
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(canvas);
    const mo = new MutationObserver(() => {
      colors = readColors();
      if (reduce) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onMove);
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="neural"
      role="img"
      aria-label="Animated diagram of a small neural network passing signals from three input nodes to two outputs"
    />
  );
}
