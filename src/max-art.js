// Comic-sticker artwork for the Max theme: the puppy mascot and 36 card illustrations.
// Everything is inline SVG built from a few primitives, so no image files are needed.
const K = '#1b1b1f';
const O = 'stroke="#1b1b1f" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
const line = (d, w = 3, c = K, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const text = (x, y, t, size = 20, fill = K) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Baloo 2','Arial Rounded MT Bold',Arial,sans-serif" font-weight="800" font-size="${size}" fill="${fill}">${t}</text>`;

function bball(x, y, r, fill = '#ff8a3d') {
  const w = (3.5 * 45) / r;
  return `<g transform="translate(${x} ${y}) scale(${r / 45})"><circle r="45" fill="${fill}" stroke="${K}" stroke-width="${w}"/><path d="M0-45v90M-45 0h90M-31-32c16 14 16 50 0 64M31-32c-16 14-16 50 0 64" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round"/></g>`;
}
const BALL = (() => {
  const pts = [0, 1, 2, 3, 4].map(k => {
    const a = ((-90 + 72 * k) * Math.PI) / 180;
    return [17 * Math.cos(a), 17 * Math.sin(a), a];
  });
  let d = '';
  for (const [x, y, a] of pts) {
    const ox = 33 * Math.cos(a),
      oy = 33 * Math.sin(a);
    d += `M${x.toFixed(1)} ${y.toFixed(1)}L${ox.toFixed(1)} ${oy.toFixed(1)}`;
    for (const s of [-1, 1]) {
      const b = a + s * 0.42;
      d += `M${ox.toFixed(1)} ${oy.toFixed(1)}L${(44 * Math.cos(b)).toFixed(1)} ${(44 * Math.sin(b)).toFixed(1)}`;
    }
  }
  return { penta: pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' '), d };
})();
function fball(x, y, r, fill = '#ffffff', dark = K) {
  const w = (3.5 * 45) / r;
  return `<g transform="translate(${x} ${y}) scale(${r / 45})"><circle r="45" fill="${fill}" stroke="${K}" stroke-width="${w}"/><polygon points="${BALL.penta}" fill="${dark}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/><path d="${BALL.d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round"/></g>`;
}
function star(x, y, r, fill = '#ffd23f') {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = ((-90 + 36 * i) * Math.PI) / 180,
      q = i % 2 ? r * 0.45 : r;
    d += `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`;
  }
  return `<path d="${d}Z" fill="${fill}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`;
}
const speed = (x, y) => line(`M${x} ${y - 14}h-26M${x - 6} ${y}h-32M${x} ${y + 14}h-22`, 3.5);
const hoop = (x, y) =>
  `<rect x="${x - 30}" y="${y - 36}" width="60" height="42" rx="5" fill="#ffffff" ${O}/><rect x="${x - 11}" y="${y - 18}" width="22" height="17" fill="none" stroke="#ff5a4f" stroke-width="3"/>` +
  line(
    `M${x - 17} ${y + 8}L${x - 10} ${y + 36}M${x - 6} ${y + 12}L${x - 4} ${y + 36}M${x + 6} ${y + 12}L${x + 4} ${y + 36}M${x + 17} ${y + 8}L${x + 10} ${y + 36}M${x - 13} ${y + 22}h26M${x - 10} ${y + 36}h20`,
    2.2,
  ) +
  `<ellipse cx="${x}" cy="${y + 8}" rx="18" ry="5.5" fill="none" stroke="#ff5a4f" stroke-width="4.5"/>`;
function goal(x, y, w = 84, h = 50) {
  let net = '';
  for (let i = 12; i < w; i += 12) net += `M${x + i} ${y}v${h}`;
  for (let j = 12; j < h; j += 12) net += `M${x} ${y + j}h${w}`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f4fbf6"/>${line(net, 1.6, '#8b9a90')}${line(`M${x} ${y + h}V${y}h${w}v${h}`, 5)}${line(`M${x - 10} ${y + h}h${w + 20}`, 3.5)}`;
}
const trophy = (x, y, fill = '#ffd23f') =>
  line(`M${x - 18} ${y - 18}h-9v5a9 9 0 0 0 9 9M${x + 18} ${y - 18}h9v5a9 9 0 0 1-9 9`, 3.5) +
  `<path d="M${x - 18} ${y - 24}h36v14a18 18 0 0 1-36 0z" fill="${fill}" ${O}/><rect x="${x - 4}" y="${y + 8}" width="8" height="12" fill="${fill}" ${O}/><rect x="${x - 17}" y="${y + 20}" width="34" height="9" rx="3" fill="#2457e6" ${O}/>`;
