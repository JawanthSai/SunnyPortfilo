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
    scene.fog = new THREE.FogExp2(0xf2e9df, 0.025);

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 100);
    camera.position.set(0, 1.5, 16);

    const disposables = [];

    // Subtle warm terracotta/espresso 3D wireframe globe
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 0.2, -5);
    scene.add(coreGroup);

    const outerGeo = new THREE.IcosahedronGeometry(6.8, 2);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x9c563f,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const outerSphere = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerSphere);
    disposables.push(outerGeo, outerMat);

    const ringGeo = new THREE.TorusGeometry(8.6, 0.025, 12, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x1a1412,
      transparent: true,
      opacity: 0.09,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.4;
    ring.rotation.y = Math.PI / 10;
    coreGroup.add(ring);
    disposables.push(ringGeo, ringMat);

    // Subtle warm ambient particle dust
    const particleCount = 320;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 44;
      positions[i3 + 1] = (Math.random() - 0.5) * 26;
      positions[i3 + 2] = (Math.random() - 0.5) * 32 - 6;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0x9c563f,
      size: 0.09,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    const cloud = new THREE.Points(particlesGeo, particlesMat);
    scene.add(cloud);
    disposables.push(particlesGeo, particlesMat);

    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const onMouseMove = (e) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();

    function renderLoop() {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        mouse.x += (target.x - mouse.x) * 0.035;
        mouse.y += (target.y - mouse.y) * 0.035;

        camera.position.x = mouse.x * 1.4;
        camera.position.y = 1.5 + mouse.y * 0.8;
        camera.lookAt(0, 0, -4);

        outerSphere.rotation.y = elapsed * 0.055;
        outerSphere.rotation.x = elapsed * 0.025;
        ring.rotation.z = elapsed * 0.06;
        cloud.rotation.y = elapsed * 0.012;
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
      window.removeEventListener('resize', onResize);
      disposables.forEach((item) => item?.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="cyber-bg" aria-hidden="true">
      <div ref={containerRef} className="cyber-bg-canvas" />
    </div>
  );
}
