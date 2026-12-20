import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;

  // Smooth organic 3D wave/simplex-style displacement
  float noise(vec3 p) {
    return sin(p.x * 1.45 + uTime * 0.65) *
           cos(p.y * 1.35 + uTime * 0.55) *
           sin(p.z * 1.55 + uTime * 0.48);
  }

  void main() {
    vNormal = normalize(normalMatrix * normal);

    vec3 p = position;
    float d1 = noise(p * 1.15);
    float d2 = sin(p.x * 2.6 - uTime * 0.9 + uMouse.x * 1.5) * 0.18;
    float d3 = cos(p.y * 2.4 + uTime * 0.75 + uMouse.y * 1.5) * 0.16;
    float d4 = sin(length(p.xy) * 2.2 - uTime * 1.1) * 0.12;

    float displacement = (d1 * 0.38) + d2 + d3 + d4;
    vDisplacement = displacement;

    vec3 newPosition = position + normal * displacement;
    vPosition = (modelViewMatrix * vec4(newPosition, 1.0)).xyz;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(-vPosition);

    // Cinematic Fresnel rim lighting
    float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.8);

    // Deep obsidian base blended with electric blue, indigo & violet liquid sheen
    vec3 baseColor = vec3(0.03, 0.03, 0.07);
    vec3 blueGlow = vec3(0.20, 0.48, 0.98);
    vec3 purpleGlow = vec3(0.58, 0.25, 0.98);
    vec3 cyanEdge = vec3(0.22, 0.82, 0.98);

    float wave = 0.5 + 0.5 * sin(vDisplacement * 4.5 + uTime * 0.5);
    vec3 liquidTint = mix(blueGlow, purpleGlow, wave);

    // Specular highlight
    vec3 lightDir = normalize(vec3(0.6, 0.8, 0.7));
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 42.0);

    vec3 color = baseColor;
    color += liquidTint * (0.28 + vDisplacement * 0.42);
    color += mix(purpleGlow, cyanEdge, fresnel) * fresnel * 1.45;
    color += vec3(0.82, 0.9, 1.0) * spec * 0.95;

    float alpha = 0.82 + fresnel * 0.18;
    gl_FragColor = vec4(color, alpha);
  }
`;

export function FluidBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x040407, 1);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040407, 0.042);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.5);

    const disposables = [];

    // 1. Central Liquid Morphing 3D Sculpture (Custom GLSL)
    const fluidUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    const blobGeo = new THREE.IcosahedronGeometry(2.55, 64);
    const blobMat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: fluidUniforms,
      transparent: true,
    });
    const fluidBlob = new THREE.Mesh(blobGeo, blobMat);
    fluidBlob.position.set(2.3, 0.15, -1.2);
    scene.add(fluidBlob);
    disposables.push(blobGeo, blobMat);

    // 2. Orbiting Futuristic Wireframe Energy Shell
    const shellGeo = new THREE.TorusKnotGeometry(3.4, 0.06, 160, 20, 2, 3);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    shell.position.set(2.3, 0.15, -1.2);
    scene.add(shell);
    disposables.push(shellGeo, shellMat);

    // 3. Secondary Distant Morphing Accent Ring (Left balance)
    const ringGeo = new THREE.TorusGeometry(2.1, 0.03, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.25,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(-4.6, -1.2, -3.5);
    ring.rotation.x = Math.PI / 3;
    scene.add(ring);
    disposables.push(ringGeo, ringMat);

    // 4. Deep Glowing Particle Field (Blue + Violet + Cyan)
    const particleCount = 900;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cBlue = new THREE.Color(0x3b82f6);
    const cPurple = new THREE.Color(0x9333ea);
    const cCyan = new THREE.Color(0x22d3ee);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 32;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 26 - 4;

      const pick = i % 3 === 0 ? cBlue : i % 3 === 1 ? cPurple : cCyan;
      colors[i3] = pick.r;
      colors[i3 + 1] = pick.g;
      colors[i3 + 2] = pick.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);
    disposables.push(particlesGeo, particlesMat);

    // Mouse & Scroll Parallax
    const targetMouse = { x: 0, y: 0 };
    const smoothMouse = { x: 0, y: 0 };
    let scrollY = window.scrollY || 0;

    const onMouseMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      // Keep hero composition balanced on mobile
      if (w < 900) {
        fluidBlob.position.set(0, 0.8, -2.5);
        shell.position.set(0, 0.8, -2.5);
      } else {
        fluidBlob.position.set(2.3, 0.15, -1.2);
        shell.position.set(2.3, 0.15, -1.2);
      }
    };

    onResize();
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let animId;

    function tick() {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.045;
        smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.045;

        fluidUniforms.uTime.value = elapsed;
        fluidUniforms.uMouse.value.set(smoothMouse.x, smoothMouse.y);

        fluidBlob.rotation.y = elapsed * 0.14 + smoothMouse.x * 0.35;
        fluidBlob.rotation.x = elapsed * 0.09 + smoothMouse.y * 0.25;

        shell.rotation.y = -elapsed * 0.08;
        shell.rotation.z = elapsed * 0.06;

        ring.rotation.z = elapsed * 0.15;
        ring.rotation.y = elapsed * 0.1;

        particles.rotation.y = elapsed * 0.02 + smoothMouse.x * 0.08;
        particles.rotation.x = smoothMouse.y * 0.05;

        const scrollRatio = Math.min(scrollY / 2600, 1);
        camera.position.x = smoothMouse.x * 0.85;
        camera.position.y = smoothMouse.y * 0.55 - scrollRatio * 1.4;
        camera.position.z = 9.5 + scrollRatio * 1.8;
        camera.lookAt(0, -scrollRatio * 0.6, -1.5);
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d?.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      <div ref={containerRef} className="w-full h-full" />
      {/* Subtle cinematic vignette for crisp readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, transparent 25%, rgba(4, 4, 7, 0.72) 100%)',
        }}
      />
    </div>
  );
}
