import React from "react";

const N = "#030a42", B = "#204ecf", L = "#25a9ef", P = "#edf1fd", G = "#00a86b", Y = "#e59c01", R = "#e8643c", T = "#455065", W = "#fff", E = "#e5e7ea";

const T1 = ({ x, y, children, s = 13, c = N, w = 600, a = "start" }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a}>{children}</text>
);
const Frame = ({ title, children }) => (
  <svg viewBox="0 0 480 340" width="100%" role="img" aria-label={`Illustrative example: ${title}`} style={{ display: "block" }}>
    <rect width="480" height="340" rx="6" fill={W} />
    <T1 x={24} y={34} s={15} w={800}>{title}</T1>
    <T1 x={456} y={34} s={10} c="#84888e" a="end">Illustrative</T1>
    <path d="M0 52 H480" stroke={E} />
    {children}
  </svg>
);
const Dot = ({ path, begin = 0, dur = 2.6, c = L }) => (
  <circle r="4" fill={c}><animateMotion path={path} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" /></circle>
);
const Grow = ({ x, y, w, h, c, d = 0 }) => (
  <rect x={x} y={y} width={w} height={h} rx="3" fill={c}>
    <animate attributeName="width" from="0" to={w} dur="1s" begin={`${d}s`} fill="freeze" />
  </rect>
);

export const Hub = () => {
  const nodes = [["Profiles", 260, 52], ["Baskets", 428, 140], ["Lifetime value", 428, 300], ["Segments", 260, 388], ["Churn risk", 92, 300], ["Campaigns", 92, 140]];
  return (
    <svg viewBox="0 0 520 440" width="100%" role="img" aria-label="Customer 360 connected to six areas of analysis" style={{ display: "block" }}>
      <circle cx="260" cy="220" r="168" fill="none" stroke="#ffffff22" strokeDasharray="4 7" />
      <circle cx="260" cy="220" r="112" fill="none" stroke="#ffffff18" />
      {nodes.map(([t, x, y], i) => (
        <g key={t}>
          <path d={`M260 220 L${x} ${y}`} stroke="#6f8fe6" strokeWidth="1.5" />
          <Dot path={`M${x} ${y} L260 220`} begin={i * 0.4} />
          <rect x={x - 64} y={y - 21} width="128" height="42" rx="4" fill={W} />
          <T1 x={x} y={y + 5} a="middle">{t}</T1>
        </g>
      ))}
      <circle cx="260" cy="220" r="66" fill={B}><animate attributeName="r" values="64;70;64" dur="4s" repeatCount="indefinite" /></circle>
      <circle cx="260" cy="198" r="12" fill={W} /><path d="M238 232 a22 18 0 0 1 44 0 Z" fill={W} />
      <T1 x={260} y={254} a="middle" c={W} w={800}>Customer 360</T1>
    </svg>
  );
};

export const Clusters = () => {
  const groups = [[130, 120, B, "Loyal"], [340, 110, G, "High value"], [150, 250, Y, "Occasional"], [350, 240, R, "At risk"]];
  return (
    <Frame title="Behavioural segments">
      {groups.map(([cx, cy, c, t], g) => (
        <g key={t}>
          <circle cx={cx} cy={cy} r="58" fill={c} opacity="0.1" />
          {Array.from({ length: 22 }, (_, i) => {
            const a = i * 2.4 + g, r = 7 + (i % 11) * 4.4;
            return (
              <circle key={i} r={3 + (i % 3)} fill={c} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r * 0.8}>
                <animate attributeName="opacity" values="1;0.45;1" dur={`${2 + (i % 4)}s`} repeatCount="indefinite" />
              </circle>
            );
          })}
          <T1 x={cx} y={cy + 74} a="middle" s={12}>{t}</T1>
        </g>
      ))}
    </Frame>
  );
};

export const Sources = () => (
  <Frame title="One record per customer">
    {["Point of sale", "E-commerce", "Loyalty", "CRM", "Support"].map((t, i) => {
      const y = 70 + i * 52, d = `M150 ${y + 18} C220 ${y + 18} 220 192 290 192`;
      return (
        <g key={t}>
          <rect x="24" y={y} width="126" height="36" rx="4" fill={P} />
          <T1 x={87} y={y + 23} a="middle" s={12}>{t}</T1>
          <path d={d} fill="none" stroke="#c9d6f8" strokeWidth="2" /><Dot path={d} begin={i * 0.35} c={B} />
        </g>
      );
    })}
    <rect x="290" y="112" width="166" height="160" rx="6" fill={N} />
    <circle cx="373" cy="150" r="20" fill={L} />
    <T1 x={373} y={198} a="middle" c={W} w={800}>Customer A</T1>
    {[120, 90, 104].map((w, i) => <rect key={w} x={373 - w / 2} y={214 + i * 16} width={w} height="6" rx="3" fill="#ffffff55" />)}
  </Frame>
);

