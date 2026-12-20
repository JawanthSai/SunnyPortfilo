import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function CyberBackground() {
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
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05090e, 0.032);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 16);

    // Track geometries & materials for clean disposal
    const disposables = [];

    // 1. 3D Cyber Core / Wireframe Shield Globe
    const coreGroup = new THREE.Group();
    coreGroup.position.set(4.5, 0.6, -2);
    scene.add(coreGroup);

    const outerGeo = new THREE.IcosahedronGeometry(5.2, 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const outerSphere = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerSphere);
    disposables.push(outerGeo, outerMat);

    const innerGeo = new THREE.IcosahedronGeometry(3.6, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const innerSphere = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerSphere);
    disposables.push(innerGeo, innerMat);

    // Orbital security rings
    const ring1Geo = new THREE.TorusGeometry(6.8, 0.03, 12, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 8;
    coreGroup.add(ring1);
    disposables.push(ring1Geo, ring1Mat);

    const ring2Geo = new THREE.TorusGeometry(8.1, 0.025, 12, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.z = Math.PI / 6;
    coreGroup.add(ring2);
    disposables.push(ring2Geo, ring2Mat);

    // Glowing vertex nodes around the outer icosahedron
    const nodePointsGeo = new THREE.IcosahedronGeometry(5.22, 2);
    const nodePointsMat = new THREE.PointsMaterial({
      color: 0x34d399,
      size: 0.14,
      transparent: true,
      opacity: 0.72,
    });
    const nodePoints = new THREE.Points(nodePointsGeo, nodePointsMat);
    coreGroup.add(nodePoints);
    disposables.push(nodePointsGeo, nodePointsMat);

    // 2. Deep 3D Neural / Data Particle Cloud
    const particleCount = 650;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cEmerald = new THREE.Color(0x10b981);
    const cCyan = new THREE.Color(0x22d3ee);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 48;
      positions[i3 + 1] = (Math.random() - 0.5) * 28;
      positions[i3 + 2] = (Math.random() - 0.5) * 42 - 6;

      const mix = Math.random() > 0.45 ? cEmerald : cCyan;
      colors[i3] = mix.r;
      colors[i3 + 1] = mix.g;
      colors[i3 + 2] = mix.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particleCloud = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleCloud);
    disposables.push(particlesGeo, particlesMat);

    // 3. Secondary Floating Geometric Satellite (left side balance)
    const satGeo = new THREE.OctahedronGeometry(1.7, 0);
    const satMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const satellite = new THREE.Mesh(satGeo, satMat);
    satellite.position.set(-8.2, 2.8, -4);
    scene.add(satellite);
    disposables.push(satGeo, satMat);

    // 4. 3D Perspective Infrastructure Grid Floor
    const gridHelper = new THREE.GridHelper(90, 42, 0x10b981, 0x0b3a40);
    gridHelper.position.y = -7.5;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.22;
    scene.add(gridHelper);
    disposables.push(gridHelper.geometry, gridHelper.material);

    // Pointer parallax & scroll depth
    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let scrollY = window.scrollY || 0;

    const onMouseMove = (e) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = -(e.clientY / window.innerHeight) * 2 + 1;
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
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    // Animation loop
    let animId;
    const clock = new THREE.Clock();

    function renderLoop() {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        mouse.x += (target.x - mouse.x) * 0.04;
        mouse.y += (target.y - mouse.y) * 0.04;

        camera.position.x = mouse.x * 2.2;
        camera.position.y = 2.2 + mouse.y * 1.15 - Math.min(scrollY * 0.0022, 3.2);
        camera.lookAt(0, 0, -2);

        outerSphere.rotation.y = elapsed * 0.09;
        outerSphere.rotation.x = elapsed * 0.04;
        nodePoints.rotation.copy(outerSphere.rotation);

        innerSphere.rotation.y = -elapsed * 0.14;
        innerSphere.rotation.z = elapsed * 0.07;

        ring1.rotation.z = elapsed * 0.12;
        ring2.rotation.y = -elapsed * 0.09;

        satellite.rotation.x = elapsed * 0.22;
        satellite.rotation.y = elapsed * 0.18;
        satellite.position.y = 2.8 + Math.sin(elapsed * 0.7) * 0.45;

        particleCloud.rotation.y = elapsed * 0.018;
        gridHelper.position.z = (elapsed * 1.2) % (90 / 42);
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(renderLoop);
      }
    }

    renderLoop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      disposables.forEach((item) => {
        if (item && typeof item.dispose === 'function') item.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="cyber-bg" aria-hidden="true">
      <div className="cyber-bg-glow" />
      <div ref={containerRef} className="cyber-bg-canvas" />
      <div className="cyber-bg-scanline" />
    </div>
  );
}