const shoe = (x, y) =>
  `<path d="M${x - 36} ${y - 16}h18l14 13 24 6q12 3 12 13v4h-68z" fill="#2457e6" ${O}/><rect x="${x - 36}" y="${y + 18}" width="70" height="9" rx="4.5" fill="#ffffff" ${O}/>` +
  line(`M${x - 14} ${y - 6}l-8 8M${x - 5} ${y + 1}l-8 8M${x + 5} ${y + 5}l-6 8`, 3, '#ffffff');
const whistle = (x, y) =>
  `<rect x="${x - 2}" y="${y - 14}" width="34" height="15" rx="4" fill="#ffd23f" ${O}/><circle cx="${x - 8}" cy="${y + 4}" r="18" fill="#ffd23f" ${O}/><circle cx="${x - 8}" cy="${y + 4}" r="6" fill="${K}"/>` +
  line(`M${x - 22} ${y - 10}q-10-10-2-20`, 3) +
  line(`M${x + 40} ${y - 22}l8-6M${x + 42} ${y - 8}h10M${x + 40} ${y + 6}l8 6`, 3);
const scoreboard = (x, y, a = '12', b = '10') =>
  line(`M${x - 22} ${y + 22}v14M${x + 22} ${y + 22}v14`, 4) +
  `<rect x="${x - 40}" y="${y - 24}" width="80" height="46" rx="7" fill="${K}"/>` +
  text(x - 19, y + 8, a, 24, '#ffd23f') +
  text(x, y + 6, ':', 22, '#ffffff') +
  text(x + 19, y + 8, b, 24, '#ffd23f');
const armband = (x, y) =>
  `<g transform="rotate(-8 ${x} ${y})"><rect x="${x - 36}" y="${y - 18}" width="72" height="36" rx="10" fill="#ff5a4f" ${O}/>${text(x, y + 9, 'C', 28, '#ffffff')}</g>`;
const cone = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-21" y="14" width="42" height="8" rx="3" fill="#ff8a3d" ${O}/><path d="M0-24L14 14H-14Z" fill="#ff8a3d" ${O}/><path d="M-6.5-6h13l3.5 9h-20z" fill="#ffffff" stroke="${K}" stroke-width="2"/></g>`;
const ycard = (x, y, fill = '#ffd23f') =>
  `<rect x="${x - 18}" y="${y - 26}" width="36" height="52" rx="6" fill="${fill}" ${O} transform="rotate(10 ${x} ${y})"/>`;
const glove = (x, y, r = 0) =>
  `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x - 17}" cy="${y + 4}" rx="6" ry="10" fill="#56c271" ${O}/>${[-9, -3, 3, 9].map(d => `<rect x="${x + d - 3.5}" y="${y - 24}" width="7" height="18" rx="3.5" fill="#56c271" ${O}/>`).join('')}<rect x="${x - 14}" y="${y - 10}" width="28" height="30" rx="9" fill="#56c271" ${O}/><rect x="${x - 12}" y="${y + 14}" width="24" height="8" rx="3" fill="#ffffff" ${O}/></g>`;
const flag = (x, y) =>
  line(`M${x} ${y - 36}V${y + 20}`, 4) +
  `<path d="M${x} ${y - 36}l24 9-24 9z" fill="#ff5a4f" ${O}/>` +
  line(`M${x + 22} ${y + 20}a22 22 0 0 0-22-22`, 3, '#ffffff');
const dashed = d => line(d, 3, K, 'stroke-dasharray="2 8"');
const bone = (x, y, r = -20) =>
  `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 16}" y="${y - 6}" width="32" height="12" fill="#ffffff" ${O}/>${[
    [-18, -6],
    [-18, 6],
    [18, -6],
    [18, 6],
  ]
    .map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="7" fill="#ffffff" ${O}/>`)
    .join('')}<rect x="${x - 17}" y="${y - 4.5}" width="34" height="9" fill="#ffffff"/></g>`;
const frisbee = (x, y) =>
  `<g transform="rotate(-14 ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="22" ry="8" fill="#ff5a4f" ${O}/><ellipse cx="${x}" cy="${y - 1}" rx="12" ry="3.5" fill="none" stroke="#ffffff" stroke-width="2"/></g>`;
