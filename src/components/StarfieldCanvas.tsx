"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface StarfieldCanvasProps {
  /** Ref holding normalized scroll progress (0..1) for subtle Z/Y depth parallax */
  scrollProgressRef: React.MutableRefObject<number>;
}

const VERTEX_SHADER = `
  attribute float aSize;
  attribute float aPhase;
  attribute float aBrightness;
  attribute vec3 aColor;
  attribute float aSpike;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying vec3 vColor;
  varying float vSpike;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.86 + 0.14 * sin(uTime * 0.22 + aPhase);
    vAlpha = aBrightness * twinkle;
    vColor = aColor;
    vSpike = aSpike;
    gl_PointSize = aSize * uPixelRatio * (420.0 / max(-mvPosition.z, 1.0));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  varying float vAlpha;
  varying vec3 vColor;
  varying float vSpike;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Soft, luminous astronomical star core + gentle halo
    float core = exp(-dist * 8.2);
    float halo = exp(-dist * 3.6) * 0.34;

    // Delicate 4-point telescope diffraction spikes on rare bright stars
    float spikeX = exp(-abs(uv.y) * 28.0) * exp(-abs(uv.x) * 5.8);
    float spikeY = exp(-abs(uv.x) * 28.0) * exp(-abs(uv.y) * 5.8);
    float spikes = (spikeX + spikeY) * 0.72 * vSpike;

    float intensity = clamp(core + halo + spikes, 0.0, 1.0);
    vec3 starColor = mix(vColor, vec3(1.0), core * 0.65);

    gl_FragColor = vec4(starColor, intensity * vAlpha);
  }
`;

export function StarfieldCanvas({ scrollProgressRef }: StarfieldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 1, 1400);
    camera.position.z = 420;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Clean, calm deep-space field: luminous background stars + medium colored stars + rare spiked stars
    const starCount = 1800;
    const positions = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);
    const phases = new Float32Array(starCount);
    const brightness = new Float32Array(starCount);
    const colors = new Float32Array(starCount * 3);
    const spikes = new Float32Array(starCount);

    const palette: [number, number, number][] = [
      [0.72, 0.84, 1.0], // O/B blue-white star
      [0.93, 0.96, 1.0], // A/F crisp white star
      [1.0, 0.95, 0.85], // G yellow-white star
      [1.0, 0.82, 0.58], // K warm amber star
      [1.0, 0.68, 0.44], // M subtle orange-red giant
    ];

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 1650;
      positions[i3 + 1] = (Math.random() - 0.5) * 1050;
      positions[i3 + 2] = -Math.random() * 820 + 80;

      const roll = Math.random();
      if (roll > 0.988) {
        // Rare standout bright star with subtle 4-point diffraction spikes
        sizes[i] = 5.5 + Math.random() * 2.5;
        brightness[i] = 0.88 + Math.random() * 0.12;
        spikes[i] = 1.0;
      } else if (roll > 0.84) {
        // Medium luminous star
        sizes[i] = 2.3 + Math.random() * 1.5;
        brightness[i] = 0.55 + Math.random() * 0.35;
        spikes[i] = 0.0;
      } else {
        // Soft deep-space background stars
        sizes[i] = 1.1 + Math.random() * 1.0;
        brightness[i] = 0.22 + Math.random() * 0.36;
        spikes[i] = 0.0;
      }

      phases[i] = Math.random() * Math.PI * 2;

      const pick = palette[Math.floor(Math.random() * palette.length)];
      colors[i3] = pick[0];
      colors[i3 + 1] = pick[1];
      colors[i3 + 2] = pick[2];
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute(
      "aBrightness",
      new THREE.BufferAttribute(brightness, 1)
    );
    geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("aSpike", new THREE.BufferAttribute(spikes, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(nextW, nextH);
      material.uniforms.uPixelRatio.value = nextDpr;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    const startTime = performance.now();
    let frameId = 0;

    const animate = (now: number) => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = (now - startTime) * 0.001;
      const scrollP = scrollProgressRef.current;

      mouse.x += (mouse.targetX - mouse.x) * 0.035;
      mouse.y += (mouse.targetY - mouse.y) * 0.035;

      material.uniforms.uTime.value = elapsed;

      // Subtle depth parallax driven by pointer + scroll progress
      camera.position.x = mouse.x * 16;
      camera.position.y = -mouse.y * 10 - scrollP * 34;
      camera.position.z = 420 - scrollP * 85;
      stars.rotation.z = elapsed * 0.002 + scrollP * 0.05;

      renderer.render(scene, camera);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
