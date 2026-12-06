import React from 'react';

export default function ProjectBlueprintSvg({ type, className = 'w-full h-full' }) {
  if (type === 'pipe-crawler') {
    return (
      <svg viewBox="0 0 420 220" className={className} role="img" aria-label="Miniature Pipe Inspection Crawling Robot Schematic">
        <defs>
          <pattern id="gridPipe" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(56,189,248,0.1)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="420" height="220" fill="#050507" />
        <rect width="420" height="220" fill="url(#gridPipe)" />
        {/* Pipe walls */}
        <line x1="20" y1="44" x2="400" y2="44" stroke="#52525b" strokeWidth="3" strokeDasharray="8 4" />
        <line x1="20" y1="176" x2="400" y2="176" stroke="#52525b" strokeWidth="3" strokeDasharray="8 4" />
        <text x="26" y="34" fill="#94a3b8" fontSize="9" fontFamily="monospace">INNER PIPE WALL (MINIATURIZED TO ENDOSCOPY SCALE)</text>
        {/* Compliant wall-pressing linkages */}
        <g stroke="#38bdf8" strokeWidth="2" fill="none">
          <line x1="120" y1="86" x2="105" y2="54" />
          <line x1="150" y1="86" x2="135" y2="54" />
          <line x1="270" y1="86" x2="285" y2="54" />
          <line x1="300" y1="86" x2="315" y2="54" />
          <line x1="120" y1="134" x2="105" y2="166" />
          <line x1="150" y1="134" x2="135" y2="166" />
          <line x1="270" y1="134" x2="285" y2="166" />
          <line x1="300" y1="134" x2="315" y2="166" />
        </g>
        {/* Contact rollers */}
        {[120, 298].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="52" r="7" fill="#0ea5e9" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="2" />
            <circle cx={cx} cy="168" r="7" fill="#0ea5e9" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="2" />
          </g>
        ))}
        {/* Chassis body */}
        <rect x="95" y="84" width="230" height="52" rx="10" fill="#101014" stroke="#38bdf8" strokeWidth="2" />
        {/* DC Motor & Timing Belt */}
        <rect x="115" y="96" width="54" height="28" rx="4" fill="#09090c" stroke="#10b981" strokeWidth="1.8" />
        <text x="142" y="113" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="monospace">DC MTR</text>
        <circle cx="194" cy="110" r="11" fill="#09090c" stroke="#f59e0b" strokeWidth="2" />
        <circle cx="272" cy="110" r="11" fill="#09090c" stroke="#f59e0b" strokeWidth="2" />
        <line x1="194" y1="99" x2="272" y2="99" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 2" />
        <line x1="194" y1="121" x2="272" y2="121" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 2" />
        <text x="233" y="131" textAnchor="middle" fill="#fbbf24" fontSize="8" fontFamily="monospace">TIMING BELT DRIVE</text>
        {/* Inspection optics tip */}
        <path d="M325 94 L344 102 L344 118 L325 126 Z" fill="#38bdf8" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="1.5" />
        <path d="M348 110 L386 110" stroke="#10b981" strokeWidth="2" strokeDasharray="3 3" />
        <polygon points="384,106 393,110 384,114" fill="#10b981" />
        <text x="26" y="202" fill="#38bdf8" fontSize="9.5" fontFamily="monospace">B.Sc. THESIS SCHEMATIC · 10+ PROTOTYPES · TRACTION &amp; CLEARANCE</text>
      </svg>
    );
  }

  if (type === '2d-plotter') {
    return (
      <svg viewBox="0 0 420 220" className={className} role="img" aria-label="Arduino 2D CNC Plotter Gantry Schematic">
        <defs>
          <pattern id="gridCnc" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(16,185,129,0.1)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="420" height="220" fill="#050507" />
        <rect width="420" height="220" fill="url(#gridCnc)" />
        {/* Outer gantry frame */}
        <rect x="44" y="28" width="265" height="162" rx="6" fill="none" stroke="#52525b" strokeWidth="4" />
        {/* Drawing area */}
        <rect x="64" y="46" width="225" height="126" rx="3" fill="#09090c" stroke="#27272a" strokeWidth="1.5" />
        {/* Y-Axis & X-Axis Stepper Rails */}
        <line x1="54" y1="38" x2="299" y2="38" stroke="#38bdf8" strokeWidth="3" />
        <line x1="185" y1="38" x2="185" y2="182" stroke="#10b981" strokeWidth="3.5" />
        {/* Pen carriage */}
        <rect x="171" y="90" width="28" height="28" rx="5" fill="#101014" stroke="#f59e0b" strokeWidth="2.2" />
        <circle cx="185" cy="104" r="4" fill="#f59e0b" />
        {/* Plotted precision vector wave */}
        <path
          d="M84 140 C 110 64, 148 156, 185 104 C 218 58, 245 148, 272 78"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.2"
        />
        {/* Stepper motors + Arduino control block */}
        <rect x="330" y="42" width="68" height="44" rx="6" fill="#101014" stroke="#10b981" strokeWidth="1.8" />
        <text x="364" y="61" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="monospace">ARDUINO</text>
        <text x="364" y="75" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">G-CODE CTRL</text>
        <rect x="330" y="108" width="68" height="28" rx="4" fill="#101014" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="364" y="125" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontFamily="monospace">X-STEPPER</text>
        <rect x="330" y="148" width="68" height="28" rx="4" fill="#101014" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="364" y="165" textAnchor="middle" fill="#fbbf24" fontSize="8.5" fontFamily="monospace">Y/Z SERVO</text>
        <line x1="330" y1="64" x2="299" y2="64" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="330" y1="122" x2="299" y2="122" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
        <text x="44" y="206" fill="#10b981" fontSize="9.5" fontFamily="monospace">2D CNC GANTRY SCHEMATIC · END-TO-END CAD &amp; STEPPER FIRMWARE</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 220" className={className} role="img" aria-label="Hospital BIM MEP Isometric Schematic">
      <defs>
        <pattern id="gridBim" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(245,158,11,0.1)" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="420" height="220" fill="#050507" />
      <rect width="420" height="220" fill="url(#gridBim)" />
      {/* Isometric Floor Slab 1 (Plumbing) */}
      <polygon points="210,136 338,162 210,188 82,162" fill="#101014" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="1.6" />
      <path d="M130 162 L285 162 M210 144 L210 180" stroke="#38bdf8" strokeWidth="2.5" />
      {/* Isometric Floor Slab 2 (Electrical) */}
      <polygon points="210,88 338,114 210,140 82,114" fill="#101014" fillOpacity="0.7" stroke="#f59e0b" strokeWidth="1.6" />
      <path d="M122 114 L250 114 L276 120" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 2" />
      {/* Isometric Floor Slab 3 (HVAC) */}
      <polygon points="210,40 338,66 210,92 82,66" fill="#101014" fillOpacity="0.7" stroke="#10b981" strokeWidth="1.6" />
      <path d="M118 66 L290 66 M190 54 L230 78" stroke="#10b981" strokeWidth="4" strokeOpacity="0.85" />
      {/* Vertical MEP Risers */}
      <line x1="210" y1="66" x2="210" y2="162" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
      {/* Callout tags */}
      <text x="346" y="68" fill="#10b981" fontSize="9" fontFamily="monospace">HVAC DUCTS</text>
      <text x="346" y="116" fill="#fbbf24" fontSize="9" fontFamily="monospace">ELEC BUS</text>
      <text x="346" y="164" fill="#38bdf8" fontSize="9" fontFamily="monospace">PLUMBING</text>
      <text x="26" y="206" fill="#f59e0b" fontSize="9.5" fontFamily="monospace">REVIT BIM / MEP MODEL · SHAHID BEHESHTI HOSPITAL (QOM)</text>
    </svg>
  );
}