const medal = (x, y) =>
  `<path d="M${x - 12} ${y - 30}h10l6 18h-10z" fill="#2457e6" ${O}/><path d="M${x + 12} ${y - 30}h-10l-6 18h10z" fill="#ff5a4f" ${O}/><circle cx="${x}" cy="${y}" r="14" fill="#ffd23f" ${O}/>${star(x, y, 7, '#ffffff')}`;
const drops = pts =>
  pts
    .map(
      ([x, y]) => `<path d="M${x} ${y}q-6 9 0 12q6-3 0-12z" fill="#6aa8ff" stroke="${K}" stroke-width="2"/>`,
    )
    .join('');
const clipboard = (x, y) =>
  `<rect x="${x - 20}" y="${y - 24}" width="40" height="50" rx="5" fill="#ffffff" ${O}/><rect x="${x - 9}" y="${y - 29}" width="18" height="9" rx="3" fill="#8b9a90" ${O}/>` +
  line(`M${x - 12} ${y - 8}l6 6M${x - 6} ${y - 8}l-6 6`, 2.5, '#ff5a4f') +
  `<circle cx="${x + 8}" cy="${y + 12}" r="4.5" fill="none" stroke="#2457e6" stroke-width="2.5"/>` +
  dashed(`M${x - 8} ${y + 2}q10 2 13 6`);
const megaphone = (x, y) =>
  `<path d="M${x - 16} ${y - 6}l28-14v40l-28-14z" fill="#ffd23f" ${O}/><rect x="${x - 24}" y="${y - 7}" width="10" height="14" rx="3" fill="#ff5a4f" ${O}/>` +
  line(`M${x + 20} ${y - 12}l8-5M${x + 22} ${y}h10M${x + 20} ${y + 12}l8 5`, 3);

// A puppy head. `o`: fur, ear, muzzle, plus pointed / patch / spots / puff / closed / eye.
function pupHead(x, y, sc, o) {
  const eye = o.eye || K;
  const ears = o.pointed
    ? `<path d="M-50-22L-42-76L-8-44Z" fill="${o.ear}" ${O}/><path d="M50-22L42-76L8-44Z" fill="${o.ear}" ${O}/>`
    : `<path d="M-46-30C-70-32-80 6-66 30C-52 36-40 16-36-6Z" fill="${o.ear}" ${O}/><path d="M46-30C70-32 80 6 66 30C52 36 40 16 36-6Z" fill="${o.ear}" ${O}/>`;
  const eyes = o.closed
    ? line('M-31-6q8 7 16 0M15-6q8 7 16 0', 3.5)
    : `<circle cx="-23" cy="-6" r="6.5" fill="${eye}"/><circle cx="23" cy="-6" r="6.5" fill="${eye}"/><circle cx="-21" cy="-8" r="2" fill="#ffffff"/><circle cx="25" cy="-8" r="2" fill="#ffffff"/>`;
  return (
    `<g transform="translate(${x} ${y}) scale(${sc})">${ears}<ellipse rx="57" ry="52" fill="${o.fur}" ${O}/>` +
    (o.puff
      ? [-30, -10, 12, 32].map(d => `<circle cx="${d}" cy="-48" r="15" fill="${o.fur}" ${O}/>`).join('') +
        `<ellipse cy="-36" rx="46" ry="16" fill="${o.fur}"/>`
      : '') +
    (o.patch ? `<ellipse cx="-24" cy="-10" rx="19" ry="21" fill="${o.ear}"/>` : '') +
    (o.spots
      ? `<circle cx="30" cy="-28" r="8" fill="${K}"/><circle cx="-38" cy="14" r="6" fill="${K}"/><circle cx="-6" cy="-38" r="5" fill="${K}"/>`
      : '') +
    `<ellipse cy="20" rx="31" ry="23" fill="${o.muzzle}" ${O}/>${eyes}<ellipse cy="10" rx="9.5" ry="7" fill="${K}"/>` +
    line('M0 17v7M0 24q-9 9-18 2M0 24q9 9 18 2', 3) +
    (o.closed ? '' : '<path d="M-7 29q7 13 14 0z" fill="#ff7b8f"/>') +
    '</g>'
  );
}
const MAX = { fur: '#ffb347', ear: '#8a4b1f', muzzle: '#ffffff', patch: true };

