export function ProjectDiagram({ projectId }) {
  switch (projectId) {
    case 'ai-security-agents':
      return (
        <svg viewBox="0 0 420 220" className="project-diagram-svg" role="img" aria-label="AI-Powered Security Agents Architecture Diagram">
          <defs>
            <linearGradient id="ag1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <g className="diag-grid" stroke="rgba(16,185,129,0.1)" strokeWidth="1">
            <path d="M0 55 H420 M0 110 H420 M0 165 H420 M70 0 V220 M140 0 V220 M210 0 V220 M280 0 V220 M350 0 V220" />
          </g>
          {/* Connection lines */}
          <path d="M98 110 H148 M242 110 H292 M195 74 V42 M195 146 V178" stroke="#10b981" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.8" />
          <polygon points="146,106 154,110 146,114" fill="#10b981" />
          <polygon points="290,106 298,110 290,114" fill="#06b6d4" />
          {/* Nodes */}
          <rect x="20" y="84" width="78" height="52" rx="10" fill="url(#ag1)" stroke="#10b981" strokeWidth="1.5" />
          <text x="59" y="107" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="JetBrains Mono">OSINT</text>
          <text x="59" y="122" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">RECON</text>

          <rect x="154" y="74" width="88" height="72" rx="12" fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth="2" />
          <text x="198" y="105" textAnchor="middle" fill="#ecfdf5" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono">LLM AGENT</text>
          <text x="198" y="121" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono">LANGCHAIN</text>

          <rect x="154" y="16" width="88" height="26" rx="7" fill="rgba(6,182,212,0.12)" stroke="#06b6d4" strokeWidth="1.2" />
          <text x="198" y="33" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontFamily="JetBrains Mono">EXPLOIT DB</text>

          <rect x="154" y="178" width="88" height="26" rx="7" fill="rgba(6,182,212,0.12)" stroke="#06b6d4" strokeWidth="1.2" />
          <text x="198" y="195" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontFamily="JetBrains Mono">NMAP / BURP</text>

          <rect x="298" y="84" width="102" height="52" rx="10" fill="rgba(6,182,212,0.14)" stroke="#06b6d4" strokeWidth="1.5" />
          <text x="349" y="107" textAnchor="middle" fill="#cffafe" fontSize="10" fontFamily="JetBrains Mono">AUTO REPORT</text>
          <text x="349" y="122" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">THREAT SCORE</text>
        </svg>
      );

    case 'brain-tumor-cnn':
      return (
        <svg viewBox="0 0 420 220" className="project-diagram-svg" role="img" aria-label="Brain Tumor Detection CNN Architecture Diagram">
          <g stroke="rgba(16,185,129,0.1)" strokeWidth="1">
            <path d="M0 55 H420 M0 110 H420 M0 165 H420 M70 0 V220 M140 0 V220 M210 0 V220 M280 0 V220 M350 0 V220" />
          </g>
          {/* MRI Input */}
          <rect x="22" y="68" width="66" height="84" rx="10" fill="rgba(15,23,36,0.9)" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="55" cy="108" r="20" fill="none" stroke="#6ee7b7" strokeWidth="1.5" opacity="0.8" />
          <circle cx="61" cy="102" r="6" fill="#34d399" opacity="0.85" />
          <text x="55" y="168" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">2D MRI</text>

          {/* Conv Layers */}
          <path d="M88 110 H116" stroke="#10b981" strokeWidth="1.6" />
          <rect x="116" y="60" width="38" height="100" rx="6" fill="rgba(16,185,129,0.22)" stroke="#10b981" strokeWidth="1.4" />
          <rect x="164" y="72" width="34" height="76" rx="6" fill="rgba(6,182,212,0.22)" stroke="#06b6d4" strokeWidth="1.4" />
          <rect x="208" y="84" width="30" height="52" rx="6" fill="rgba(16,185,129,0.26)" stroke="#34d399" strokeWidth="1.4" />
          <path d="M154 110 H164 M198 110 H208 M238 110 H266" stroke="#34d399" strokeWidth="1.6" />
          <text x="176" y="176" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="JetBrains Mono">CONV + MAXPOOL</text>

          {/* Dense / Classification */}
          <rect x="266" y="76" width="44" height="68" rx="8" fill="rgba(6,182,212,0.16)" stroke="#06b6d4" strokeWidth="1.5" />
          <circle cx="288" cy="94" r="4" fill="#67e8f9" />
          <circle cx="288" cy="110" r="4" fill="#67e8f9" />
          <circle cx="288" cy="126" r="4" fill="#67e8f9" />
          <path d="M310 110 H334" stroke="#06b6d4" strokeWidth="1.6" />

          {/* Output */}
          <rect x="334" y="82" width="66" height="56" rx="10" fill="rgba(16,185,129,0.2)" stroke="#34d399" strokeWidth="1.8" />
          <text x="367" y="106" textAnchor="middle" fill="#ecfdf5" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">MASK</text>
          <text x="367" y="121" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono">SEGMENT</text>
        </svg>
      );

    case 'iot-security':
      return (
        <svg viewBox="0 0 420 220" className="project-diagram-svg" role="img" aria-label="IoT Security Attack Analysis Diagram">
          <g stroke="rgba(6,182,212,0.1)" strokeWidth="1">
            <path d="M0 55 H420 M0 110 H420 M0 165 H420 M70 0 V220 M140 0 V220 M210 0 V220 M280 0 V220 M350 0 V220" />
          </g>
          {/* IoT Devices */}
          <rect x="24" y="42" width="76" height="36" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4" strokeWidth="1.4" />
          <text x="62" y="64" textAnchor="middle" fill="#cffafe" fontSize="9" fontFamily="JetBrains Mono">SENSOR</text>
          <rect x="24" y="92" width="76" height="36" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4" strokeWidth="1.4" />
          <text x="62" y="114" textAnchor="middle" fill="#cffafe" fontSize="9" fontFamily="JetBrains Mono">CAMERA</text>
          <rect x="24" y="142" width="76" height="36" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4" strokeWidth="1.4" />
          <text x="62" y="164" textAnchor="middle" fill="#cffafe" fontSize="9" fontFamily="JetBrains Mono">ROUTER</text>

          {/* Lines to Shield Gateway */}
          <path d="M100 60 L170 110 M100 110 H170 M100 160 L170 110" stroke="#06b6d4" strokeWidth="1.4" opacity="0.8" />

          {/* Gateway / Shield */}
          <polygon points="212,56 260,76 260,126 212,162 164,126 164,76" fill="rgba(16,185,129,0.18)" stroke="#10b981" strokeWidth="2" />
          <text x="212" y="106" textAnchor="middle" fill="#ecfdf5" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">SHIELD</text>
          <text x="212" y="120" textAnchor="middle" fill="#6ee7b7" fontSize="7.5" fontFamily="JetBrains Mono">HARDENED</text>

          {/* Attack Vector / Mitigation */}
          <path d="M260 110 H304" stroke="#10b981" strokeWidth="1.6" strokeDasharray="4 3" />
          <rect x="304" y="70" width="94" height="80" rx="10" fill="rgba(15,23,36,0.9)" stroke="#34d399" strokeWidth="1.5" />
          <text x="351" y="96" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontFamily="JetBrains Mono">MITIGATION</text>
          <text x="351" y="114" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono">ACL · TLS</text>
          <text x="351" y="129" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono">FW RULES</text>
        </svg>
      );

    case 'accident-prevention-iot':
      return (
        <svg viewBox="0 0 420 220" className="project-diagram-svg" role="img" aria-label="Accident Prevention System Ultrasonic IoT Diagram">
          <g stroke="rgba(6,182,212,0.1)" strokeWidth="1">
            <path d="M0 55 H420 M0 110 H420 M0 165 H420 M70 0 V220 M140 0 V220 M210 0 V220 M280 0 V220 M350 0 V220" />
          </g>
          {/* Ultrasonic Sensor Waves */}
          <rect x="24" y="84" width="76" height="52" rx="10" fill="rgba(6,182,212,0.16)" stroke="#06b6d4" strokeWidth="1.6" />
          <text x="62" y="107" textAnchor="middle" fill="#cffafe" fontSize="9" fontFamily="JetBrains Mono">HC-SR04</text>
          <text x="62" y="121" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">ULTRASONIC</text>
          <path d="M108 98 Q120 110 108 122 M116 90 Q134 110 116 130" fill="none" stroke="#22d3ee" strokeWidth="1.6" opacity="0.85" />

          {/* Microcontroller */}
          <path d="M132 110 H164" stroke="#10b981" strokeWidth="1.6" />
          <rect x="164" y="74" width="96" height="72" rx="12" fill="rgba(16,185,129,0.16)" stroke="#10b981" strokeWidth="2" />
          <text x="212" y="105" textAnchor="middle" fill="#ecfdf5" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono">MCU CORE</text>
          <text x="212" y="121" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono">DIST &lt; 30cm</text>

          {/* Outputs */}
          <path d="M260 95 L302 68 M260 125 L302 152" stroke="#34d399" strokeWidth="1.6" />
          <rect x="302" y="46" width="94" height="44" rx="9" fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth="1.4" />
          <text x="349" y="72" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontFamily="JetBrains Mono">BUZZER ALERT</text>

          <rect x="302" y="130" width="94" height="44" rx="9" fill="rgba(6,182,212,0.16)" stroke="#06b6d4" strokeWidth="1.4" />
          <text x="349" y="156" textAnchor="middle" fill="#cffafe" fontSize="9" fontFamily="JetBrains Mono">AUTO BRAKE</text>
        </svg>
      );

    case 'global-warming-ml':
    default:
      return (
        <svg viewBox="0 0 420 220" className="project-diagram-svg" role="img" aria-label="Global Warming Analysis ML Forecast Diagram">
          <g stroke="rgba(16,185,129,0.1)" strokeWidth="1">
            <path d="M0 55 H420 M0 110 H420 M0 165 H420 M70 0 V220 M140 0 V220 M210 0 V220 M280 0 V220 M350 0 V220" />
          </g>
          {/* Chart Frame */}
          <path d="M40 36 V174 H386" stroke="#64748b" strokeWidth="1.5" fill="none" />
          {/* Historical Curve */}
          <polyline
            points="48,158 98,148 148,136 198,118 248,104"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Forecast Curve */}
          <polyline
            points="248,104 298,84 348,66 382,48"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2.4"
            strokeDasharray="6 4"
            strokeLinejoin="round"
          />
          {/* Data Points */}
          <circle cx="98" cy="148" r="4" fill="#10b981" />
          <circle cx="148" cy="136" r="4" fill="#10b981" />
          <circle cx="198" cy="118" r="4" fill="#10b981" />
          <circle cx="248" cy="104" r="5" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          <circle cx="298" cy="84" r="4" fill="#22d3ee" />
          <circle cx="348" cy="66" r="4" fill="#22d3ee" />
          <text x="148" y="196" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="JetBrains Mono">HISTORICAL DATA</text>
          <text x="315" y="196" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontFamily="JetBrains Mono">ML FORECAST</text>
          <rect x="52" y="42" width="110" height="24" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1" />
          <text x="107" y="58" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontFamily="JetBrains Mono">TEMP TREND +Δ°C</text>
        </svg>
      );
  }
}
