import { accentOf } from "../data";

export interface Hotspot {
  systemId: string;
  x: number;
  y: number;
  label: string;
}

const HOTSPOTS: Hotspot[] = [
  { systemId: "nervioso", x: 151, y: 53, label: "Cerebro y nervios" },
  { systemId: "sentidos", x: 181, y: 64, label: "Ojo y oído" },
  { systemId: "endocrino", x: 160, y: 110, label: "Hormonas y glándulas" },
  { systemId: "tegumentario", x: 84, y: 176, label: "Piel y anexos" },
  { systemId: "cardiovascular", x: 149, y: 181, label: "Corazón y vasos" },
  { systemId: "respiratorio", x: 179, y: 170, label: "Pulmones" },
  { systemId: "digestivo", x: 142, y: 224, label: "Digestivo" },
  { systemId: "sangre-inmune", x: 69, y: 266, label: "Sangre e inmunidad" },
  { systemId: "urinario", x: 180, y: 242, label: "Riñones" },
  { systemId: "reproductor", x: 160, y: 290, label: "Reproductor" },
  {
    systemId: "musculoesqueletico",
    x: 128,
    y: 444,
    label: "Huesos y músculos",
  },
  { systemId: "celular", x: 274, y: 560, label: "Células y tejidos" },
];

export function BodyMap({
  activeId,
  onHover,
  onOpen,
}: {
  activeId: string | null;
  onHover: (systemId: string | null) => void;
  onOpen: (systemId: string) => void;
}) {
  return (
    <svg
      viewBox="0 0 320 640"
      className="mx-auto h-auto w-full max-w-[290px] select-none"
      role="img"
      aria-label="Mapa del cuerpo humano: cada punto de color es un sistema; usa Tab y Enter para explorar"
    >
      <defs>
        <radialGradient id="somaGlow" cx="50%" cy="38%" r="62%">
          <stop
            offset="0%"
            style={{ stopColor: "var(--accent)", stopOpacity: 0.14 }}
          />
          <stop
            offset="100%"
            style={{ stopColor: "var(--accent)", stopOpacity: 0 }}
          />
        </radialGradient>
      </defs>

      <ellipse cx="160" cy="310" rx="150" ry="270" fill="url(#somaGlow)" />

      {/* Silueta */}
      <g fill="var(--line)">
        <circle cx="160" cy="60" r="36" />
        <rect x="147" y="90" width="26" height="36" rx="10" />
        <path d="M110 130 Q160 112 210 130 L202 262 Q198 300 194 318 L126 318 Q122 300 118 262 Z" />
        <ellipse cx="124" cy="592" rx="16" ry="8" />
        <ellipse cx="196" cy="592" rx="16" ry="8" />
      </g>
      <g fill="none" stroke="var(--line)" strokeLinecap="round">
        {/* brazos */}
        <line x1="106" y1="146" x2="78" y2="236" strokeWidth="24" />
        <line x1="78" y1="236" x2="62" y2="330" strokeWidth="20" />
        <circle cx="61" cy="337" r="11" fill="var(--line)" stroke="none" />
        <line x1="214" y1="146" x2="242" y2="236" strokeWidth="24" />
        <line x1="242" y1="236" x2="258" y2="330" strokeWidth="20" />
        <circle cx="259" cy="337" r="11" fill="var(--line)" stroke="none" />
        {/* piernas */}
        <line x1="136" y1="318" x2="129" y2="458" strokeWidth="32" />
        <line x1="129" y1="458" x2="124" y2="580" strokeWidth="26" />
        <line x1="184" y1="318" x2="191" y2="458" strokeWidth="32" />
        <line x1="191" y1="458" x2="196" y2="580" strokeWidth="26" />
      </g>

      {/* Puntos interactivos */}
      {HOTSPOTS.map((h) => {
        const accent = accentOf(h.systemId);
        const isActive = activeId === h.systemId;
        const dim = activeId !== null && !isActive;
        return (
          <g
            key={h.systemId}
            role="button"
            tabIndex={0}
            aria-label={h.label}
            className="cursor-pointer outline-none"
            onMouseEnter={() => onHover(h.systemId)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(h.systemId)}
            onBlur={() => onHover(null)}
            onClick={() => onOpen(h.systemId)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen(h.systemId);
              }
            }}
            style={{ opacity: dim ? 0.45 : 1, transition: "opacity 0.2s" }}
          >
            <title>{h.label}</title>
            {isActive && (
              <circle
                cx={h.x}
                cy={h.y}
                r="19"
                fill="none"
                stroke={accent}
                strokeWidth="1.5"
                opacity="0.7"
              >
                <animate
                  attributeName="r"
                  values="15;22;15"
                  dur="2.4s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.7;0.15;0.7"
                  dur="2.4s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
            <circle
              cx={h.x}
              cy={h.y}
              r={isActive ? 13 : 11}
              fill={`color-mix(in srgb, ${accent} 18%, transparent)`}
              stroke={accent}
              strokeWidth="1.5"
            />
            <circle cx={h.x} cy={h.y} r={isActive ? 5.5 : 4.5} fill={accent} />
            <circle
              cx={h.x}
              cy={h.y}
              r="2"
              style={{ fill: "var(--surface)" }}
              opacity="0.9"
            />
          </g>
        );
      })}

      {/* Burbuja "célula" */}
      <circle
        cx="274"
        cy="560"
        r="26"
        fill="none"
        stroke="var(--line-strong)"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
    </svg>
  );
}