const SCENES = [
  // Hoops
  () => hoop(60, 62) + bball(60, 28, 17),
  () =>
    line('M24 100h72', 4) +
    `<ellipse cx="60" cy="100" rx="20" ry="4" fill="#d9a06f"/>` +
    bball(60, 56, 26) +
    line('M22 44q-8 14 0 28M98 44q8 14 0 28', 3.5),
  () => line('M10 104q50-90 100 0', 4, '#ffffff') + bball(60, 44, 22) + text(60, 104, '3', 34, '#2457e6'),
  () => speed(48, 60) + bball(78, 60, 28),
  () =>
    `<circle cx="22" cy="86" r="9" fill="#2457e6" ${O}/><circle cx="98" cy="86" r="9" fill="#ff5a4f" ${O}/>` +
    dashed('M26 74Q60 8 92 72') +
    bball(60, 36, 16),
  () => hoop(42, 54) + bball(88, 40, 18) + line('M70 22l-8-8M72 34h-12M66 52l-8 6', 3.5),
  () =>
    `<rect x="34" y="52" width="52" height="56" fill="none" stroke="#ffffff" stroke-width="4"/>` +
    line('M34 52a26 26 0 0 1 52 0', 4, '#ffffff') +
    bball(60, 44, 20),
  () => shoe(60, 62) + star(96, 30, 10),
  () => whistle(52, 62),
  () => scoreboard(60, 54),
  () => armband(60, 62) + star(24, 28, 9) + star(98, 96, 8),
  () => trophy(60, 58) + bball(60, 28, 12) + star(22, 40, 8) + star(100, 34, 9),
  // Goal
  () =>
    [0, 1, 2]
      .map(i => `<rect x="${24 + i * 13}" y="62" width="11" height="34" rx="5" fill="#2457e6" ${O}/>`)
      .join('') +
    dashed('M34 50Q70 6 98 40') +
    fball(96, 52, 15),
  () => glove(40, 62, -12) + glove(82, 62, 12) + fball(61, 28, 13),
  () =>
    `<circle cx="60" cy="62" r="40" fill="none" stroke="#ffffff" stroke-width="4"/>` +
    line('M8 62h104', 4, '#ffffff') +
    fball(60, 62, 18),
  () => flag(32, 70) + fball(76, 76, 18) + line('M100 60l8-6M102 76h10', 3.5),
  () =>
    `<path d="M30 112a30 30 0 0 1 60 0z" fill="#2457e6" ${O}/>` +
    fball(60, 50, 24) +
    star(22, 30, 9) +
    line('M94 22l8-8M100 36h10M26 60l-8 4', 3.5),
  () => dashed('M14 96L40 60L62 92L86 54') + cone(40, 84, 0.7) + cone(66, 62, 0.7) + fball(92, 40, 16),
  () =>
    dashed('M20 92Q52 12 92 46') +
    line('M92 46l-12-2M92 46l-3-12', 3.5) +
    fball(26, 92, 14) +
    `<circle cx="98" cy="62" r="9" fill="#ff5a4f" ${O}/>`,
  () => goal(18, 22) + `<circle cx="60" cy="100" r="4" fill="#ffffff"/>` + fball(60, 96, 13),
  () => goal(18, 30, 84, 56) + fball(78, 58, 15) + line('M56 44l-8-8M54 58h-12M56 72l-8 8', 3.5),
  () => cone(28, 76, 0.9) + cone(60, 62, 1.1) + cone(92, 76, 0.9),
  () => ycard(60, 60) + line('M92 30l8-8M96 46h12M30 30l-8-8M24 46H12', 3.5),
  () =>
    `<rect x="34" y="88" width="52" height="14" rx="4" fill="#2457e6" ${O}/>` +
    fball(60, 56, 28, '#ffd23f', '#b8860b') +
    star(22, 30, 9, '#ffffff') +
    star(100, 36, 8, '#ffffff'),
  // Pups
  () => pupHead(56, 70, 0.72, MAX) + frisbee(92, 26),
  () =>
    pupHead(56, 66, 0.72, { fur: '#f0a35a', ear: '#f0a35a', muzzle: '#fff6ea', pointed: true }) +
    fball(98, 96, 14),
  () =>
    speed(34, 70) +
    pupHead(70, 66, 0.68, { fur: '#f5b25e', ear: '#f5b25e', muzzle: '#ffffff', pointed: true }),
  () =>
    pupHead(60, 62, 0.72, { fur: '#f4c96b', ear: '#d9a441', muzzle: '#fff3d6' }) +
    `<rect x="74" y="92" width="32" height="18" rx="6" fill="#ff5a4f" ${O}/>` +
    text(90, 106, 'C', 15, '#ffffff'),
  () =>
    pupHead(58, 66, 0.72, {
      fur: '#8d99ae',
      ear: '#5c677d',
      muzzle: '#ffffff',
      pointed: true,
      eye: '#2457e6',
    }) + bball(98, 96, 14),
  () =>
    pupHead(56, 62, 0.72, { fur: '#ffffff', ear: K, muzzle: '#ffffff', spots: true }) +
    `<circle cx="96" cy="98" r="10" fill="#ffd23f" ${O}/><rect x="98" y="86" width="16" height="8" rx="3" fill="#ffd23f" ${O}/>`,
  () =>
    pupHead(56, 70, 0.66, { fur: '#c98b5a', ear: '#a86f43', muzzle: '#e9c4a1', puff: true }) +
    megaphone(98, 34),
  () =>
    pupHead(52, 66, 0.68, { fur: '#2b2d42', ear: '#2b2d42', muzzle: '#ffffff', eye: K }) + clipboard(98, 78),
  () =>
    pupHead(56, 66, 0.72, { ...MAX, closed: true }) +
    text(98, 34, 'Z', 22, '#2457e6') +
    text(84, 20, 'z', 15, '#2457e6') +
    bball(98, 98, 13),
  () => pupHead(56, 60, 0.72, MAX) + bone(88, 100),
  () =>
    drops([
      [20, 14],
      [44, 6],
      [100, 12],
      [106, 50],
      [12, 56],
    ]) +
    pupHead(60, 70, 0.72, MAX) +
    `<path d="M24 46q36-40 72 0z" fill="#2457e6" ${O}/><rect x="56" y="18" width="8" height="8" rx="4" fill="#ffd23f" ${O}/>`,
  () => star(18, 26, 9) + star(102, 22, 10) + pupHead(60, 56, 0.72, MAX) + medal(60, 104),
];
const TINTS = ['#ffe2c7', '#bfe8c9', '#d8e8ff'];

