import React from 'react';

interface QuizIllustrationProps {
  type: 'triangular' | 'quadrangular';
  questionId: number;
}

export default function QuizIllustration({ type, questionId }: QuizIllustrationProps) {
  if (type === 'triangular' && questionId === 4) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-full text-center" id="illustration-tri-q4">
        <svg viewBox="0 0 220 220" className="w-full h-full max-w-[180px] overflow-visible">
          <defs>
            <linearGradient id="lanternGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.85"/>
              <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.75"/>
              <stop offset="100%" stopColor="#ea580c" stopOpacity="0.4"/>
            </linearGradient>
            <linearGradient id="lanternGlowRight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.85"/>
              <stop offset="100%" stopColor="#b91c1c" stopOpacity="0.45"/>
            </linearGradient>
          </defs>
          {/* Ground Shadow */}
          <ellipse cx="110" cy="190" rx="55" ry="6" fill="#cbd5e1" opacity="0.6"/>
          {/* Lantern Hanging Loop at top */}
          <path d="M 110,13 A 12,12 0 0,1 110,35" stroke="#d97706" strokeWidth="2" fill="none"/>
          <line x1="110" y1="3" x2="110" y2="13" stroke="#78350f" strokeWidth="2.5"/>
          {/* Little bottom tassel hook and fringe */}
          <line x1="110" y1="185" x2="110" y2="200" stroke="#dc2626" strokeWidth="1.5"/>
          {/* Tassel threads */}
          <path d="M 107,200 L 105,212 M 110,200 L 110,215 M 113,200 L 115,212" stroke="#dc2626" strokeWidth="1.5"/>

          {/* PRISM SOLID FACES (Front) */}
          {/* Left-front face ACC'A' */}
          {/* A(65, 40), C(110, 65), C'(110, 185), A'(65, 160) */}
          <polygon points="65,40 110,65 110,185 65,160" fill="url(#lanternGlow)" stroke="#dc2626" strokeWidth="1.5"/>
          {/* Right-front face BCC'B' */}
          {/* B(155, 40), C(110, 65), C'(110, 185), B'(155, 160) */}
          <polygon points="155,40 110,65 110,185 155,160" fill="url(#lanternGlowRight)" stroke="#dc2626" strokeWidth="1.5"/>

          {/* Top face ABC: hidden parts dashed, visible edges solid */}
          {/* A(65, 40), B(155, 40), C(110, 65) */}
          <polygon points="65,40 155,40 110,65" fill="#fef3c7" fillOpacity="0.3" stroke="#d97706" strokeWidth="0.5"/>
          
          {/* Top edges */}
          <line x1="65" y1="40" x2="110" y2="65" stroke="#7f1d1d" strokeWidth="2"/>
          <line x1="155" y1="40" x2="110" y2="65" stroke="#7f1d1d" strokeWidth="2"/>
          <line x1="65" y1="40" x2="155" y2="40" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2"/>

          {/* Bottom edges */}
          {/* A'(65, 160), B'(155, 160), C'(110, 185) */}
          <line x1="65" y1="160" x2="110" y2="185" stroke="#7f1d1d" strokeWidth="2"/>
          <line x1="155" y1="160" x2="110" y2="185" stroke="#7f1d1d" strokeWidth="2"/>
          <line x1="65" y1="160" x2="155" y2="160" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2"/>

          {/* Vertices / Lat side lines */}
          <line x1="110" y1="65" x2="110" y2="185" stroke="#7f1d1d" strokeWidth="2"/>
          <line x1="65" y1="40" x2="65" y2="160" stroke="#7f1d1d" strokeWidth="1.5"/>
          <line x1="155" y1="40" x2="155" y2="160" stroke="#7f1d1d" strokeWidth="1.5"/>

          {/* Dimension indicators */}
          {/* Height (h = 15 cm) near BB' edge (x=155) */}
          <line x1="172" y1="40" x2="172" y2="160" stroke="#475569" strokeWidth="1"/>
          <path d="M 169,43 L 172,40 L 175,43 M 169,157 L 172,160 L 175,157" stroke="#475569" strokeWidth="1" fill="none"/>
          <text x="177" y="104" fontSize="10" fontFamily="'Times New Roman', Times, serif" fill="#1e293b" fontWeight="bold">h = 15 cm</text>

          {/* Side of base triangle (8 cm) near C'B' edge */}
          <line x1="112" y1="192" x2="157" y2="167" stroke="#475569" strokeWidth="1"/>
          <path d="M 115,193 L 112,192 L 113,188 M 154,171 L 157,167 L 155,164" stroke="#475569" strokeWidth="1" fill="none"/>
          <text x="138" y="191" fontSize="10" fontFamily="'Times New Roman', Times, serif" fill="#1e293b" fontWeight="bold" textAnchor="middle">8 cm</text>

          {/* Center Decoration */}
          <circle cx="110" cy="112" r="14" fill="#fef3c7" opacity="0.95" stroke="#d97706" strokeWidth="1"/>
          <text x="110" y="116" fontSize="11" fontFamily="'Times New Roman', Times, serif" fill="#b95707" fontWeight="bold" textAnchor="middle">🏮</text>
        </svg>
        <span className="text-[10px] text-slate-400 font-semibold uppercase mt-1">Đèn kéo quân tam giác đều</span>
      </div>
    );
  }

  if (type === 'triangular' && questionId === 5) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-full text-center" id="illustration-tri-q5">
        <svg viewBox="0 0 240 200" className="w-full h-full max-w-[180px] overflow-visible">
          <defs>
            <linearGradient id="tentRoof" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0d9488" stopOpacity="0.85"/>
              <stop offset="100%" stopColor="#115e59" stopOpacity="0.9"/>
            </linearGradient>
            <linearGradient id="tentFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.75"/>
              <stop offset="100%" stopColor="#0f766e" stopOpacity="0.6"/>
            </linearGradient>
          </defs>
          
          {/* Ground Shadow */}
          <ellipse cx="130" cy="160" rx="85" ry="12" fill="#cbd5e1" opacity="0.6"/>

          {/* Back/Hidden Dashed lines first */}
          {/* A(50, 140), A'(110, 100), B(140, 140), B'(200, 100), C(50, 70), C'(110, 30) */}
          <line x1="50" y1="140" x2="110" y2="100" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="110" y1="100" x2="200" y2="100" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="110" y1="100" x2="110" y2="30" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />

          {/* TENT ROOF (Visible side face: C-B-B'-C') */}
          <polygon points="50,70 140,140 200,100 110,30" fill="url(#tentRoof)" stroke="#0f766e" strokeWidth="1.5"/>

          {/* Front face: Triangle A(50,140), B(140,140), C(50,70) with a door */}
          <polygon points="50,140 140,140 50,70" fill="url(#tentFront)" stroke="#115e59" strokeWidth="2" />
          
          {/* Zipper Door drawing */}
          <path d="M 50,70 L 95, 140" stroke="#042f2e" strokeWidth="1.2" strokeDasharray="2 2"/>
          <polygon points="50,70 65,140 95,140" fill="#134e4a" opacity="0.85" />
          
          {/* Connecting Ridge and edge lines */}
          <line x1="50" y1="70" x2="110" y2="30" stroke="#0f766e" strokeWidth="2.5" /> {/* Ridge */}
          <line x1="140" y1="140" x2="200" y2="100" stroke="#0f766e" strokeWidth="2.5" /> {/* Bottom edge */}
          <line x1="110" y1="30" x2="200" y2="100" stroke="#0f766e" strokeWidth="2.5" /> {/* Back triangle slope */}

          {/* Right Angle Indicator (bottom-left A) */}
          <path d="M 50,132 L 58,132 L 58,140" fill="none" stroke="#042f2e" strokeWidth="1" />

          {/* Dimension markings */}
          {/* 1.2 m at vertical side AC */}
          <line x1="35" y1="70" x2="35" y2="140" stroke="#475569" strokeWidth="1"/>
          <path d="M 32,73 L 35,70 L 38,73 M 32,137 L 35,140 L 38,137" stroke="#475569" strokeWidth="1" fill="none"/>
          <text x="28" y="108" fontSize="9" fontFamily="'Times New Roman', Times, serif" fill="#1e293b" fontWeight="bold" textAnchor="end">1,2 m</text>

          {/* 1.6 m at bottom side AB */}
          <line x1="50" y1="152" x2="140" y2="152" stroke="#475569" strokeWidth="1"/>
          <path d="M 53,149 L 50,152 L 53,155 M 137,149 L 140,152 L 137,155" stroke="#475569" strokeWidth="1" fill="none"/>
          <text x="95" y="163" fontSize="9" fontFamily="'Times New Roman', Times, serif" fill="#1e293b" fontWeight="bold" textAnchor="middle">1,6 m</text>

          {/* 2.5 m at depth Side BB' */}
          <line x1="145" y1="144" x2="205" y2="104" stroke="#475569" strokeWidth="1"/>
          <path d="M 145,140 L 145,144 L 149,146 M 201,102 L 205,104 L 204,100" stroke="#475569" strokeWidth="1" fill="none"/>
          <text x="182" y="132" fontSize="9" fontFamily="'Times New Roman', Times, serif" fill="#1e293b" fontWeight="bold" textAnchor="start">Lều sâu 2,5 m</text>
        </svg>
        <span className="text-[10px] text-slate-400 font-semibold uppercase mt-1">Lều trại lăng trụ đứng đáy tam giác vuông</span>
      </div>
    );
  }

  if (type === 'quadrangular' && questionId === 4) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-full text-center" id="illustration-quad-q4">
        <svg viewBox="0 0 220 220" className="w-full h-full max-w-[180px] overflow-visible">
          <defs>
            <linearGradient id="rhombusLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.85"/>
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.45"/>
            </linearGradient>
            <linearGradient id="rhombusRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.9"/>
              <stop offset="100%" stopColor="#4338ca" stopOpacity="0.5"/>
            </linearGradient>
            <linearGradient id="rhombusTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.75"/>
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.45"/>
            </linearGradient>
          </defs>

          {/* Ground Shadow */}
          <ellipse cx="110" cy="190" rx="65" ry="7" fill="#cbd5e1" opacity="0.6"/>

          {/* Top Base Face polygon */}
          {/* A(110, 30), B(165, 45), C(110, 60), D(55, 45) */}
          <polygon points="110,30 165,45 110,60 55,45" fill="url(#rhombusTop)" stroke="#5b21b6" strokeWidth="0.5"/>

          {/* Back/Hidden Dashed Lines */}
          <line x1="110" y1="30" x2="110" y2="145" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="110" y1="30" x2="165" y2="45" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="110" y1="30" x2="55" y2="45" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="110" y1="145" x2="165" y2="160" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="110" y1="145" x2="55" y2="160" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />

          {/* Visible side face Left: DCC'D' */}
          <polygon points="55,45 110,60 110,175 55,160" fill="url(#rhombusLeft)" stroke="#5b21b6" strokeWidth="1.5"/>
          {/* Visible side face Right: BCC'B' */}
          <polygon points="165,45 110,60 110,175 165,160" fill="url(#rhombusRight)" stroke="#312e81" strokeWidth="1.5"/>

          {/* Top edges visible */}
          <line x1="55" y1="45" x2="110" y2="60" stroke="#4c1d95" strokeWidth="2" />
          <line x1="165" y1="45" x2="110" y2="60" stroke="#4c1d95" strokeWidth="2" />

          {/* Bottom edges visible */}
          <line x1="55" y1="160" x2="110" y2="175" stroke="#1e1b4b" strokeWidth="2" />
          <line x1="165" y1="160" x2="110" y2="175" stroke="#1e1b4b" strokeWidth="2" />

          {/* Lateral edges visible */}
          <line x1="55" y1="45" x2="55" y2="160" stroke="#4c1d95" strokeWidth="2" />
          <line x1="110" y1="60" x2="110" y2="175" stroke="#4c1d95" strokeWidth="2" />
          <line x1="165" y1="45" x2="165" y2="160" stroke="#1e1b4b" strokeWidth="2" />

          {/* Wax Crawyon labels/box designs */}
          <text x="110" y="112" fontSize="9" fontFamily="'Times New Roman', Times, serif" fill="#fef3c7" fontWeight="bold" textAnchor="middle" transform="rotate(-15 110 112)">SÁP MÀU</text>

          {/* Dimension labeling */}
          {/* Height (h = 12 cm) along BB' edge (x=165) */}
          <line x1="178" y1="45" x2="178" y2="160" stroke="#475569" strokeWidth="1"/>
          <path d="M 175,48 L 178,45 L 181,48 M 175,157 L 178,160 L 181,157" stroke="#475569" strokeWidth="1" fill="none"/>
          <text x="183" y="105" fontSize="10" fontFamily="'Times New Roman', Times, serif" fill="#1e293b" fontWeight="bold">h = 12 cm</text>

          {/* Rhombus base total perimeter labeling */}
          <text x="110" y="196" fontSize="10" fontFamily="'Times New Roman', Times, serif" fill="#334155" fontWeight="bold" textAnchor="middle">Chu vi đáy (C) = 20 cm</text>
        </svg>
        <span className="text-[10px] text-slate-400 font-semibold uppercase mt-1">Hộp màu lăng trụ đáy hình thoi</span>
      </div>
    );
  }

  if (type === 'quadrangular' && questionId === 5) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-full text-center" id="illustration-quad-q5">
        <svg viewBox="0 0 220 220" className="w-full h-full max-w-[180px] overflow-visible">
          <defs>
            <linearGradient id="waterSurface" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85"/>
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.7"/>
            </linearGradient>
            <linearGradient id="waterBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.65"/>
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0.75"/>
            </linearGradient>
            <linearGradient id="glassWall" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.45"/>
            </linearGradient>
          </defs>

          {/* Ground Shadow */}
          <ellipse cx="110" cy="188" rx="70" ry="8" fill="#cbd5e1" opacity="0.6"/>

          {/* Back/Hidden tank edges first */}
          {/* A(60, 45), B(160, 45), C(180, 80), D(80, 80) / A'(60,145), B'(160,145), C'(180,180), D'(80,180) */}
          <line x1="60" y1="45" x2="60" y2="145" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="60" y1="45" x2="160" y2="45" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="160" y1="45" x2="160" y2="145" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="60" y1="145" x2="160" y2="145" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="60" y1="145" x2="80" y2="180" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1.2" />

          {/* Water Body Back fill */}
          <polygon points="60,75 160,75 160,145 60,145" fill="#38bdf8" fillOpacity="0.2" />

          {/* Water Body Front-left and Front-right sides */}
          {/* Wd(80,105), Wc(180,105), C'(180,180), D'(80,180) */}
          <polygon points="80,105 180,105 180,180 80,180" fill="url(#waterBody)" stroke="#0284c7" strokeWidth="0.5" />
          {/* Wa(60,75), Wd(80,105), D'(80,180), A'(60,145) */}
          <polygon points="60,75 80,105 80,180 60,145" fill="url(#waterBody)" stroke="#0284c7" strokeWidth="0.5" opacity="0.95"/>

          {/* Water Surface Polygon */}
          <polygon points="60,75 160,75 180,105 80,105" fill="url(#waterSurface)" stroke="#0ea5e9" strokeWidth="0.8" />

          {/* Cute decorations in the water */}
          <circle cx="102" cy="125" r="1.5" fill="#ffffff" opacity="0.8"/>
          <circle cx="104" cy="116" r="1" fill="#ffffff" opacity="0.6"/>
          <circle cx="138" cy="142" r="2" fill="#ffffff" opacity="0.75"/>
          {/* Cute Orange Goldfish */}
          <path d="M 118,136 Q 126,131 130,136 Q 126,141 118,136" fill="#f97316"/>
          <path d="M 130,136 L 134,133 L 133,136 L 134,139 Z" fill="#ea580c"/>

          {/* Glass Rim Top */}
          <polygon points="60,45 160,45 180,80 80,80" fill="url(#glassWall)" fillOpacity="0.15" stroke="#475569" strokeWidth="1.2"/>
          {/* Front vertical corners */}
          <line x1="80" y1="80" x2="80" y2="180" stroke="#475569" strokeWidth="2" />
          <line x1="180" y1="80" x2="180" y2="180" stroke="#475569" strokeWidth="2" />
          {/* Bottom rim lines */}
          <line x1="80" y1="180" x2="180" y2="180" stroke="#475569" strokeWidth="2" />
          <line x1="180" y1="180" x2="160" y2="145" stroke="#334155" strokeWidth="1.5" />

          {/* Dimensions */}
          {/* Dài 50 cm */}
          <line x1="80" y1="192" x2="180" y2="192" stroke="#334155" strokeWidth="1"/>
          <path d="M 83,189 L 80,192 L 83,195 M 177,189 L 180,192 L 177,195" stroke="#334155" strokeWidth="1" fill="none"/>
          <text x="130" y="203" fontSize="9" fontFamily="'Times New Roman', Times, serif" fill="#1e293b" fontWeight="bold" textAnchor="middle">Dài: 50 cm</text>

          {/* Rộng 30 cm */}
          <line x1="186" y1="178" x2="166" y2="143" stroke="#334155" strokeWidth="1"/>
          <path d="M 183,178 L 186,178 L 185,174 M 169,143 L 166,143 L 168,147" stroke="#334155" strokeWidth="1" fill="none"/>
          <text x="182" y="158" fontSize="9" fontFamily="'Times New Roman', Times, serif" fill="#1e293b" fontWeight="bold" textAnchor="start">Rộng: 30 cm</text>

          {/* Cao 40 cm */}
          <line x1="192" y1="80" x2="192" y2="180" stroke="#334155" strokeWidth="1"/>
          <path d="M 189,83 L 192,80 L 195,83 M 189,177 L 192,180 L 195,177" stroke="#334155" strokeWidth="1" fill="none"/>
          <text x="195" y="130" fontSize="9" fontFamily="'Times New Roman', Times, serif" fill="#1e293b" fontWeight="bold" textAnchor="start">Cao: 40 cm</text>
        </svg>
        <span className="text-[10px] text-slate-400 font-semibold uppercase mt-1">Bể cá cảnh hình hộp chữ nhật</span>
      </div>
    );
  }

  return null;
}
