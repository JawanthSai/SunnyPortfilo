import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const glowRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) return;

    const glow = glowRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!glow || !ring || !dot) return;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...mouse };
    const glowPos = { ...mouse };
    let visible = false;
    let rafId;

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;

      if (!visible) {
        visible = true;
        glow.style.opacity = '1';
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }
    };

    const onOver = (e) => {
      if (e.target.closest('a, button, [role="button"], input, textarea')) {
        ring.classList.add('scale-150', 'border-violet-400/80', 'bg-violet-500/10');
      } else {
        ring.classList.remove('scale-150', 'border-violet-400/80', 'bg-violet-500/10');
      }
    };

    const onLeave = () => {
      visible = false;
      glow.style.opacity = '0';
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeave);

    function loop() {
      ringPos.x += (mouse.x - ringPos.x) * 0.16;
      ringPos.y += (mouse.y - ringPos.y) * 0.16;
      glowPos.x += (mouse.x - glowPos.x) * 0.08;
      glowPos.y += (mouse.y - glowPos.y) * 0.08;

      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      glow.style.transform = `translate3d(${glowPos.x}px, ${glowPos.y}px, 0) translate(-50%, -50%)`;

      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 hidden md:block" aria-hidden="true">
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-[560px] h-[560px] rounded-full opacity-0 transition-opacity duration-500 mix-blend-screen"
        style={{
          background:
            'radial-gradient(circle, rgba(99, 102, 241, 0.16) 0%, rgba(168, 85, 247, 0.08) 40%, transparent 70%)',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-blue-400/50 opacity-0 transition-[transform,opacity,background-color,border-color] duration-150"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-blue-300 shadow-[0_0_12px_rgba(96,165,250,0.9)] opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
