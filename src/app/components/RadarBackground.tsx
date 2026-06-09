import React from 'react';

export default function RadarBackground({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <radialGradient id="rg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4B5043" stopOpacity="0.12" />
            <stop offset="60%" stopColor="#4B5043" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#4B5043" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform="translate(200,200)">
          <circle r="160" fill="url(#rg)" />
          <circle r="120" fill="none" stroke="#4B5043" strokeOpacity="0.08" strokeWidth="1" />
          <circle r="80" fill="none" stroke="#4B5043" strokeOpacity="0.08" strokeWidth="1" />
          <circle r="40" fill="none" stroke="#4B5043" strokeOpacity="0.08" strokeWidth="1" />

          <g>
            <line x1="0" y1="0" x2="0" y2="-160" stroke="#4B5043" strokeOpacity="0.16" strokeWidth="2" />
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0"
              to="360"
              dur="6s"
              repeatCount="indefinite"
            />
          </g>

          <g fill="#4B5043" fillOpacity="0.08">
            <circle cx="-70" cy="-20" r="2" />
            <circle cx="40" cy="80" r="2.5" />
            <circle cx="90" cy="-40" r="1.8" />
          </g>
        </g>
      </svg>
    </div>
  );
}
