import React from 'react';
import type { PartSpecItem } from '../data/partsCatalog';

export type DiagramVariant = 'light' | 'dark' | 'red' | 'blue' | 'yellow';

export function colorNameToDiagramVariant(colorName: string): DiagramVariant {
  const normalized = colorName.toLowerCase();
  if (normalized.includes('red')) return 'red';
  if (normalized.includes('blue')) return 'blue';
  if (normalized.includes('yellow')) return 'yellow';
  if (normalized.includes('black') || normalized.includes('charcoal')) return 'dark';
  return 'light';
}

interface PartDiagramProps {
  type: PartSpecItem['diagramType'];
  variant?: DiagramVariant;
  className?: string;
}

const VARIANT_PALETTES: Record<
  DiagramVariant,
  { primary: string; secondary: string; highlight: string; stroke: string }
> = {
  light: { primary: '#e4e4e7', secondary: '#d4d4d8', highlight: '#f4f4f5', stroke: '#18181b' },
  dark: { primary: '#27272a', secondary: '#3f3f46', highlight: '#52525b', stroke: '#09090b' },
  red: { primary: '#dc2626', secondary: '#b91c1c', highlight: '#ef4444', stroke: '#18181b' },
  blue: { primary: '#2563eb', secondary: '#1d4ed8', highlight: '#3b82f6', stroke: '#18181b' },
  yellow: { primary: '#eab308', secondary: '#ca8a04', highlight: '#facc15', stroke: '#18181b' },
};

