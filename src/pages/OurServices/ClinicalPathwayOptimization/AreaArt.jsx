import React from "react";

const NAVY = "#0b1750", BLUE = "#204ecf", MID = "#6f8fe6", PALE = "#c9d6f8", BG = "#e9effd", WHITE = "#ffffff";
const HOT = "#f0742f", RED = "#d9485f", REDD = "#b02f49", SKIN = "#e8b594", SKIN2 = "#c98d6b", BONE = "#f6ead6", BONED = "#c9b08a";

const Pulse = ({ x, y, r }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="none" stroke={HOT} strokeWidth="2">
      <animate attributeName="r" values={`${r};${r * 1.9}`} dur="2s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.9;0" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx={x} cy={y} r={r} fill="none" stroke={HOT} strokeWidth="2.5" />
  </g>
);

const Cell = ({ x, y, a = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <ellipse rx="19" ry="13" fill={RED} />
    <ellipse rx="9" ry="5.5" fill={REDD} />
  </g>
);
const Bug = ({ x, y, a }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M-15 0 q-8 -9 -15 0 t-14 0" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" />
    <rect x="-16" y="-8" width="34" height="16" rx="8" fill={HOT} stroke={NAVY} strokeWidth="2" />
    <circle cx="-5" cy="-1" r="2.4" fill={NAVY} /><circle cx="6" cy="2" r="2.4" fill={NAVY} />
  </g>
);

const ART = {
  "Sepsis": (
    <>
      <path d="M-10 42 C80 18 190 62 330 30 L330 168 C200 196 90 150 -10 178 Z" fill="#f6c9cf" />
      <path d="M-10 42 C80 18 190 62 330 30" fill="none" stroke={REDD} strokeWidth="9" />
      <path d="M-10 178 C90 150 200 196 330 168" fill="none" stroke={REDD} strokeWidth="9" />
      <Cell x={48} y={80} a={-20} /><Cell x={112} y={134} a={15} s={1.15} /><Cell x={186} y={78} a={32} />
      <Cell x={262} y={128} a={-14} s={1.1} /><Cell x={292} y={66} a={8} s={0.8} /><Cell x={30} y={140} a={40} s={0.75} />
      <Bug x={108} y={70} a={18} /><Bug x={200} y={136} a={-26} /><Bug x={262} y={82} a={40} />
      <g transform="translate(160 106)">
        <circle r="24" fill={WHITE} stroke={NAVY} strokeWidth="3" />
        <circle r="10" fill={PALE} /><circle cx="3" cy="-2" r="4" fill={BLUE} />
      </g>
    </>
  ),
  "Hip fracture": (
    <>
      <path d="M38 22 C96 6 150 30 152 70 C174 78 178 108 158 122 C160 150 128 166 108 148 C84 160 62 142 66 118 C36 96 22 52 38 22 Z" fill={BONE} stroke={BONED} strokeWidth="3" />
      <ellipse cx="104" cy="132" rx="15" ry="11" fill={BG} stroke={BONED} strokeWidth="3" />
      <circle cx="152" cy="88" r="30" fill={BG} stroke={BONED} strokeWidth="3" />
      <circle cx="154" cy="90" r="24" fill={BONE} stroke={BONED} strokeWidth="3" />
      <path d="M166 70 L206 84 C216 66 244 70 246 92 C248 106 236 112 232 122 L222 210 L188 210 L192 130 C186 118 174 112 160 112 Z" fill={BONE} stroke={BONED} strokeWidth="3" strokeLinejoin="round" />
      <path d="M190 74 l-8 12 l10 7 l-11 12 l5 12" fill="none" stroke={HOT} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g stroke={BLUE} strokeWidth="6" strokeLinecap="round">
        <path d="M232 108 L148 82" /><path d="M230 128 L156 106" />
      </g>
      <path d="M236 98 V176" stroke={BLUE} strokeWidth="10" strokeLinecap="round" />
      <g fill={WHITE}><circle cx="236" cy="110" r="2.6" /><circle cx="236" cy="130" r="2.6" /><circle cx="236" cy="152" r="2.6" /><circle cx="236" cy="170" r="2.6" /></g>
      <Pulse x={185} y={96} r={17} />
    </>
  ),
  "Elective surgery (ERAS)": (
    <>
      <rect y="168" width="320" height="32" fill={PALE} />
      <circle cx="236" cy="46" r="62" fill={WHITE} opacity="0.7" />
      <path d="M92 168 V40 H122" fill="none" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
      <path d="M104 40 h18" stroke={NAVY} strokeWidth="4" />
      <path d="M108 44 h28 v36 q-14 10 -28 0 Z" fill={WHITE} stroke={BLUE} strokeWidth="2.5" />
      <path d="M110 62 h24 v17 q-12 8 -24 0 Z" fill={MID} />
      <path d="M122 86 C122 120 140 118 158 112" fill="none" stroke={BLUE} strokeWidth="2" />
      <circle cx="92" cy="172" r="5" fill={NAVY} />
      <circle cx="188" cy="48" r="18" fill={SKIN} />
      <path d="M170 46 C170 24 208 22 207 46 C196 38 182 38 170 46 Z" fill={NAVY} />
      <path d="M168 70 C182 62 206 66 212 80 L220 132 L166 134 Z" fill={BLUE} />
      <path d="M176 80 L146 108 L95 108" fill="none" stroke={SKIN} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M204 82 L230 108 L250 106" fill="none" stroke={SKIN2} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M180 132 L168 168" stroke={NAVY} strokeWidth="15" strokeLinecap="round" />
      <path d="M206 130 L232 166" stroke={NAVY} strokeWidth="15" strokeLinecap="round" />
      <path d="M162 172 h-16 M236 171 h16" stroke={HOT} strokeWidth="9" strokeLinecap="round" />
      <path d="M256 150 h40 m-12 -12 l14 12 l-14 12" fill="none" stroke={HOT} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "Stroke": (
    <>
      <path d="M68 112 C48 76 76 34 124 34 C150 10 208 14 232 42 C278 46 296 90 272 122 C280 150 250 170 222 160 C214 176 186 176 172 162 C140 176 98 164 94 138 C78 136 68 126 68 112 Z" fill="#f4c3c9" stroke={REDD} strokeWidth="3" />
      <path d="M214 160 C236 150 268 160 262 178 C250 196 214 190 206 174 Z" fill="#e8a5ae" stroke={REDD} strokeWidth="3" />
      <path d="M176 164 C180 180 176 192 170 206 L196 206 C194 190 200 178 206 170 Z" fill="#e8a5ae" stroke={REDD} strokeWidth="3" />
      <g fill="none" stroke={REDD} strokeWidth="2.5" strokeLinecap="round" opacity="0.65">
        <path d="M98 70 C122 62 126 92 150 82 S168 50 192 58" /><path d="M86 108 C108 98 116 128 142 116" />
        <path d="M206 68 C222 86 246 66 262 84" /><path d="M122 144 C146 130 162 154 188 140" /><path d="M214 134 C232 146 246 124 264 128" />
      </g>
      <path d="M186 206 C186 170 168 150 176 128 C182 112 200 106 208 92" fill="none" stroke={BLUE} strokeWidth="7" strokeLinecap="round" />
      <path d="M176 128 C154 112 140 112 122 96 M208 92 C220 82 220 66 236 60 M208 92 C228 98 238 110 256 106" fill="none" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
      <path d="M208 92 C220 82 220 66 236 60 M208 92 C228 98 238 110 256 106" fill="none" stroke={NAVY} strokeWidth="4" strokeDasharray="3 6" />
      <circle cx="208" cy="92" r="9" fill={HOT} />
      <Pulse x={208} y={92} r={17} />
    </>
  ),
  "Heart failure": (
    <>
      <path d="M112 78 V30 H134 V74" fill={BLUE} />
      <path d="M142 82 C138 34 160 16 188 22 C212 28 214 52 212 74 L192 74 C194 52 188 44 178 44 C166 44 164 60 166 82 Z" fill={RED} />
      <path d="M150 28 V8 M168 22 V4 M186 24 L192 8" stroke={RED} strokeWidth="9" strokeLinecap="round" />
      <path d="M150 88 C160 58 200 56 226 66 L250 52 L260 68 L234 82 Z" fill={MID} />
      <path d="M106 74 C130 62 148 76 156 86 C180 66 232 70 238 110 C246 148 196 180 148 188 C112 170 76 134 80 108 C82 92 92 80 106 74 Z" fill={RED} stroke={REDD} strokeWidth="3" />
      <path d="M106 74 C94 96 96 130 148 188 C112 170 76 134 80 108 C82 92 92 80 106 74 Z" fill={REDD} />
      <path d="M158 88 C150 118 170 140 160 172 M158 110 C180 118 190 134 208 138 M156 134 C136 140 130 150 122 150" fill="none" stroke={BONE} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M0 150 H56 l8 -8 l8 8 h10 l9 -38 l13 62 l9 -24 H150 H232 l8 -8 l8 8 h10 l9 -38 l13 62 l9 -24 H320" fill="none" stroke={NAVY} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="620" >
        <animate attributeName="stroke-dashoffset" values="620;0;0" keyTimes="0;0.7;1" dur="4s" repeatCount="indefinite" />
      </path>
    </>
  ),
  "Maternal and newborn": (
    <>
      <circle cx="160" cy="104" r="86" fill={WHITE} opacity="0.75" />
      <path d="M146 24 C102 22 94 70 98 104 C100 124 90 140 82 148 C112 156 130 138 134 120 L190 100 C214 60 190 24 146 24 Z" fill={NAVY} />
      <path d="M94 206 C92 150 112 116 148 112 L178 116 C224 126 238 162 238 206 Z" fill={BLUE} />
      <path d="M140 86 h22 v30 q-11 12 -22 0 Z" fill={SKIN2} />
      <ellipse cx="156" cy="64" rx="29" ry="33" transform="rotate(18 156 64)" fill={SKIN} />
      <path d="M126 58 C128 30 166 22 186 48 C164 48 146 44 126 58 Z" fill={NAVY} />
      <path d="M156 66 q6 4 12 1 M178 75 q4 2 8 -1" fill="none" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M163 84 q7 7 15 3" fill="none" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M132 132 C160 112 212 116 226 140 C232 162 196 182 160 176 C134 172 118 148 132 132 Z" fill={WHITE} stroke={MID} strokeWidth="2.5" />
      <path d="M150 128 C168 150 194 156 222 150 M142 160 C168 150 184 134 190 122" fill="none" stroke={PALE} strokeWidth="4" strokeLinecap="round" />
      <circle cx="205" cy="124" r="21" fill={SKIN} />
      <path d="M188 112 C194 96 224 98 226 120 C214 108 202 106 188 112 Z" fill={HOT} />
      <path d="M198 125 q4 3 8 0 M213 128 q4 3 7 0" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" />
      <path d="M118 140 C108 178 150 196 200 170" fill="none" stroke={SKIN} strokeWidth="14" strokeLinecap="round" />
    </>
  ),
  "Pneumonia": (
    <>
      <path d="M140 48 C102 44 66 104 62 160 C60 192 102 190 128 174 C146 164 150 146 150 118 C150 84 154 50 140 48 Z" fill="#f4c3c9" stroke={REDD} strokeWidth="3" />
      <path d="M180 48 C218 44 254 104 258 160 C260 192 218 190 192 174 C174 164 170 146 170 118 C170 84 166 50 180 48 Z" fill="#f4c3c9" stroke={REDD} strokeWidth="3" />
      <g fill={HOT}>
        <circle cx="218" cy="144" r="17" opacity="0.85" /><circle cx="232" cy="160" r="13" opacity="0.7" /><circle cx="202" cy="160" r="12" opacity="0.65" /><circle cx="230" cy="126" r="9" opacity="0.6" />
      </g>
      <path d="M160 6 V82" stroke={BLUE} strokeWidth="14" strokeLinecap="round" />
      <path d="M153 18 h14 M153 32 h14 M153 46 h14 M153 60 h14" stroke={PALE} strokeWidth="3" />
      <g fill="none" stroke={BLUE} strokeLinecap="round">
        <path d="M160 80 C150 94 134 96 120 108 M160 80 C170 94 186 96 200 108" strokeWidth="8" />
        <path d="M120 108 C112 122 98 124 90 144 M120 108 C124 126 120 138 126 156 M200 108 C208 122 222 124 230 144 M200 108 C196 126 200 138 194 156" strokeWidth="4.5" />
        <path d="M134 98 C128 86 130 78 124 70 M186 98 C192 86 190 78 196 70 M98 130 L80 128 M122 136 L106 150 M222 130 L240 128 M198 136 L214 150" strokeWidth="3" />
      </g>
      <Pulse x={218} y={148} r={25} />
    </>
  ),
  "Diabetic ketoacidosis": (
    <>
      <rect y="174" width="320" height="26" fill={PALE} />
      <path d="M62 10 v14" stroke={NAVY} strokeWidth="4" />
      <rect x="34" y="22" width="56" height="86" rx="12" fill={WHITE} stroke={BLUE} strokeWidth="3" />
      <rect x="38" y="56" width="48" height="48" rx="8" fill={MID} />
      <path d="M44 36 h20 M44 46 h12" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <path d="M62 108 v16 M54 124 h16 v24 h-16 Z M62 148 C62 176 96 168 120 158" fill="none" stroke={BLUE} strokeWidth="3" />
      <circle cx="62" cy="130" r="3" fill={BLUE}><animate attributeName="cy" values="128;145" dur="1.4s" repeatCount="indefinite" /></circle>
      <rect x="124" y="34" width="104" height="150" rx="20" fill={NAVY} />
      <rect x="136" y="50" width="80" height="70" rx="6" fill={WHITE} />
      <text x="176" y="90" textAnchor="middle" fontSize="30" fontWeight="800" fill={HOT}>HI</text>
      <text x="176" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fill={NAVY}>GLUCOSE</text>
      <circle cx="158" cy="148" r="10" fill={BLUE} /><circle cx="194" cy="148" r="10" fill={BLUE} />
      <rect x="164" y="184" width="24" height="16" fill={WHITE} stroke={NAVY} strokeWidth="2.5" />
      <path d="M270 52 C270 52 244 90 244 110 a26 26 0 0 0 52 0 C296 90 270 52 270 52 Z" fill={RED} stroke={REDD} strokeWidth="3" />
      <path d="M256 112 a14 14 0 0 0 12 14" fill="none" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};

export default function AreaArt({ name }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" width="100%" aria-hidden="true" focusable="false" style={{ display: "block", aspectRatio: "8 / 5", background: BG }}>
      {ART[name]}
    </svg>
  );
}
