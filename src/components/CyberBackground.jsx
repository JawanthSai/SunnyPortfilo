import { useEffect, useRef } from 'react';

const CODE_SNIPPETS = [
  'nmap -sV -sC target',
  'const agent = new LLM();',
  'SHA-256 // VERIFIED',
  'iptables -A INPUT -j DROP',
  'OSINT::recon(domain)',
  'TLS 1.3 :: ENCRYPTED',
  'def analyze_packet(pkt):',
  '0x7fff5fbff8c0',
  'SELECT * FROM threats',
  'firewall.status = ACTIVE',
  'model.predict(mri_2d)',
  'ssh -i id_ed25519 sec@node',
  'CVE-2025 // PATCHED',
  'iot.hardening(true)',
];

export function CyberBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: -1000, y: -1000 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const handleMouseLeave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Network infrastructure nodes
    const nodeCount = Math.min(58, Math.max(28, Math.floor((width * height) / 24000)));
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: i % 6 === 0 ? 3.2 : 1.7 + Math.random() * 1.4,
      hub: i % 6 === 0,
      color: i % 3 === 0 ? '#06b6d4' : '#10b981',
    }));

    // Floating code / cybersecurity tokens
    const snippets = Array.from({ length: 14 }, (_, i) => ({
      text: CODE_SNIPPETS[i % CODE_SNIPPETS.length],
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -0.14 - Math.random() * 0.18,
      alpha: 0.08 + Math.random() * 0.09,
    }));

    // Moving data packets along connections
    const packets = [];

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      // Draw drifting code snippets
      ctx.font = '11px "JetBrains Mono", ui-monospace, monospace';
      for (const s of snippets) {
        if (!prefersReducedMotion) {
          s.y += s.vy;
          if (s.y < -20) {
            s.y = height + 20;
            s.x = Math.random() * width;
          }
        }
        ctx.fillStyle = `rgba(16, 185, 129, ${s.alpha})`;
        ctx.fillText(s.text, s.x, s.y);
      }

      // Move nodes
      for (const n of nodes) {
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }

      const maxDist = 155;

      // Connect nearby nodes (IT network topology)
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${opacity})`;
            ctx.lineWidth = a.hub || b.hub ? 1 : 0.65;
            ctx.stroke();

            // Randomly spawn packet pulses
            if (!prefersReducedMotion && packets.length < 18 && Math.random() < 0.0007) {
              packets.push({ a, b, t: 0, speed: 0.008 + Math.random() * 0.012 });
            }
          }
        }

        // Interactive cursor link
        const mdx = nodes[i].x - pointer.x;
        const mdy = nodes[i].y - pointer.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 180) {
          const opacity = (1 - mdist / 180) * 0.35;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      // Draw moving packets
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.t += p.speed;
        if (p.t >= 1) {
          packets.splice(i, 1);
          continue;
        }
        const px = p.a.x + (p.b.x - p.a.x) * p.t;
        const py = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#22d3ee';
        ctx.shadowColor = '#22d3ee';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw nodes (servers / endpoints)
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.globalAlpha = n.hub ? 0.72 : 0.45;
        ctx.fill();

        if (n.hub) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 5, 0, Math.PI * 2);
          ctx.strokeStyle = n.color;
          ctx.globalAlpha = 0.2;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="cyber-bg" aria-hidden="true">
      <div className="cyber-bg-grid" />
      <div className="cyber-bg-glow" />
      <canvas ref={canvasRef} className="cyber-bg-canvas" />
      <div className="cyber-bg-scanline" />
    </div>
  );
}