/** Inner SVG for one Max card (`card.tier` 1–3, `card.index` 0–11). */
export function maxCardSvg(card) {
  const n = (card.tier - 1) * 12 + card.index;
  return `<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="${TINTS[card.tier - 1]}"/><circle cx="60" cy="62" r="46" fill="#ffffff" opacity="0.5"/>${SCENES[n]()}</svg>`;
}
/** Small icon for a pack front. */
export const packIconSvg = tier =>
  `<svg viewBox="0 0 100 100" aria-hidden="true">${tier === 1 ? bball(50, 50, 40) : tier === 2 ? fball(50, 50, 40) : pupHead(50, 54, 0.6, MAX)}</svg>`;
/** Max, sitting: the mascot for the home page and the practice page. */
export function mascotSvg() {
  return (
    `<svg viewBox="0 0 200 214" role="img" aria-label="小狗 Max">` +
    `<ellipse cx="100" cy="170" rx="54" ry="38" fill="${MAX.fur}" ${O}/>` +
    pupHead(100, 90, 1, MAX) +
    `<rect x="64" y="138" width="72" height="13" rx="6.5" fill="#ff5a4f" ${O}/><circle cx="100" cy="156" r="8" fill="#ffd23f" ${O}/>` +
    `<ellipse cx="76" cy="200" rx="17" ry="10" fill="#ffffff" ${O}/><ellipse cx="124" cy="200" rx="17" ry="10" fill="#ffffff" ${O}/></svg>`
  );
}