export const PartDiagram: React.FC<PartDiagramProps> = ({
  type,
  variant = 'light',
  className = 'w-full h-40',
}) => {
  const palette = VARIANT_PALETTES[variant];
  const fillPrimary = palette.primary;
  const fillSecondary = palette.secondary;
  const fillHighlight = palette.highlight;
  const strokeColor = palette.stroke;

  switch (type) {
    case 'window-clips':
      return (
        <svg
          viewBox="0 0 260 150"
          className={className}
          role="img"
          aria-label="Technical isometric drawing of Universal Window Screen Clips and Spacer Stack"
        >
          {/* Left Turn Clip */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
            <path
              d="M42 26 C42 18, 56 18, 56 26 L56 116 C56 124, 42 124, 42 116 Z"
              fill={fillPrimary}
            />
            <path
              d="M48 22 C48 16, 60 16, 60 24 L60 112 C60 120, 48 120, 48 112 Z"
              fill={fillHighlight}
            />
            <path
              d="M52 54 L70 62 C76 65, 76 80, 70 84 L52 78 Z"
              fill={fillSecondary}
            />
            <ellipse cx="53" cy="34" rx="2.8" ry="4.2" fill="#fafafa" />
            <ellipse cx="53" cy="102" rx="2.8" ry="4.2" fill="#fafafa" />
            <circle cx="53" cy="68" r="4.5" fill={fillPrimary} />
            <circle cx="53" cy="68" r="1.8" fill={strokeColor} />
          </g>

          {/* Right Offset Clip */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
            <path
              d="M94 30 C94 22, 108 22, 108 30 L108 118 C108 126, 94 126, 94 118 Z"
              fill={fillPrimary}
            />
            <path
              d="M100 26 C100 20, 112 20, 112 28 L112 114 C112 122, 100 122, 100 114 Z"
              fill={fillHighlight}
            />
            <path
              d="M104 56 L124 64 C130 68, 130 82, 122 86 L104 80 Z"
              fill={fillSecondary}
            />
            <ellipse cx="105" cy="37" rx="2.6" ry="3.8" fill="#fafafa" />
            <ellipse cx="105" cy="104" rx="2.6" ry="3.8" fill="#fafafa" />
          </g>

          {/* Top Single Spacer */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round">
            <path d="M168 38 L168 48 A26 10 0 0 0 220 48 L220 38 Z" fill={fillSecondary} />
            <ellipse cx="194" cy="38" rx="26" ry="10" fill={fillHighlight} />
            <ellipse cx="194" cy="38" rx="14" ry="5" fill="#fafafa" />
          </g>

          {/* Stacked Concentric Spacers */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round">
            <path d="M166 104 L166 114 A28 10 0 0 0 222 114 L222 104 Z" fill={fillSecondary} />
            <ellipse cx="194" cy="104" rx="28" ry="10" fill={fillPrimary} />
            <path d="M166 91 L166 101 A28 10 0 0 0 222 101 L222 91 Z" fill={fillSecondary} />
            <ellipse cx="194" cy="91" rx="28" ry="10" fill={fillPrimary} />
            <path d="M166 78 L166 88 A28 10 0 0 0 222 88 L222 78 Z" fill={fillSecondary} />
            <ellipse cx="194" cy="78" rx="28" ry="10" fill={fillHighlight} />
            <ellipse cx="194" cy="78" rx="15" ry="5.5" fill="#fafafa" />
          </g>
        </svg>
      );

    case 'door-bumper':
      return (
        <svg
          viewBox="0 0 260 150"
          className={className}
          role="img"
          aria-label="Technical isometric drawing of Flexible TPU Lanai Sliding Door Track Bumper"
        >
          <g stroke={strokeColor} strokeWidth="1.7" strokeLinejoin="round">
            {/* TPU Cylindrical Body */}
            <path
              d="M78 52 L78 104 A52 20 0 0 0 182 104 L182 52 Z"
              fill={fillSecondary}
            />
            {/* Top Face */}
            <ellipse cx="130" cy="52" rx="52" ry="20" fill={fillPrimary} />
            {/* Chamfered Countersink */}
            <ellipse cx="130" cy="51" rx="17" ry="7" fill={fillHighlight} />
            <ellipse cx="130" cy="53" rx="9" ry="3.8" fill="#09090b" />
          </g>
        </svg>
      );

    case 'umbrella-ring':
      return (
        <svg
          viewBox="0 0 260 150"
          className={className}
          role="img"
          aria-label="Technical isometric drawing of Patio Table Umbrella Hole Ring and Flush Cap"
        >
          {/* Ring with Retention Tabs */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round">
            {/* Tabbed Skirt */}
            <path d="M36 74 L36 92 A48 18 0 0 0 66 105 L66 86 Z" fill={fillSecondary} />
            <path d="M74 88 L74 107 A48 18 0 0 0 112 104 L112 85 Z" fill={fillSecondary} />
            <path d="M119 82 L119 101 A48 18 0 0 0 132 88 L132 72 Z" fill={fillSecondary} />

            {/* Outer Rim */}
            <ellipse cx="84" cy="68" rx="50" ry="20" fill={fillHighlight} />
            {/* Inner Bore Wall */}
            <ellipse cx="84" cy="68" rx="31" ry="12" fill={fillSecondary} />
            <ellipse cx="84" cy="72" rx="28" ry="9.5" fill="#fafafa" />
          </g>

          {/* Flush Center Cap */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round">
            <path d="M154 88 L154 94 A40 15 0 0 0 234 94 L234 88 Z" fill={fillSecondary} />
            <ellipse cx="194" cy="88" rx="40" ry="15" fill={fillPrimary} />
          </g>
        </svg>
      );

    case 'corner-key-stepped':
    case 'corner-key-l':
      return (
        <svg
          viewBox="0 0 260 150"
          className={className}
          role="img"
          aria-label="Technical isometric drawing of Lanai Screen Door Internal Corner Keys"
        >
          {/* Left: L-Corner Key */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round">
            <polygon points="24,46 66,24 108,46 92,55 66,41 40,55" fill={fillHighlight} />
            <polygon points="24,46 40,55 40,104 24,95" fill={fillPrimary} />
            <polygon points="40,55 66,41 66,90 40,104" fill={fillSecondary} />
            <polygon points="66,41 92,55 92,104 66,90" fill={fillPrimary} />
            <polygon points="92,55 108,46 108,95 92,104" fill={fillSecondary} />
          </g>

          {/* Right: Stepped Compression Corner Key */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round">
            <polygon
              points="138,54 176,34 192,43 206,36 234,52 218,61 190,46 164,61 154,66"
              fill={fillHighlight}
            />
            <polygon points="138,54 164,68 164,114 138,100" fill={fillPrimary} />
            <polygon points="164,68 190,54 190,98 164,114" fill={fillSecondary} />
            <polygon points="190,54 218,70 218,112 190,98" fill={fillPrimary} />
            <polygon points="218,70 234,61 234,103 218,112" fill={fillSecondary} />
          </g>
        </svg>
      );

    case 'drawer-stop':
      return (
        <svg
          viewBox="0 0 260 150"
          className={className}
          role="img"
          aria-label="Technical isometric drawing of Dresser and Nightstand Drawer Track Stop"
        >
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round">
            {/* Vertical Back Plate */}
            <polygon points="82,48 130,22 138,26 90,52" fill={fillHighlight} />
            <polygon points="130,22 178,48 170,52 122,26" fill={fillHighlight} />
            <polygon points="82,48 90,52 90,98 82,94" fill={fillSecondary} />
            <polygon points="90,52 130,30 130,76 90,98" fill={fillPrimary} />
            <polygon points="130,30 170,52 170,98 130,76" fill={fillSecondary} />
            <polygon points="170,52 178,48 178,94 170,98" fill={fillPrimary} />

            {/* Horizontal Base Flange */}
            <polygon points="90,98 130,76 170,98 130,120" fill={fillHighlight} />
            <polygon points="90,98 130,120 130,130 90,108" fill={fillPrimary} />
            <polygon points="130,120 170,98 170,108 130,130" fill={fillSecondary} />

            {/* Screw Bores */}
            <ellipse cx="151" cy="64" rx="4.5" ry="6" fill="#fafafa" />
            <ellipse cx="130" cy="98" rx="6.5" ry="3.8" fill="#fafafa" />
          </g>
        </svg>
      );

    case 'chair-glide':
      return (
        <svg
          viewBox="0 0 260 150"
          className={className}
          role="img"
          aria-label="Technical isometric drawing of Pool Chaise and Patio Chair Rail Glide and Tube Cap"
        >
          {/* Left: Ribbed Tube End Cap */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round">
            <path d="M56 44 L56 78 A26 10 0 0 0 108 78 L108 44 Z" fill={fillSecondary} />
            <path d="M56 54 A26 10 0 0 0 108 54" fill="none" />
            <path d="M56 66 A26 10 0 0 0 108 66" fill="none" />
            <path d="M48 80 L48 92 A34 13 0 0 0 116 92 L116 80 Z" fill={fillPrimary} />
            <ellipse cx="82" cy="80" rx="34" ry="13" fill={fillHighlight} />
            <ellipse cx="82" cy="44" rx="26" ry="10" fill={fillPrimary} />
          </g>

          {/* Right: Snap-On Curved Lounge Rail Glide */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinejoin="round">
            <path
              d="M150 56 C150 40, 214 40, 214 56 L214 82 C214 96, 150 96, 150 82 Z"
              fill={fillPrimary}
            />
            <path
              d="M144 82 L144 102 C144 114, 220 114, 220 102 L220 82 Z"
              fill={fillSecondary}
            />
            <ellipse cx="182" cy="56" rx="32" ry="12" fill={fillHighlight} />
            <ellipse cx="182" cy="56" rx="20" ry="7.5" fill="#fafafa" />
            <line x1="158" y1="104" x2="206" y2="104" stroke={strokeColor} strokeWidth="1.2" />
          </g>
        </svg>
      );
  }
};
