import React from 'react';

interface StorySceneArtProps {
  storyId: string;
  className?: string;
}

interface Palette {
  bgTop: string;
  bgBottom: string;
  glow: string;
  accent: string;
  accentSoft: string;
  desk: string;
}

const PALETTES: Record<string, Palette> = {
  'unit-03': {
    bgTop: '#0f1c2e',
    bgBottom: '#1c2536',
    glow: '#f59e0b',
    accent: '#fbbf24',
    accentSoft: '#93c5fd',
    desk: '#291d16',
  },
  'unit-04': {
    bgTop: '#240f14',
    bgBottom: '#181014',
    glow: '#f97316',
    accent: '#fb923c',
    accentSoft: '#fca5a5',
    desk: '#261715',
  },
  'unit-06': {
    bgTop: '#161b26',
    bgBottom: '#1d1612',
    glow: '#eab308',
    accent: '#fde047',
    accentSoft: '#cbd5e1',
    desk: '#2d1e14',
  },
  'unit-07': {
    bgTop: '#0d2219',
    bgBottom: '#121c18',
    glow: '#fbbf24',
    accent: '#fcd34d',
    accentSoft: '#6ee7b7',
    desk: '#1f2118',
  },
  'unit-08': {
    bgTop: '#1c1512',
    bgBottom: '#120e0c',
    glow: '#f59e0b',
    accent: '#fcd34d',
    accentSoft: '#e2e8f0',
    desk: '#2a1a12',
  },
  'unit-09': {
    bgTop: '#11222e',
    bgBottom: '#17231e',
    glow: '#fde68a',
    accent: '#f8fafc',
    accentSoft: '#38bdf8',
    desk: '#1e2820',
  },
  'unit-10': {
    bgTop: '#1f1924',
    bgBottom: '#17141a',
    glow: '#f59e0b',
    accent: '#fb7185',
    accentSoft: '#38bdf8',
    desk: '#281e18',
  },
  'unit-11': {
    bgTop: '#0c1824',
    bgBottom: '#101d28',
    glow: '#fbbf24',
    accent: '#fde68a',
    accentSoft: '#67e8f9',
    desk: '#182026',
  },
  'unit-12': {
    bgTop: '#1d1424',
    bgBottom: '#14111a',
    glow: '#fef08a',
    accent: '#bae6fd',
    accentSoft: '#f9a8d4',
    desk: '#27191f',
  },
  'unit-13': {
    bgTop: '#241812',
    bgBottom: '#16110e',
    glow: '#f59e0b',
    accent: '#fbbf24',
    accentSoft: '#fda4af',
    desk: '#2c1d14',
  },
  'unit-14': {
    bgTop: '#10212b',
    bgBottom: '#192228',
    glow: '#fde68a',
    accent: '#f8fafc',
    accentSoft: '#facc15',
    desk: '#251d17',
  },
  'unit-15': {
    bgTop: '#1b1614',
    bgBottom: '#111014',
    glow: '#fb923c',
    accent: '#fdba74',
    accentSoft: '#94a3b8',
    desk: '#261b14',
  },
  'unit-16': {
    bgTop: '#161b22',
    bgBottom: '#191513',
    glow: '#f59e0b',
    accent: '#fde68a',
    accentSoft: '#cbd5e1',
    desk: '#2b1e16',
  },
  'unit-18': {
    bgTop: '#261310',
    bgBottom: '#160e0d',
    glow: '#f97316',
    accent: '#fdba74',
    accentSoft: '#fef08a',
    desk: '#291814',
  },
  'unit-20': {
    bgTop: '#14201b',
    bgBottom: '#181612',
    glow: '#eab308',
    accent: '#fde047',
    accentSoft: '#a7f3d0',
    desk: '#291d14',
  },
  'unit-21': {
    bgTop: '#261910',
    bgBottom: '#1b1510',
    glow: '#f59e0b',
    accent: '#fcd34d',
    accentSoft: '#86efac',
    desk: '#301f13',
  },
  'unit-22': {
    bgTop: '#121822',
    bgBottom: '#171618',
    glow: '#f59e0b',
    accent: '#fbbf24',
    accentSoft: '#cbd5e1',
    desk: '#231b15',
  },
  'unit-24': {
    bgTop: '#21151d',
    bgBottom: '#161419',
    glow: '#fbbf24',
    accent: '#f472b6',
    accentSoft: '#93c5fd',
    desk: '#281c17',
  },
  'unit-25': {
    bgTop: '#2b170e',
    bgBottom: '#1a120d',
    glow: '#f97316',
    accent: '#fdba74',
    accentSoft: '#fde047',
    desk: '#261810',
  },
  'part2-geryon': {
    bgTop: '#121b1f',
    bgBottom: '#14171c',
    glow: '#34d399',
    accent: '#6ee7b7',
    accentSoft: '#fbbf24',
    desk: '#1f1b18',
  },
  'part2-blue-lenses': {
    bgTop: '#0d1b2e',
    bgBottom: '#111827',
    glow: '#38bdf8',
    accent: '#60a5fa',
    accentSoft: '#bae6fd',
    desk: '#1a202c',
  },
};