export const Profile = () => (
  <Frame title="Customer profile">
    <circle cx="76" cy="112" r="34" fill={P} /><circle cx="76" cy="102" r="12" fill={B} /><path d="M54 132 a22 18 0 0 1 44 0 Z" fill={B} />
    <T1 x={128} y={106} s={18} w={800}>Customer A</T1><T1 x={128} y={128} s={12} c={T}>Loyal segment</T1>
    {[["Recency", 270, G], ["Frequency", 222, B], ["Spend", 180, L], ["Engagement", 128, Y]].map(([t, w, c], i) => (
      <g key={t}>
        <T1 x={42} y={188 + i * 38} s={12} c={T}>{t}</T1>
        <rect x="140" y={178 + i * 38} width="300" height="12" rx="3" fill="#f3f4f6" /><Grow x={140} y={178 + i * 38} w={w} h={12} c={c} d={i * 0.15} />
      </g>
    ))}
  </Frame>
);

export const Rfm = () => (
  <Frame title="Recency and frequency grid">
    {[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3, 4].map((c) => (
      <rect key={`${r}${c}`} x={70 + c * 76} y={68 + r * 45} width="70" height="40" rx="4" fill={r < 2 && c > 2 ? G : r > 2 && c < 2 ? R : B} opacity={r < 2 && c > 2 ? 0.9 : r > 2 && c < 2 ? 0.8 : 0.12 + (c + 4 - r) * 0.09}>
        <animate attributeName="opacity" from="0" to={r < 2 && c > 2 ? 0.9 : r > 2 && c < 2 ? 0.8 : 0.12 + (c + 4 - r) * 0.09} dur="0.5s" begin={`${(r + c) * 0.08}s`} fill="freeze" />
      </rect>
    )))}
    <T1 x={420} y={93} a="middle" c={W} s={11}>Champions</T1>
    <T1 x={105} y={273} a="middle" c={W} s={11}>Lapsing</T1>
    <T1 x={260} y={318} a="middle" s={11} c={T}>Frequency →</T1>
    <text transform="translate(46 175) rotate(-90)" textAnchor="middle" fontSize="11" fill={T}>Recency →</text>
  </Frame>
);

export const Journey = () => (
  <Frame title="Journey drop-off">
    {[["Awareness", 400], ["Browse", 300], ["Basket", 196], ["Checkout", 132], ["Repeat", 84]].map(([t, w], i) => (
      <g key={t}>
        <rect x={240 - w / 2} y={68 + i * 52} width={w} height="40" rx="4" fill={B} opacity={1 - i * 0.13} />
        <T1 x={240} y={93 + i * 52} a="middle" c={W} s={12}>{t}</T1>
      </g>
    ))}
    <Dot path="M240 70 V312" dur={3} c={Y} />
  </Frame>
);

export const Cohort = () => (
  <Frame title="Retention by monthly cohort">
    {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, r) => (
      <g key={m}>
        <T1 x={44} y={92 + r * 40} a="middle" s={12} c={T}>{m}</T1>
        {Array.from({ length: 6 - r }, (_, c) => (
          <rect key={c} x={72 + c * 64} y={70 + r * 40} width="58" height="34" rx="3" fill={B} opacity={c === 0 ? 1 : Math.max(0.12, 0.72 - c * 0.13 + r * 0.025)} />
        ))}
      </g>
    ))}
    <T1 x={260} y={326} a="middle" s={11} c={T}>Months since first purchase →</T1>
  </Frame>
);

export const NextAction = () => (
  <Frame title="Next best action">
    {[["Send replenishment offer", 300, G], ["Recommend an accessory", 214, B], ["Invite to loyalty tier", 150, Y]].map(([t, w, c], i) => (
      <g key={t}>
        <rect x="24" y={70 + i * 84} width="432" height="70" rx="6" fill={i ? W : P} stroke={E} />
        <circle cx="58" cy={105 + i * 84} r="16" fill={c} />
        <T1 x={58} y={110 + i * 84} a="middle" c={W}>{i + 1}</T1>
        <T1 x={90} y={100 + i * 84}>{t}</T1>
        <rect x="90" y={114 + i * 84} width="340" height="8" rx="3" fill={E} /><Grow x={90} y={114 + i * 84} w={w} h={8} c={c} d={i * 0.2} />
      </g>
    ))}
  </Frame>
);

const line = "M40 270 C90 262 100 220 150 226 S220 180 260 172 S330 150 360 118 S420 100 444 80";
export const Dashboard = () => (
  <Frame title="Customer dashboard">
    {[[B, "Segments"], [G, "Retention"], [Y, "Order value"]].map(([c, t], i) => (
      <g key={t}>
        <rect x={24 + i * 148} y="66" width="136" height="52" rx="5" fill={P} />
        <T1 x={36 + i * 148} y={86} s={11} c={T}>{t}</T1>
        <Grow x={36 + i * 148} y={96} w={104 - i * 18} h={9} c={c} />
      </g>
    ))}
    {[40, 62, 54, 80, 72, 96, 88, 112, 104, 130].map((h, i) => <rect key={i} x={46 + i * 41} y={310 - h} width="22" height={h} rx="3" fill="#c9d6f8" />)}
    <path d={line} fill="none" stroke={B} strokeWidth="3.5" strokeLinecap="round" /><Dot path={line} dur={4} c={N} />
  </Frame>
);

