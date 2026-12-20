import { useState } from 'react';
import { ImagePlus, ShieldCheck } from 'lucide-react';

export function PhotoSlot({
  src,
  alt,
  label,
  hint,
  variant = 'landscape',
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="photo-slot-fallback" aria-label={alt}>
        <div className="photo-slot-icon">
          {variant === 'portrait' ? <ShieldCheck size={30} /> : <ImagePlus size={26} />}
        </div>
        <span className="photo-slot-label">{label}</span>
        {hint && <span className="photo-slot-hint">{hint}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="photo-slot-img"
      onError={() => setFailed(true)}
      loading={variant === 'portrait' ? 'eager' : 'lazy'}
    />
  );
}
