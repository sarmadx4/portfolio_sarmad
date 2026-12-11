"use client";

import { useEffect, useRef } from "react";

/** Deterministic 2D hash & smooth value noise for clean procedural lunar surface */
function hash2(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, octaves = 5): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * valueNoise(x * freq, y * freq);
    freq *= 2.04;
    amp *= 0.5;
  }
  return value;
}

export function ProceduralMoon({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const size = 768;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = ctx.createImageData(size, size);
    const data = img.data;
    const half = size / 2;
    const radius = half - 2;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = (x - half) / radius;
        const dy = (y - half) / radius;
        const distSq = dx * dx + dy * dy;
        const idx = (y * size + x) * 4;

        if (distSq > 1.0) {
          data[idx + 3] = 0;
          continue;
        }

        const dist = Math.sqrt(distSq);
        const nz = Math.sqrt(Math.max(0, 1 - distSq));

        // Spherical UV projection for realistic curvature
        const sx = dx * (1.25 - 0.25 * nz);
        const sy = dy * (1.25 - 0.25 * nz);

        // Soft lunar maria patches and subtle surface detail
        const maria = fbm(sx * 2.2 + 3.1, sy * 2.2 + 1.7, 5);
        const detail = fbm(sx * 7.0 + 8.3, sy * 7.0 + 4.9, 4);

        const albedo =
          0.86 + (0.5 - maria) * 0.3 + (detail - 0.5) * 0.08;

        // Nearly frontal full-moon illumination
        const lum = Math.min(
          1,
          Math.max(0, albedo * (0.8 + 0.22 * Math.pow(nz, 0.45)))
        );

        // Cool white lunar tint
        data[idx] = Math.round(lum * 240);
        data[idx + 1] = Math.round(lum * 244);
        data[idx + 2] = Math.round(Math.min(255, lum * 255));

        // Anti-aliased edge alpha
        const edgeAlpha = dist > 0.985 ? Math.max(0, (1 - dist) / 0.015) : 1;
        data[idx + 3] = Math.round(edgeAlpha * 255);
      }
    }

    ctx.putImageData(img, 0, 0);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Luminous full moon"
      className={className}
    />
  );
}
