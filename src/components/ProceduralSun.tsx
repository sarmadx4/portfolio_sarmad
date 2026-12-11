"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface ProceduralSunProps {
  className?: string;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(
        mix(hash31(i + vec3(0, 0, 0)), hash31(i + vec3(1, 0, 0)), f.x),
        mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), f.x),
        f.y
      ),
      mix(
        mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), f.x),
        mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise3(p);
      p = p * 2.04 + vec3(17.1, 31.7, 11.3);
      a *= 0.5;
    }
    return v;
  }

  float ridgedFbm(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 5; i++) {
      float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
      v += a * (n * n);
      p = p * 2.08 + vec3(7.3, 19.4, 23.1);
      a *= 0.5;
    }
    return v;
  }

  // Single organic fiery solar plume that rises, curls/spills back onto the sun,
  // and rests briefly before erupting from a new random location on the limb.
  float naturalSolarPlume(vec2 p, float sunRadius) {
    float cycleDuration = 8.5;
    float cycleId = floor(uTime / cycleDuration);
    float t = fract(uTime / cycleDuration);

    // Active from t = 0.08 to t = 0.80, then calm pause before the next eruption
    float activeT = clamp((t - 0.08) / 0.72, 0.0, 1.0);
    if (activeT <= 0.0 || activeT >= 1.0) return 0.0;

    // Smooth rise (0..0.42), crest & spill back onto limb (0.42..1.0)
    float env = sin(activeT * 3.14159265);
    env = pow(max(env, 0.0), 0.85);

    // Deterministic new random limb angle & curl direction each cycle
    float randAngle = fract(sin(cycleId * 127.1 + 31.7) * 43758.5453) * 6.2831853;
    float curlDir = fract(sin(cycleId * 269.5 + 11.3) * 43758.5453) > 0.5 ? 1.0 : -1.0;

    float ca = cos(randAngle);
    float sa = sin(randAngle);
    // Rotate so eruption originates at (+sunRadius, 0)
    vec2 q = vec2(ca * p.x + sa * p.y, -sa * p.x + ca * p.y);
    q.y *= curlDir;

    float localR = length(q);
    float outDist = localR - sunRadius;
    if (outDist < -0.02 || outDist > 0.28) return 0.0;

    // Normalized angular coordinate along the limb near the eruption
    float localAng = atan(q.y, q.x);

    // Asymmetric natural arch: rises out at ang ~ -0.06, bends & spills back down at ang ~ +0.26
    float progressReach = sin(activeT * 3.14159265) * 0.145;
    // Centerline of the spilling fire plume in polar coordinates (outDist as a function of localAng)
    float u = (localAng + 0.08) / 0.42; // 0 at launch foot, 1 at landing spill foot
    if (u < -0.2 || u > 1.25) return 0.0;

    // Wave front travels from launch foot (0) across crest and spills down to landing foot (1)
    float front = smoothstep(u - 0.18, u + 0.08, activeT * 1.38);
    float tail  = 1.0 - smoothstep(0.55, 1.05, activeT - u * 0.35);

    // Arch height profile (skewed forward like gravity pulling plasma back down)
    float archHeight = max(0.0, sin(clamp(u, 0.0, 1.0) * 3.14159265)) * progressReach * (0.85 + 0.3 * (1.0 - u));

    // Billowing volumetric fire turbulence
    vec3 flowCoord = vec3(q * 11.0 - vec2(uTime * 0.55, uTime * 0.4), uTime * 0.45);
    float fireTurb = fbm3(flowCoord);
    float fineWisp = fbm3(flowCoord * 2.3 + vec3(3.1, 7.4, uTime * 0.6));

    // Soft thick fiery body + wispy upper plasma tendrils
    float distFromStream = abs(outDist - archHeight - (fireTurb - 0.5) * 0.055);
    float thickness = 0.022 + 0.024 * fireTurb;
    float stream = exp(-pow(distFromStream / thickness, 2.0));

    // Fill softly underneath near the eruption foot so it feels rooted in the sun's surface
    float footBlend = exp(-max(0.0, outDist) / 0.055) * exp(-pow((u - 0.15) * 3.2, 2.0)) * 0.65;

    float outsideMask = smoothstep(sunRadius - 0.015, sunRadius + 0.012, localR);
    float uFade = smoothstep(-0.1, 0.12, u) * smoothstep(1.15, 0.78, u);

    float plume = (stream * (0.6 + 0.7 * fineWisp) + footBlend * fireTurb) * outsideMask * uFade * front * tail * env;
    return clamp(plume, 0.0, 1.5);
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float sunRadius = 0.68;

    vec3 col = vec3(0.0);
    float alpha = 0.0;

    // 1. Live boiling solar photosphere (NASA SDO 304Å aesthetic)
    if (r < sunRadius + 0.012) {
      float nr = min(r / sunRadius, 1.0);
      float nz = sqrt(max(0.0, 1.0 - nr * nr));

      float rot = uTime * 0.04;
      float cr = cos(rot);
      float sr = sin(rot);
      vec3 sp = vec3(p.x / sunRadius, p.y / sunRadius, nz);
      vec3 spRot = vec3(cr * sp.x + sr * sp.z, sp.y, -sr * sp.x + cr * sp.z);

      vec3 warp = vec3(
        fbm3(spRot * 3.2 + vec3(0.0, uTime * 0.13, 0.0)),
        fbm3(spRot * 3.2 + vec3(4.2, -uTime * 0.11, 1.7)),
        fbm3(spRot * 3.2 + vec3(8.1, 2.3, uTime * 0.12))
      );

      float cells = ridgedFbm(spRot * 5.2 + (warp - 0.5) * 1.55 + vec3(0.0, 0.0, uTime * 0.15));
      float fine = ridgedFbm(spRot * 12.5 + (warp - 0.5) * 0.9 - vec3(uTime * 0.16, 0.0, 0.0));
      float hotspots = pow(fbm3(spRot * 3.6 + warp * 0.8 + vec3(uTime * 0.07)), 2.2);

      float limbBright = pow(1.0 - nz, 2.3) * 0.72;
      float heat = clamp(cells * 0.62 + fine * 0.28 + hotspots * 0.55 + limbBright - 0.12, 0.0, 1.35);

      vec3 darkUmber = vec3(0.14, 0.015, 0.0);
      vec3 deepFire  = vec3(0.76, 0.17, 0.01);
      vec3 brightOrg = vec3(1.0, 0.48, 0.03);
      vec3 hotGold   = vec3(1.0, 0.86, 0.28);
      vec3 whiteHot  = vec3(1.0, 0.98, 0.84);

      vec3 surf = mix(darkUmber, deepFire, smoothstep(0.05, 0.42, heat));
      surf = mix(surf, brightOrg, smoothstep(0.38, 0.72, heat));
      surf = mix(surf, hotGold, smoothstep(0.68, 0.98, heat));
      surf = mix(surf, whiteHot, smoothstep(0.95, 1.28, heat));

      float discEdge = smoothstep(sunRadius + 0.008, sunRadius - 0.008, r);
      col += surf * discEdge;
      alpha = max(alpha, discEdge);
    }

    // 2. Subtle flickering chromospheric flames hugging the solar edge
    float angle = atan(p.y, p.x);
    float outerDist = max(0.0, r - sunRadius);
    float flameNoise = fbm3(vec3(cos(angle) * 7.0, sin(angle) * 7.0, uTime * 0.38 + outerDist * 7.5));
    float flameFine = fbm3(vec3(cos(angle) * 16.0, sin(angle) * 16.0, uTime * 0.58 - outerDist * 11.0));
    float flameReach = 0.032 + flameNoise * 0.068 + flameFine * 0.03;
    float flames = exp(-outerDist / max(flameReach, 0.01)) * smoothstep(sunRadius - 0.035, sunRadius + 0.005, r);
    flames *= (0.5 + 0.7 * flameNoise);

    float rimGlow = exp(-abs(r - sunRadius) * 30.0) * 0.78;

    // 3. Single natural rising & spilling solar fire plume at a time
    float plume = naturalSolarPlume(p, sunRadius);

    vec3 flameCol = mix(vec3(0.9, 0.22, 0.015), vec3(1.0, 0.66, 0.14), clamp(flames, 0.0, 1.0));
    vec3 plumeCol = mix(vec3(0.95, 0.24, 0.02), vec3(1.0, 0.76, 0.24), clamp(plume * 0.9, 0.0, 1.0));

    col += flameCol * (flames * 0.72 + rimGlow * 0.58);
    col += plumeCol * plume * 1.15;

    float quadFade = smoothstep(1.0, 0.84, r);
    float atmAlpha = clamp(flames * 0.78 + rimGlow * 0.65 + plume * 1.1, 0.0, 1.0);
    alpha = clamp(max(alpha, atmAlpha) * quadFade, 0.0, 1.0);
    col *= quadFade;

    gl_FragColor = vec4(col, alpha);
  }
`;

export function ProceduralSun({ className = "" }: ProceduralSunProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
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

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || 420;
      const nextH = container.clientHeight || 420;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(nextW, nextH);
    };

    window.addEventListener("resize", handleResize);

    const startTime = performance.now();
    let frameId = 0;

    const animate = (now: number) => {
      frameId = window.requestAnimationFrame(animate);
      material.uniforms.uTime.value = (now - startTime) * 0.001;
      renderer.render(scene, camera);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Live animated boiling sun with natural solar flare"
      className={className}
    />
  );
}
