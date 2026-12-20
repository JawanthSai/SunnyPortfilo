import { useEffect, useRef, useState } from 'react';
import { Settings, X } from 'lucide-react';

export function AsciiOcean() {
  const preRef = useRef(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mode, setMode] = useState('calm'); // calm | storm | night
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let start = performance.now();

    const COLS = 66;
    const ROWS = 26;

    const shipArt = [
      '         |          ',
      '        /|  [HIRE]  ',
      '       / |   ME     ',
      '      /__|____      ',
      '   \\____________/   ',
    ];

    function render(now) {
      const t = prefersReduced ? 0 : ((now - start) / 1000) * speed;
      const amp = mode === 'storm' ? 2.6 : 1.35;
      const freq = mode === 'storm' ? 0.34 : 0.21;
      const horizonBase = Math.floor(ROWS * 0.48);

      const shipX = Math.floor(COLS * 0.48 + Math.sin(t * 0.45) * 4);
      const shipBob = Math.round(Math.sin(t * (mode === 'storm' ? 2.8 : 1.4)) * (mode === 'storm' ? 1.2 : 0.6));
      const shipTopY = horizonBase - 4 + shipBob;

      const lines = [];
      for (let r = 0; r < ROWS; r++) {
        let row = '';
        for (let c = 0; c < COLS; c++) {
          // Ship overlay
          const sr = r - shipTopY;
          const sc = c - shipX + 10;
          if (sr >= 0 && sr < shipArt.length && sc >= 0 && sc < shipArt[sr].length) {
            const ch = shipArt[sr][sc];
            if (ch !== ' ') {
              row += ch;
              continue;
            }
          }

          const wave =
            Math.sin(c * freq + t * (mode === 'storm' ? 3.2 : 1.6)) * amp +
            Math.sin(c * 0.11 - t * 1.1 + r * 0.25) * 0.7;

          const surface = horizonBase + wave;

          if (r < surface - 1) {
            // Subtle stars in night sky
            const starHash = ((r * 73856093) ^ (c * 19349663)) & 255;
            if (mode === 'night' && starHash === 7) {
              row += '.';
            } else if (starHash === 19 && r < horizonBase - 4) {
              row += '·';
            } else {
              row += ' ';
            }
          } else if (r < surface) {
            row += mode === 'storm' ? '^' : '~';
          } else {
            const depth = (r - surface) / (ROWS - horizonBase);
            const crest = Math.sin(c * 0.26 - t * 2.1 + r * 0.65);
            if (depth < 0.2) {
              row += crest > 0.35 ? '=' : '~';
            } else if (depth < 0.55) {
              row += crest > 0.4 ? '~' : '-';
            } else {
              row += crest > 0.55 ? '=' : crest > 0 ? '-' : ' ';
            }
          }
        }
        lines.push(row);
      }

      if (preRef.current) {
        preRef.current.textContent = lines.join('\n');
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    }

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [mode, speed]);

  return (
    <div className={`ascii-ocean-wrap mode-${mode}`} aria-hidden="true">
      <div className="ascii-ocean-fade" />
      <pre ref={preRef} className="ascii-ocean-pre" />

      <div className="ocean-control-anchor">
        {settingsOpen && (
          <div className="ocean-popover" role="dialog" aria-label="Ocean settings">
            <div className="ocean-popover-head">
              <span className="ui-label accent-text">OCEAN SETTINGS</span>
              <button
                type="button"
                className="icon-btn-tiny"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close ocean settings"
              >
                <X size={13} />
              </button>
            </div>

            <div className="ocean-control-group">
              <div className="ocean-control-label">
                <span>SPEED</span>
                <span>{speed.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.4"
                max="2.2"
                step="0.2"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="ocean-slider"
              />
            </div>

            <div className="ocean-control-group">
              <div className="ocean-control-label">
                <span>WEATHER</span>
              </div>
              <div className="ocean-seg-row">
                {['calm', 'storm', 'night'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`ocean-seg-btn ${mode === m ? 'active' : ''}`}
                    onClick={() => setMode(m)}
                  >
                    {m.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          className="ocean-gear-btn"
          onClick={() => setSettingsOpen((prev) => !prev)}
          aria-label="Toggle ocean settings"
          title="Ocean settings"
        >
          <Settings size={15} />
        </button>
      </div>
    </div>
  );
}