export const Clv = () => (
  <Frame title="Predicted lifetime value">
    <path d="M40 66 V296 H452" fill="none" stroke={E} strokeWidth="2" />
    <path d="M250 236 C320 190 380 130 444 78 L444 170 C380 196 320 220 250 236 Z" fill={B} opacity="0.14" />
    <path d="M40 286 C110 276 170 260 250 236" fill="none" stroke={N} strokeWidth="3.5" />
    <path d="M250 236 C320 206 380 160 444 122" fill="none" stroke={B} strokeWidth="3.5" strokeDasharray="7 7"><animate attributeName="stroke-dashoffset" from="56" to="0" dur="3s" repeatCount="indefinite" /></path>
    <path d="M250 66 V296" stroke={Y} strokeDasharray="4 5" strokeWidth="2" />
    <T1 x={240} y={82} a="end" s={12} c={T}>Observed</T1><T1 x={262} y={82} s={12} c={B}>Forecast range</T1>
    <circle cx="250" cy="236" r="6" fill={Y} />
  </Frame>
);

export const Churn = () => (
  <Frame title="Churn risk ranking">
    {[["Customer A", 250, R, "High"], ["Customer B", 214, R, "High"], ["Customer C", 156, Y, "Medium"], ["Customer D", 108, Y, "Medium"], ["Customer E", 52, G, "Low"]].map(([t, w, c, l], i) => (
      <g key={t}>
        <circle cx="42" cy={86 + i * 50} r="14" fill={P} /><circle cx="42" cy={82 + i * 50} r="5" fill={B} /><path d={`M33 ${96 + i * 50} a9 8 0 0 1 18 0 Z`} fill={B} />
        <T1 x={66} y={91 + i * 50} s={12}>{t}</T1>
        <rect x="152" y={80 + i * 50} width="250" height="12" rx="3" fill="#f3f4f6" /><Grow x={152} y={80 + i * 50} w={w} h={12} c={c} d={i * 0.12} />
        <T1 x={458} y={91 + i * 50} a="end" s={11} c={T}>{l}</T1>
      </g>
    ))}
  </Frame>
);

export const Basket = () => {
  const items = [["Coffee", 240, 190, 42, B], ["Filters", 110, 108, 30, L], ["Mugs", 380, 112, 28, G], ["Milk", 108, 272, 32, Y], ["Biscuits", 374, 270, 34, R]];
  return (
    <Frame title="Products bought together">
      {items.slice(1).map(([t, x, y], i) => (
        <g key={t}><path d={`M240 190 L${x} ${y}`} stroke="#c9d6f8" strokeWidth={9 - i * 2} /><Dot path={`M240 190 L${x} ${y}`} begin={i * 0.5} c={N} /></g>
      ))}
      {items.map(([t, x, y, r, c]) => (
        <g key={t}><circle cx={x} cy={y} r={r} fill={c} /><T1 x={x} y={y + 4} a="middle" c={W} s={12} w={800}>{t}</T1></g>
      ))}
    </Frame>
  );
};

export const Lift = () => (
  <Frame title="Campaign lift against a control group">
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={62 + i * 100} y={286 - (70 + i * 12)} width="30" height={70 + i * 12} rx="3" fill="#c9d6f8" />
        <rect x={96 + i * 100} y={286 - (96 + i * 32)} width="30" height={96 + i * 32} rx="3" fill={B}>
          <animate attributeName="height" from="0" to={96 + i * 32} dur="1s" fill="freeze" /><animate attributeName="y" from="286" to={286 - (96 + i * 32)} dur="1s" fill="freeze" />
        </rect>
        <T1 x={94 + i * 100} y={306} a="middle" s={11} c={T}>{`Wave ${i + 1}`}</T1>
      </g>
    ))}
    <rect x="24" y="64" width="10" height="10" fill={B} /><T1 x={40} y={73} s={11} c={T}>Received offer</T1>
    <rect x="144" y="64" width="10" height="10" fill="#c9d6f8" /><T1 x={160} y={73} s={11} c={T}>Control</T1>
  </Frame>
);

export const Ring = ({ value }) => (
  <svg viewBox="0 0 120 120" width="120" height="120" role="img" aria-label={`${value} percent`}>
    <circle cx="60" cy="60" r="50" fill="none" stroke="#ffffff22" strokeWidth="11" />
    <circle cx="60" cy="60" r="50" fill="none" stroke={L} strokeWidth="11" strokeLinecap="round" pathLength="100" strokeDasharray={`${value} 100`} transform="rotate(-90 60 60)">
      <animate attributeName="stroke-dasharray" from="0 100" to={`${value} 100`} dur="1.6s" fill="freeze" />
    </circle>
    <text x="60" y="69" textAnchor="middle" fontSize="26" fontWeight="800" fill={W}>{value}%</text>
  </svg>
);
