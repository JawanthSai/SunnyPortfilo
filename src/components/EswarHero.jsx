import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';

export function EswarHero() {
  const heroRef = useRef(null);
  const webglRef = useRef(null);
  const textCanvasRef = useRef(null);

  // 1. GSAP smooth entrance & subtle cinematic sheen/motion
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.eswar-stage-wrap', {
        scale: 0.94,
        opacity: 0,
        duration: 1.3,
        ease: 'power3.out',
      });
      gsap.from('.eswar-tagline-main', {
        y: 22,
        opacity: 0,
        duration: 1,
        delay: 0.35,
        ease: 'power3.out',
      });
      gsap.from('.eswar-tagline-sub', {
        y: 16,
        opacity: 0,
        duration: 0.9,
        delay: 0.55,
        ease: 'power3.out',
      });
      gsap.from('.eswar-hero-actions', {
        y: 14,
        opacity: 0,
        duration: 0.85,
        delay: 0.72,
        ease: 'power3.out',
      });

      gsap.to('.eswar-backlight', {
        scale: 1.08,
        opacity: 0.9,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // 2. Three.js WebGL Volumetric Atmosphere & 3D Neural Particle Cloud
  useEffect(() => {
    const container = webglRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040406, 0.036);

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 18);

    const disposables = [];

    // Neural cloud particles (silver-white, electric blue, violet)
    const count = 720;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cSilver = new THREE.Color(0xe2e8f0);
    const cBlue = new THREE.Color(0x38bdf8);
    const cViolet = new THREE.Color(0x8b5cf6);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 52;
      positions[i3 + 1] = (Math.random() - 0.5) * 28;
      positions[i3 + 2] = (Math.random() - 0.5) * 40 - 6;

      const r = Math.random();
      const col = r < 0.5 ? cSilver : r < 0.8 ? cBlue : cViolet;
      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const cloud = new THREE.Points(pGeo, pMat);
    scene.add(cloud);
    disposables.push(pGeo, pMat);

    // Subtle 3D orbital wireframe halo behind typography
    const ringGeo = new THREE.TorusGeometry(9.5, 0.02, 10, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.12,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(0, 0, -6);
    ring.rotation.x = Math.PI / 2.8;
    scene.add(ring);
    disposables.push(ringGeo, ringMat);

    // Distant receding horizon grid
    const grid = new THREE.GridHelper(90, 44, 0x38bdf8, 0x1e1b4b);
    grid.position.y = -7.6;
    grid.material.transparent = true;
    grid.material.opacity = 0.18;
    scene.add(grid);
    disposables.push(grid.geometry, grid.material);

    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const onMouseMove = (e) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId;

    function animate() {
      const t = clock.getElapsedTime();

      if (!prefersReduced) {
        mouse.x += (target.x - mouse.x) * 0.04;
        mouse.y += (target.y - mouse.y) * 0.04;

        camera.position.x = mouse.x * 1.9 + Math.sin(t * 0.18) * 0.45;
        camera.position.y = 0.8 + mouse.y * 0.9 + Math.cos(t * 0.15) * 0.25;
        camera.lookAt(0, 0, -4);

        cloud.rotation.y = t * 0.018;
        cloud.rotation.x = Math.sin(t * 0.08) * 0.04;
        ring.rotation.z = t * 0.05;
        grid.position.z = (t * 0.8) % (90 / 44);
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    }

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d && typeof d.dispose === 'function' && d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // 3. Live Animated AI Neural Network + Metallic Titanium Canvas inside "ESWAR"
  useEffect(() => {
    const canvas = textCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let w = 0;
    let h = 0;

    // Neural nodes & pulses inside the typography
    const nodes = Array.from({ length: 68 }, (_, i) => ({
      rx: Math.random(),
      ry: Math.random(),
      vx: (Math.random() - 0.5) * 0.00075,
      vy: (Math.random() - 0.5) * 0.0014,
      r: 1.5 + (i % 4 === 0 ? 1.8 : 0.7),
      color: i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#a78bfa' : '#f1f5f9',
    }));

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    let start = performance.now();

    function draw(now) {
      const t = prefersReduced ? 0 : (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);

      // Compute responsive font size so "ESWAR" fills ~86% of container width
      const fontSize = Math.min(w * 0.255, h * 0.88);
      const fontSpec = `900 ${fontSize}px "Anton", "Impact", sans-serif`;

      // Step A: Draw sharp "ESWAR" text mask
      ctx.save();
      ctx.font = fontSpec;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('ESWAR', w / 2, h / 2 + fontSize * 0.03);

      // Step B: Clip everything inside "ESWAR"
      ctx.globalCompositeOperation = 'source-in';

      // Metallic dark-chrome / brushed-titanium base gradient
      const baseGrad = ctx.createLinearGradient(0, h * 0.08, 0, h * 0.92);
      baseGrad.addColorStop(0, '#f8fafc');
      baseGrad.addColorStop(0.28, '#cbd5e1');
      baseGrad.addColorStop(0.52, '#334155');
      baseGrad.addColorStop(0.75, '#0f172a');
      baseGrad.addColorStop(1, '#94a3b8');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle atmospheric electric-blue & violet internal nebula glow
      const glowBlue = ctx.createRadialGradient(
        w * (0.3 + Math.sin(t * 0.35) * 0.08),
        h * 0.45,
        10,
        w * 0.3,
        h * 0.45,
        w * 0.35
      );
      glowBlue.addColorStop(0, 'rgba(56, 189, 248, 0.55)');
      glowBlue.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = glowBlue;
      ctx.fillRect(0, 0, w, h);

      const glowViolet = ctx.createRadialGradient(
        w * (0.7 + Math.cos(t * 0.3) * 0.08),
        h * 0.55,
        10,
        w * 0.7,
        h * 0.55,
        w * 0.35
      );
      glowViolet.addColorStop(0, 'rgba(139, 92, 246, 0.5)');
      glowViolet.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = glowViolet;
      ctx.fillRect(0, 0, w, h);

      // Brushed circuit-board horizontal/vertical micro-traces
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)';
      ctx.lineWidth = 1;
      const step = Math.max(18, Math.floor(w / 42));
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Live neural network connections & flowing synaptic nodes inside letters
      const maxLink = Math.min(w, h) * 0.34;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.rx += n.vx;
          n.ry += n.vy;
          if (n.rx < 0 || n.rx > 1) n.vx *= -1;
          if (n.ry < 0 || n.ry > 1) n.vy *= -1;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const ax = nodes[i].rx * w;
        const ay = nodes[i].ry * h;
        for (let j = i + 1; j < nodes.length; j++) {
          const bx = nodes[j].rx * w;
          const by = nodes[j].ry * h;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < maxLink) {
            const alpha = (1 - d / maxLink) * 0.72;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.strokeStyle =
              j % 2 === 0
                ? `rgba(56, 189, 248, ${alpha})`
                : `rgba(196, 181, 253, ${alpha * 0.85})`;
            ctx.lineWidth = d < maxLink * 0.45 ? 1.5 : 0.85;
            ctx.stroke();
          }
        }
      }

      // Flowing neural nodes
      for (const n of nodes) {
        const px = n.rx * w;
        const py = n.ry * h;
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.shadowColor = n.color;
        ctx.shadowBlur = 10;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Sweeping metallic chrome reflection sheen across ESWAR
      const sweepX = ((t * 0.16) % 1.6 - 0.3) * w;
      const sheen = ctx.createLinearGradient(sweepX - 120, 0, sweepX + 120, h * 0.35);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
      sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.34)');
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, w, h);

      ctx.restore();

      // Step C: Crisp outer titanium stroke rim for 3D dimensional edge
      ctx.save();
      ctx.font = fontSpec;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = 'rgba(241, 245, 249, 0.42)';
      ctx.strokeText('ESWAR', w / 2, h / 2 + fontSize * 0.03);
      ctx.restore();

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    }

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section ref={heroRef} className="eswar-hero" aria-label="ESWAR Hero">
      {/* Three.js WebGL Volumetric Background */}
      <div ref={webglRef} className="eswar-webgl" aria-hidden="true" />

      {/* Subtle repeated AI/tech typography wall */}
      <div className="cinema-wall-text" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="cinema-wall-row">
            ARTIFICIAL INTELLIGENCE · NEURAL NETWORKS · MACHINE LEARNING · DEEP LEARNING ·
            AI AGENTS · FULL STACK ENGINEERING · COMPUTATIONAL INTELLIGENCE · CYBERSECURITY ·
          </div>
        ))}
      </div>

      {/* Volumetric silver-blue-violet light behind ESWAR */}
      <div className="eswar-backlight" aria-hidden="true" />

      {/* Massive ESWAR 3D Metallic + Live AI Neural Typography */}
      <div
        className="eswar-stage-wrap"
        role="button"
        tabIndex={0}
        aria-label="Open portfolio details"
        title="Click to view portfolio details"
        style={{ cursor: 'pointer' }}
        onClick={() => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      >
        <h1 className="sr-only">ESWAR</h1>
        <canvas ref={textCanvasRef} className="eswar-text-canvas" />
      </div>

      {/* Personal Portfolio Identity */}
      <div className="eswar-identity">
        <p className="eswar-tagline-main">
          BUILDING INTELLIGENCE. CREATING THE FUTURE.
        </p>
        <p className="eswar-tagline-sub">
          AI ENGINEER &nbsp;|&nbsp; MACHINE LEARNING &nbsp;|&nbsp; FULL STACK DEVELOPER
        </p>
        <div className="eswar-hero-actions">
          <a href="#projects" className="cinema-btn-light">
            Explore Work <ArrowUpRight size={14} />
          </a>
          <a href="#contact" className="cinema-btn-outline">
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
