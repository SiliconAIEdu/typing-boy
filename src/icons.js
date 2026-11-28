// Comic-sticker icons: ink outline, flat fill, sports flavour. Drawn on a 24×24 grid.
const S = 'stroke="#1b1b1f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const L = d => `<path d="${d}" fill="none" ${S}/>`;
const ICONS = {
  // Home: a court seen from above.
  court: `<rect x="2" y="5" width="20" height="14" rx="2.5" fill="#56c271" ${S}/>${L('M12 5v14')}<circle cx="12" cy="12" r="3" fill="none" ${S}/>`,
  keyboard: `<rect x="2" y="6" width="20" height="13" rx="3" fill="#ffffff" ${S}/>${L('M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 13h.01M18 13h.01M9 15.5h6')}`,
  book: `<path d="M3 6c3-1.6 6-1.6 9 0v13c-3-1.6-6-1.6-9 0z" fill="#bfe3ff" ${S}/><path d="M12 6c3-1.6 6-1.6 9 0v13c-3-1.6-6-1.6-9 0z" fill="#ffffff" ${S}/>`,
  zh: `<rect x="3" y="3" width="18" height="18" rx="4" fill="#ffd23f" ${S}/><text x="12" y="16.5" text-anchor="middle" font-size="12" font-weight="900" font-family="'Noto Sans SC','PingFang SC',sans-serif" fill="#1b1b1f">文</text>`,
  pack: `<g transform="rotate(-8 12 12)"><rect x="6" y="3" width="12" height="18" rx="2" fill="#ff8a3d" ${S}/>${L('M6 7h12')}<circle cx="12" cy="14" r="3" fill="#ffffff" ${S}/></g>`,
  trophy: `${L('M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5')}<path d="M7 4h10v6a5 5 0 0 1-10 0z" fill="#ffd23f" ${S}/><path d="M11 15h2v3h-2z" fill="#ffd23f" ${S}/><rect x="7.5" y="18" width="9" height="3" rx="1" fill="#2457e6" ${S}/>`,
  chart: `<rect x="4" y="13" width="4" height="7" rx="1" fill="#6aa8ff" ${S}/><rect x="10" y="9" width="4" height="11" rx="1" fill="#2457e6" ${S}/><rect x="16" y="4" width="4" height="16" rx="1" fill="#ff5a4f" ${S}/>${L('M2.5 21h19')}`,
  bolt: `<path d="M13.5 2 4.5 13.5h6L9 22l10-12.5h-6z" fill="#ffd23f" ${S}/>`,
  stopwatch: `${L('M10 2.5h4M12 2.5V5M18.5 6.5l1.5-1.5')}<circle cx="12" cy="13.5" r="8" fill="#ffffff" ${S}/>${L('M12 13.5V9')}`,
  speaker: `<path d="M3 9.5h4l5-4.5v14l-5-4.5H3z" fill="#ffffff" ${S}/>${L('M15.5 9.5a4 4 0 0 1 0 5M18 7a8 8 0 0 1 0 10')}`,
  mute: `<path d="M3 9.5h4l5-4.5v14l-5-4.5H3z" fill="#ffffff" ${S}/>${L('M16 9.5l5 5M21 9.5l-5 5')}`,
  star: `<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="#ffffff" ${S}/>`,
  'star-on': `<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="#ffd23f" ${S}/>`,
  gem: `<path d="M12 2.5 21.5 12 12 21.5 2.5 12z" fill="#6aa8ff" ${S}/><path d="M12 2.5 8 12l4 9.5M12 2.5l4 9.5-4 9.5M2.5 12h19" fill="none" stroke="#1b1b1f" stroke-width="1.2" stroke-linejoin="round"/>`,
};
/** Inline icon. `size` is in px; icons inherit nothing from text colour so they stay on-style. */
export const ic = (name, size = 22) =>
  `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
export const ICON_NAMES = Object.keys(ICONS);
