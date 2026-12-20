import { useState } from 'react';
import { Brain, Cpu, ShieldCheck, Terminal } from 'lucide-react';

function getFallbackMeta(label = '') {
  const upper = label.toUpperCase();
  if (upper.includes('IOT')) {
    return { Icon: Cpu, tag: 'IOT // HARDENING', accent: '#06b6d4' };
  }
  if (upper.includes('MACHINE LEARNING')) {
    return { Icon: Brain, tag: 'AI // NEURAL MODEL', accent: '#34d399' };
  }
  if (upper.includes('AI & SECURITY')) {
    return { Icon: ShieldCheck, tag: 'SEC // LLM AGENT', accent: '#10b981' };
  }
  return { Icon: Terminal, tag: 'SYSTEM // ACTIVE', accent: '#10b981' };
}

export function PhotoSlot({
  src,
  alt,
  label,
  variant = 'landscape',
  objectPosition = 'center',
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const { Icon, tag, accent } = getFallbackMeta(label);
    return (
      <div className="photo-slot-fallback tech-card-art" aria-label={alt}>
        <div className="tech-art-grid" />
        <div className="tech-art-ring" style={{ borderColor: accent }} />
        <div className="photo-slot-icon" style={{ borderColor: accent, color: accent }}>
          <Icon size={variant === 'portrait' ? 32 : 28} />
        </div>
        <span className="photo-slot-label">{label}</span>
        <span className="tech-art-tag">{tag}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="photo-slot-img"
      style={{ objectPosition }}
      onError={() => setFailed(true)}
      loading={variant === 'portrait' ? 'eager' : 'lazy'}
    />
  );
}
