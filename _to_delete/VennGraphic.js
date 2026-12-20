export default function VennGraphic() {
  return (
    <svg viewBox="0 0 520 480" width="100%" aria-hidden="true" className="venn">
      <defs>
        <clipPath id="venn-lens">
          <circle cx="320" cy="240" r="150" />
        </clipPath>
      </defs>
      <g stroke="#23285C" strokeWidth="1">
        <line x1="0" y1="240" x2="520" y2="240" />
        <line x1="260" y1="0" x2="260" y2="480" />
        <line x1="0" y1="90" x2="520" y2="90" />
        <line x1="0" y1="390" x2="520" y2="390" />
      </g>
      <circle cx="200" cy="240" r="150" fill="#FF8DB0" fillOpacity=".14" stroke="#FF8DB0" strokeWidth="1.5" />
      <circle cx="320" cy="240" r="150" fill="#4D83FF" fillOpacity=".18" stroke="#6E9BFF" strokeWidth="1.5" />
      <circle cx="200" cy="240" r="150" fill="#8F7CFF" clipPath="url(#venn-lens)" />
      <g fontFamily="JetBrains Mono, monospace" fontSize="13" letterSpacing="2">
        <text x="96" y="245" fill="#FFB8CE" textAnchor="middle">RED</text>
        <text x="424" y="245" fill="#A9C3FF" textAnchor="middle">BLUE</text>
        <text x="260" y="245" fill="#0B0D2A" textAnchor="middle" fontWeight="500">PURPLE</text>
        <text x="8" y="474" fill="#7C84D6" fontSize="11">RED + BLUE = PURPLE</text>
      </g>
    </svg>
  );
}
