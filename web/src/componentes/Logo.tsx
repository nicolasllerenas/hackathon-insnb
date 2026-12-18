export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 192 192" aria-hidden="true" focusable="false">
      <path d="M50 74 C42 54 40 34 46 16 C62 24 78 36 88 50 Z" fill="#DCD6E8" stroke="#1B0B3A" strokeWidth="7" strokeLinejoin="round" />
      <path d="M142 74 C150 54 152 34 146 16 C130 24 114 36 104 50 Z" fill="#DCD6E8" stroke="#1B0B3A" strokeWidth="7" strokeLinejoin="round" />
      <path d="M57 62 C53 50 52 40 54 31 C63 36 71 42 77 50 Z" fill="#FF9EC7" />
      <path d="M135 62 C139 50 140 40 138 31 C129 36 121 42 115 50 Z" fill="#FF9EC7" />
      <ellipse cx="96" cy="104" rx="66" ry="56" fill="#DCD6E8" stroke="#1B0B3A" strokeWidth="7" />
      <path d="M96 52 v14 M82 54 l3 12 M110 54 l-3 12" stroke="#8B82A6" strokeWidth="6" strokeLinecap="round" />
      <rect x="46" y="80" width="100" height="42" rx="21" fill="#1B1030" stroke="#1B0B3A" strokeWidth="4" />
      <g className="ojos">
        <ellipse cx="74" cy="101" rx="13" ry="14" fill="#22D3EE" />
        <ellipse cx="118" cy="101" rx="13" ry="14" fill="#22D3EE" />
        <ellipse cx="74" cy="102" rx="4.5" ry="10" fill="#0B0518" />
        <ellipse cx="118" cy="102" rx="4.5" ry="10" fill="#0B0518" />
        <circle cx="70" cy="95" r="3.5" fill="#fff" />
        <circle cx="114" cy="95" r="3.5" fill="#fff" />
      </g>
      <path d="M89 130 Q96 126 103 130 Q100 136 96 138 Q92 136 89 130 Z" fill="#FF6BB5" stroke="#1B0B3A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M96 138 v3 M96 141 Q90 148 84 143 M96 141 Q102 148 108 143" stroke="#1B0B3A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="152" cy="150" r="26" fill="#22D3EE" stroke="#1B0B3A" strokeWidth="7" />
      <path d="M140 151 l8 8 l16 -17" fill="none" stroke="#1B0B3A" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