function renderStoryMotif(storyId: string, p: Palette): React.ReactNode {
  switch (storyId) {
    case 'unit-03':
      // Boston streetlamp + vintage bicycle wheel + pocket ledger & coins
      return (
        <g>
          <rect x="650" y="65" width="8" height="240" fill="#0b1220" />
          <path d="M636 65 L672 65 L666 95 L642 95 Z" fill="#0f172a" stroke={p.accent} strokeWidth="2" />
          <circle cx="654" cy="80" r="10" fill={p.accent} opacity="0.9" />
          <g transform="translate(275, 225)">
            <circle cx="0" cy="0" r="95" fill="none" stroke="#94a3b8" strokeWidth="6" />
            <circle cx="0" cy="0" r="85" fill="none" stroke={p.accent} strokeWidth="2" opacity="0.6" />
            <circle cx="0" cy="0" r="12" fill={p.accent} />
            {[0, 30, 60, 90, 120, 150].map((deg) => (
              <line
                key={deg}
                x1="-84"
                y1="0"
                x2="84"
                y2="0"
                stroke="#cbd5e1"
                strokeWidth="1.5"
                opacity="0.55"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
          <rect x="435" y="295" width="130" height="75" rx="6" fill="#451a03" stroke={p.accent} strokeWidth="2" />
          <line x1="455" y1="320" x2="545" y2="320" stroke="#fef3c7" strokeWidth="2" opacity="0.7" />
          <line x1="455" y1="340" x2="520" y2="340" stroke="#fef3c7" strokeWidth="2" opacity="0.5" />
          <circle cx="620" cy="346" r="14" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
          <circle cx="646" cy="354" r="14" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
          <circle cx="596" cy="358" r="12" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
        </g>
      );

    case 'unit-04':
      // Boxing ring ropes + leather gloves + brass bell
      return (
        <g>
          {[130, 185, 240].map((y) => (
            <line key={y} x1="40" y1={y} x2="760" y2={y} stroke="#b91c1c" strokeWidth="5" opacity="0.65" />
          ))}
          <rect x="130" y="95" width="18" height="215" rx="4" fill="#334155" />
          <rect x="652" y="95" width="18" height="215" rx="4" fill="#334155" />
          <g transform="translate(275, 260) rotate(-14)">
            <rect x="0" y="0" width="95" height="78" rx="34" fill="#991b1b" stroke="#fca5a5" strokeWidth="2" />
            <rect x="18" y="66" width="60" height="28" rx="6" fill="#7f1d1d" />
          </g>
          <g transform="translate(390, 275) rotate(12)">
            <rect x="0" y="0" width="95" height="78" rx="34" fill="#7c2d12" stroke="#fdba74" strokeWidth="2" />
            <rect x="18" y="66" width="60" height="28" rx="6" fill="#431407" />
          </g>
          <ellipse cx="595" cy="340" rx="42" ry="12" fill={p.accent} />
          <path d="M560 336 Q595 290 630 336 Z" fill="#d97706" stroke="#fde68a" strokeWidth="2" />
        </g>
      );

    case 'unit-06':
      // Post office stamp, wax-sealed envelopes & telegraph key
      return (
        <g>
          <rect x="185" y="185" width="230" height="145" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="2" transform="rotate(-5 300 250)" />
          <path d="M185 190 L300 270 L415 190" fill="none" stroke="#92400e" strokeWidth="2" transform="rotate(-5 300 250)" />
          <circle cx="300" cy="264" r="18" fill="#991b1b" />
          <rect x="330" y="215" width="220" height="135" rx="8" fill="#fde68a" stroke="#92400e" strokeWidth="2" transform="rotate(4 440 280)" />
          <line x1="360" y1="255" x2="495" y2="255" stroke="#78350f" strokeWidth="2.5" opacity="0.6" transform="rotate(4 440 280)" />
          <line x1="360" y1="278" x2="465" y2="278" stroke="#78350f" strokeWidth="2" opacity="0.45" transform="rotate(4 440 280)" />
          <rect x="570" y="318" width="90" height="22" rx="4" fill="#451a03" />
          <line x1="585" y1="305" x2="650" y2="305" stroke={p.accent} strokeWidth="5" strokeLinecap="round" />
          <circle cx="648" cy="298" r="10" fill="#b45309" />
        </g>
      );

    case 'unit-07':
      // Pine silhouettes, golden badge of honour & summer camp path
      return (
        <g>
          {[140, 210, 610, 680].map((x, idx) => (
            <polygon
              key={x}
              points={`${x},95 ${x - 42},295 ${x + 42},295`}
              fill={idx % 2 === 0 ? '#064e3b' : '#065f46'}
              opacity="0.7"
            />
          ))}
          <circle cx="400" cy="215" r="78" fill="none" stroke={p.accent} strokeWidth="4" strokeDasharray="6 6" />
          <circle cx="400" cy="215" r="62" fill="#78350f" stroke={p.accent} strokeWidth="3" />
          <polygon
            points="400,165 414,196 448,200 423,223 429,256 400,240 371,256 377,223 352,200 386,196"
            fill={p.accent}
          />
          <rect x="330" y="315" width="140" height="32" rx="6" fill="#064e3b" stroke={p.accentSoft} strokeWidth="1.5" />
          <line x1="355" y1="331" x2="445" y2="331" stroke={p.accentSoft} strokeWidth="2.5" />
        </g>
      );

    case 'unit-08':
      // Candlelit dinner setting, hand mirror & psychology journal
      return (
        <g>
          <rect x="245" y="135" width="18" height="165" fill="#78350f" />
          <ellipse cx="254" cy="302" rx="34" ry="8" fill="#b45309" />
          <path d="M254 92 Q268 118 254 134 Q240 118 254 92 Z" fill={p.accent} />
          <ellipse cx="425" cy="220" rx="58" ry="74" fill="#334155" stroke={p.accent} strokeWidth="6" />
          <ellipse cx="425" cy="220" rx="46" ry="60" fill="#94a3b8" opacity="0.35" />
          <rect x="415" y="294" width="20" height="62" rx="6" fill="#92400e" />
          <rect x="520" y="278" width="135" height="82" rx="6" fill="#451a03" stroke={p.accent} strokeWidth="2" />
          <line x1="540" y1="305" x2="632" y2="305" stroke="#fef3c7" strokeWidth="2" opacity="0.7" />
          <line x1="540" y1="325" x2="610" y2="325" stroke="#fef3c7" strokeWidth="2" opacity="0.5" />
        </g>
      );

    case 'unit-09':
      // White painted picket fence + wide painter's brush & palette
      return (
        <g>
          <rect x="90" y="220" width="620" height="18" fill="#e2e8f0" opacity="0.85" />
          {[120, 200, 280, 360, 440, 520, 600, 680].map((x) => (
            <path
              key={x}
              d={`M${x - 24} 330 L${x - 24} 145 L${x} 112 L${x + 24} 145 L${x + 24} 330 Z`}
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="2"
            />
          ))}
          <ellipse cx="535" cy="342" rx="84" ry="30" fill="#92400e" stroke="#fde68a" strokeWidth="2" />
          <circle cx="495" cy="336" r="10" fill="#ffffff" />
          <circle cx="528" cy="330" r="10" fill="#38bdf8" />
          <circle cx="562" cy="338" r="10" fill="#fbbf24" />
          <rect x="240" y="295" width="120" height="22" rx="5" fill="#78350f" transform="rotate(-12 300 306)" />
          <rect x="352" y="287" width="38" height="36" rx="4" fill="#f8fafc" transform="rotate(-12 300 306)" />
        </g>
      );

    case 'unit-10':
      // Artist easel with paint-splattered protector board inside gallery spotlight
      return (
        <g>
          <line x1="400" y1="70" x2="290" y2="365" stroke="#78350f" strokeWidth="10" />
          <line x1="400" y1="70" x2="510" y2="365" stroke="#78350f" strokeWidth="10" />
          <rect x="305" y="110" width="190" height="150" rx="6" fill="#1e293b" stroke={p.accentSoft} strokeWidth="6" />
          <rect x="318" y="123" width="164" height="124" fill="#fef3c7" opacity="0.92" />
          <circle cx="365" cy="175" r="24" fill="#fb7185" opacity="0.85" />
          <circle cx="425" cy="195" r="30" fill="#0284c7" opacity="0.75" />
          <path d="M335 225 Q400 140 465 205" fill="none" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
        </g>
      );

    case 'unit-11':
      // Foggy night ferry railing, harbor beacon & wave lines
      return (
        <g>
          <path d="M0 290 Q200 265 400 290 T800 290 L800 380 L0 380 Z" fill="#0f172a" />
          <path d="M40 320 Q160 305 280 320 T520 320 T760 320" fill="none" stroke={p.accentSoft} strokeWidth="2" opacity="0.45" />
          <rect x="575" y="130" width="38" height="160" fill="#1e293b" />
          <circle cx="594" cy="126" r="16" fill={p.accent} />
          <polygon points="594,126 160,65 160,185" fill={p.accent} opacity="0.13" />
          <line x1="60" y1="240" x2="740" y2="240" stroke="#475569" strokeWidth="6" />
          <line x1="60" y1="275" x2="740" y2="275" stroke="#475569" strokeWidth="4" />
          {[120, 260, 400, 540, 680].map((x) => (
            <line key={x} x1={x} y1="235" x2={x} y2="330" stroke="#334155" strokeWidth="6" />
          ))}
        </g>
      );

    case 'unit-12':
      // Crystal chandelier, dinner plate setting & faceted diamond ring
      return (
        <g>
          <line x1="400" y1="0" x2="400" y2="68" stroke={p.accent} strokeWidth="3" />
          <path d="M310 95 Q400 130 490 95" fill="none" stroke={p.accent} strokeWidth="3" />
          {[335, 370, 400, 430, 465].map((x) => (
            <circle key={x} cx={x} cy="92" r="5" fill="#fef08a" />
          ))}
          <ellipse cx="400" cy="315" rx="95" ry="26" fill="#e2e8f0" opacity="0.9" />
          <ellipse cx="400" cy="315" rx="64" ry="16" fill="#cbd5e1" />
          <circle cx="400" cy="242" r="26" fill="none" stroke="#fde047" strokeWidth="5" />
          <polygon points="400,192 418,210 400,224 382,210" fill="#bae6fd" stroke="#ffffff" strokeWidth="2" />
        </g>
      );

    case 'unit-13':
      // Ornate Renaissance portrait frame + bronze ballerina statuette
      return (
        <g>
          <rect x="200" y="75" width="210" height="255" rx="10" fill="#78350f" stroke={p.accent} strokeWidth="6" />
          <rect x="220" y="95" width="170" height="215" fill="#1e1b18" />
          <circle cx="305" cy="170" r="32" fill="#fed7aa" opacity="0.82" />
          <path d="M258 295 Q305 220 352 295 Z" fill="#991b1b" />
          <rect x="520" y="308" width="90" height="36" rx="4" fill="#451a03" stroke={p.accent} strokeWidth="2" />
          <circle cx="565" cy="212" r="14" fill="#d97706" />
          <path d="M565 226 L565 305 M535 245 Q565 225 595 235 M525 275 Q565 255 605 275 Z" stroke="#f59e0b" strokeWidth="4" fill="#b45309" />
        </g>
      );

    case 'unit-14':
      // Open brass birdcage + two white doves flying toward dawn light
      return (
        <g>
          <path d="M250 325 L250 185 A75 75 0 0 1 400 185 L400 325 Z" fill="none" stroke={p.accentSoft} strokeWidth="4" />
          {[280, 310, 340, 370].map((x) => (
            <line key={x} x1={x} y1="125" x2={x} y2="325" stroke={p.accentSoft} strokeWidth="2" opacity="0.65" />
          ))}
          <rect x="240" y="325" width="170" height="16" rx="4" fill="#78350f" />
          <rect x="360" y="235" width="52" height="62" fill="none" stroke={p.accent} strokeWidth="3" transform="rotate(28 360 235)" />
          <path d="M485 155 Q515 125 545 155 Q518 165 485 155 Z" fill="#ffffff" />
          <path d="M555 120 Q585 92 615 120 Q588 130 555 120 Z" fill="#f8fafc" />
        </g>
      );

    case 'unit-15':
      // 1950s walnut TV with blank black screen + acoustic guitar
      return (
        <g>
          <rect x="195" y="135" width="250" height="190" rx="14" fill="#451a03" stroke="#92400e" strokeWidth="4" />
          <rect x="220" y="160" width="170" height="130" rx="16" fill="#090d16" stroke="#334155" strokeWidth="3" />
          <line x1="305" y1="135" x2="270" y2="80" stroke="#cbd5e1" strokeWidth="3" />
          <line x1="325" y1="135" x2="365" y2="80" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="418" cy="185" r="10" fill={p.accent} />
          <circle cx="418" cy="220" r="10" fill="#cbd5e1" />
          <g transform="translate(565, 225) rotate(14)">
            <ellipse cx="0" cy="40" rx="46" ry="52" fill="#92400e" stroke={p.accent} strokeWidth="2.5" />
            <ellipse cx="0" cy="-12" rx="34" ry="38" fill="#92400e" stroke={p.accent} strokeWidth="2.5" />
            <circle cx="0" cy="8" r="16" fill="#291508" />
            <rect x="-7" y="-120" width="14" height="85" fill="#451a03" />
          </g>
        </g>
      );

    case 'unit-16':
      // Vintage typewriter + bound manuscript stack & fountain pen
      return (
        <g>
          <rect x="200" y="235" width="220" height="95" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
          <rect x="245" y="140" width="130" height="105" fill="#fef3c7" />
          <line x1="265" y1="168" x2="355" y2="168" stroke="#334155" strokeWidth="2.5" />
          <line x1="265" y1="188" x2="342" y2="188" stroke="#334155" strokeWidth="2" />
          <line x1="265" y1="208" x2="350" y2="208" stroke="#334155" strokeWidth="2" />
          {[230, 260, 290, 320, 350, 380].map((x) => (
            <circle key={x} cx={x} cy="285" r="8" fill={p.accent} opacity="0.85" />
          ))}
          <rect x="465" y="275" width="150" height="58" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="470" y="255" width="140" height="22" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
        </g>
      );

    case 'unit-18':
      // Burning villa terrace embers + gentleman's top hat & cane
      return (
        <g>
          <path d="M160 320 L160 170 L310 105 L460 170 L460 320 Z" fill="#1f1210" stroke="#7c2d12" strokeWidth="3" />
          <path d="M265 320 Q290 225 315 265 Q340 205 360 320 Z" fill="#f97316" opacity="0.85" />
          <path d="M285 320 Q308 250 338 320 Z" fill="#fde047" opacity="0.9" />
          <ellipse cx="585" cy="312" rx="68" ry="14" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
          <rect x="545" y="245" width="80" height="68" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="2" />
          <rect x="545" y="294" width="80" height="10" fill="#b91c1c" />
        </g>
      );

    case 'unit-20':
      // Brass balance scale + office ledger & champagne coupe
      return (
        <g>
          <line x1="340" y1="120" x2="340" y2="330" stroke={p.accent} strokeWidth="6" />
          <ellipse cx="340" cy="332" rx="52" ry="10" fill="#b45309" />
          <line x1="220" y1="145" x2="460" y2="145" stroke={p.accent} strokeWidth="5" />
          <path d="M190 235 L250 235 L220 145 Z" fill="none" stroke={p.accentSoft} strokeWidth="2" />
          <path d="M430 235 L490 235 L460 145 Z" fill="none" stroke={p.accentSoft} strokeWidth="2" />
          <path d="M555 210 L625 210 Q590 255 590 255 Q590 255 555 210 Z" fill="#fef08a" opacity="0.7" stroke="#f8fafc" strokeWidth="2" />
          <line x1="590" y1="255" x2="590" y2="328" stroke="#f8fafc" strokeWidth="3" />
          <ellipse cx="590" cy="330" rx="26" ry="7" fill="#e2e8f0" />
        </g>
      );

    case 'unit-21':
      // Warm Andalusian Moorish arch + olive branch & doctor's leather bag
      return (
        <g>
          <path d="M210 340 L210 175 A110 110 0 0 1 430 175 L430 340" fill="#2b190d" stroke={p.accent} strokeWidth="6" />
          <circle cx="320" cy="185" r="56" fill={p.accent} opacity="0.22" />
          <rect x="465" y="245" width="145" height="92" rx="14" fill="#451a03" stroke={p.accent} strokeWidth="3" />
          <path d="M515 245 L515 225 Q538 212 560 225 L560 245" fill="none" stroke={p.accent} strokeWidth="5" />
          <path d="M165 155 Q215 110 265 140" fill="none" stroke="#86efac" strokeWidth="3" />
          {[185, 210, 235].map((x) => (
            <ellipse key={x} cx={x} cy="128" rx="10" ry="5" fill="#4ade80" transform={`rotate(-25 ${x} 128)`} />
          ))}
        </g>
      );

    case 'unit-22':
      // Georgian townhouse door + ornate brass key & pocket watch
      return (
        <g>
          <rect x="245" y="90" width="145" height="250" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
          <path d="M245 145 A72 52 0 0 1 390 145 Z" fill="#fef3c7" opacity="0.2" stroke={p.accent} strokeWidth="2" />
          <circle cx="525" cy="245" r="32" fill="none" stroke={p.accent} strokeWidth="6" />
          <line x1="557" y1="245" x2="650" y2="245" stroke={p.accent} strokeWidth="6" strokeLinecap="round" />
          <line x1="628" y1="245" x2="628" y2="270" stroke={p.accent} strokeWidth="5" />
          <line x1="644" y1="245" x2="644" y2="265" stroke={p.accent} strokeWidth="5" />
        </g>
      );

    case 'unit-24':
      // Gallery award ribbon, canvas on easel & antique stethoscope
      return (
        <g>
          <rect x="220" y="105" width="210" height="165" rx="8" fill="#fef3c7" stroke={p.accent} strokeWidth="6" />
          <path d="M245 235 L310 155 L355 205 L405 140" fill="none" stroke="#db2777" strokeWidth="6" strokeLinecap="round" />
          <circle cx="430" cy="125" r="24" fill="#fbbf24" stroke="#78350f" strokeWidth="3" />
          <path d="M418 148 L412 195 L430 182 L448 195 L442 148 Z" fill="#e11d48" />
          <path d="M535 190 Q535 280 580 280 Q625 280 625 190" fill="none" stroke="#cbd5e1" strokeWidth="5" />
          <circle cx="580" cy="322" r="18" fill="#94a3b8" stroke={p.accent} strokeWidth="3" />
          <line x1="580" y1="280" x2="580" y2="304" stroke="#cbd5e1" strokeWidth="4" />
        </g>
      );

    case 'unit-25':
      // African acacia silhouette at sunset + steel safari lockbox
      return (
        <g>
          <circle cx="530" cy="155" r="68" fill="#f97316" opacity="0.75" />
          <path d="M0 280 L800 280 L800 380 L0 380 Z" fill="#1c110a" />
          <line x1="255" y1="160" x2="255" y2="282" stroke="#0f0906" strokeWidth="10" />
          <ellipse cx="255" cy="150" rx="115" ry="26" fill="#0f0906" />
          <rect x="445" y="255" width="175" height="92" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="3" />
          <circle cx="532" cy="300" r="16" fill={p.accent} stroke="#1e293b" strokeWidth="3" />
        </g>
      );

    case 'part2-geryon':
      // English country sanctuary gable + medicine vials & pocket watch
      return (
        <g>
          <path d="M180 315 L180 185 L295 100 L410 185 L410 315 Z" fill="#111827" stroke="#334155" strokeWidth="3" />
          <rect x="275" y="220" width="40" height="95" fill="#064e3b" />
          <rect x="485" y="240" width="38" height="82" rx="6" fill="#047857" opacity="0.85" stroke={p.accent} strokeWidth="2" />
          <rect x="540" y="258" width="32" height="64" rx="5" fill="#0f766e" opacity="0.85" stroke={p.accent} strokeWidth="2" />
          <circle cx="635" cy="292" r="34" fill="#1e293b" stroke={p.accentSoft} strokeWidth="4" />
          <line x1="635" y1="292" x2="635" y2="270" stroke="#fef08a" strokeWidth="2.5" />
          <line x1="635" y1="292" x2="652" y2="298" stroke="#fef08a" strokeWidth="2.5" />
        </g>
      );

    case 'part2-blue-lenses':
    default:
      // Cobalt-blue tinted spectacles + hand mirror & clinic window
      return (
        <g>
          <rect x="130" y="70" width="175" height="190" fill="#1e293b" stroke="#475569" strokeWidth="4" />
          <line x1="217" y1="70" x2="217" y2="260" stroke="#475569" strokeWidth="3" />
          <line x1="130" y1="165" x2="305" y2="165" stroke="#475569" strokeWidth="3" />
          <circle cx="385" cy="235" r="46" fill="#1d4ed8" opacity="0.72" stroke="#93c5fd" strokeWidth="5" />
          <circle cx="515" cy="235" r="46" fill="#1d4ed8" opacity="0.72" stroke="#93c5fd" strokeWidth="5" />
          <path d="M431 232 Q450 218 469 232" fill="none" stroke="#bfdbfe" strokeWidth="5" />
          <ellipse cx="645" cy="225" rx="42" ry="56" fill="#334155" stroke="#bae6fd" strokeWidth="4" />
          <rect x="637" y="281" width="16" height="54" rx="5" fill="#475569" />
        </g>
      );
  }
}

export function StorySceneArt({ storyId, className = '' }: StorySceneArtProps) {
  const p = PALETTES[storyId] || PALETTES['part2-blue-lenses'];
  const gradId = `bg-${storyId}`;
  const glowId = `glow-${storyId}`;

  return (
    <svg
      viewBox="0 0 800 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.bgTop} />
          <stop offset="100%" stopColor={p.bgBottom} />
        </linearGradient>
        <radialGradient id={glowId} cx="52%" cy="42%" r="55%">
          <stop offset="0%" stopColor={p.glow} stopOpacity="0.34" />
          <stop offset="55%" stopColor={p.glow} stopOpacity="0.09" />
          <stop offset="100%" stopColor={p.bgBottom} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="420" fill={`url(#${gradId})`} />
      <rect width="800" height="420" fill={`url(#${glowId})`} />

      {/* Warm tabletop / foreground ground plane */}
      <rect x="0" y="315" width="800" height="105" fill={p.desk} opacity="0.92" />
      <line x1="0" y1="315" x2="800" y2="315" stroke={p.accent} strokeOpacity="0.22" strokeWidth="2" />

      {renderStoryMotif(storyId, p)}
    </svg>
  );
}
