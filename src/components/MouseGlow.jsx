import { useEffect, useRef } from 'react';

export function MouseGlow() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const outerPos = { x: target.x, y: target.y };
    const innerPos = { x: target.x, y: target.y };
    let visible = false;
    let rafId;

    const onMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        outer.style.opacity = '1';
        inner.style.opacity = '1';
      }
    };

    const onMouseLeave = () => {
      visible = false;
      outer.style.opacity = '0';
      inner.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    function animate() {
      outerPos.x += (target.x - outerPos.x) * 0.09;
      outerPos.y += (target.y - outerPos.y) * 0.09;

      innerPos.x += (target.x - innerPos.x) * 0.22;
      innerPos.y += (target.y - innerPos.y) * 0.22;

      outer.style.transform = `translate3d(${outerPos.x}px, ${outerPos.y}px, 0) translate(-50%, -50%)`;
      inner.style.transform = `translate3d(${innerPos.x}px, ${innerPos.y}px, 0) translate(-50%, -50%)`;

      rafId = requestAnimationFrame(animate);
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div className="mouse-glow-layer" aria-hidden="true">
      <div ref={outerRef} className="mouse-glow-outer" />
      <div ref={innerRef} className="mouse-glow-inner" />
    </div>
  );
}
