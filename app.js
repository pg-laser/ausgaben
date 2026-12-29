'use strict';

// ---------- Konstanten ----------

const STORAGE_KEY = 'ausgaben-web-v1';
const SYNC_KEY = 'ausgaben-sync-v1';
const THEME_KEY = 'ausgaben-theme';
const STATEMENT_KEY = 'ausgaben-statements-v1';
const TABLES = ['categories', 'entries', 'recurring', 'accounts', 'balances', 'loans', 'rules'];
/** Farbpalette: je Zeile ein Farbton, hell bis dunkel. Im Auswahl-Popup wird Zeile für Zeile angezeigt. */
const COLORS = [
  '#424242', '#757575', '#9E9E9E', '#BDBDBD',
  '#B0BEC5', '#78909C', '#546E7A', '#37474F',
  '#E57373', '#E53935', '#C62828', '#8E1B1B',
  '#F48FB1', '#EC407A', '#C2185B', '#880E4F',
  '#CE93D8', '#AB47BC', '#7B1FA2', '#4A148C',
  '#9FA8DA', '#5C6BC0', '#3949AB', '#1A237E',
  '#90CAF9', '#42A5F5', '#1565C0', '#0D47A1',
  '#80DEEA', '#26C6DA', '#00838F', '#006064',
  '#A5D6A7', '#66BB6A', '#2E7D32', '#1B5E20',
  '#E6EE9C', '#D4E157', '#9E9D24', '#827717',
  '#FFF59D', '#FFEE58', '#FBC02D', '#F57F17',
  '#FFCC80', '#FFA726', '#EF6C00', '#BF360C',
  '#BCAAA4', '#8D6E63', '#5D4037', '#3E2723',
];
const ACCOUNT_COLORS = ['#26A69A', '#42A5F5', '#AB47BC', '#66BB6A', '#EF5350', '#5C6BC0', '#8D6E63', '#29B6F6'];
/** Symbole im Lucide-Stil (ISC-Lizenz): Innenleben der SVG, 24er Raster. Nach Gruppen sortiert. */
const ICON_SVG = {
  'shopping-cart': '<path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" /> <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" /> <circle cx="18" cy="20" r="2" /> <circle cx="8" cy="20" r="2" />',
  'shopping-bag': '<path d="M16 10a4 4 0 0 1-8 0" /> <path d="M3.103 6.034h17.794" /> <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />',
  'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /> <path d="M7 2v20" /> <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />',
  'coffee': '<path d="M10 2v2" /> <path d="M14 2v2" /> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /> <path d="M6 2v2" />',
  'beer': '<path d="M17 11h1a3 3 0 0 1 0 6h-1" /> <path d="M9 12v6" /> <path d="M13 12v6" /> <path d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5" /> <path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />',
  'wine': '<path d="M8 22h8" /> <path d="M7 10h10" /> <path d="M12 15v7" /> <path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5" />',
  'croissant': '<path d="M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487" /> <path d="M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132" /> <path d="M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42" /> <path d="M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14" /> <path d="M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676" />',
  'pizza': '<path d="m12 14-1 1" /> <path d="m13.75 18.25-1.25 1.42" /> <path d="M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" /> <path d="M18.8 9.3a1 1 0 0 0 2.1 7.7" /> <path d="M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" />',
  'apple': '<path d="M12 6.528V3a1 1 0 0 1 1-1" /> <path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" />',
  'beef': '<path d="M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3" /> <path d="m18.5 6 1.754 3.5a6.48 6.48 0 0 1-1.854 8.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" /> <circle cx="12.5" cy="8.5" r="2.5" />',
  'fish': '<path d="M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6" /> <path d="M18 12v.5" /> <path d="M16 17.93a9.77 9.77 0 0 1 0-11.86" /> <path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" /> <path d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" /> <path d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" />',
  'egg': '<path d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" />',
  'carrot': '<path d="M15 16a1 1 0 0 0-7-7q-4 4-5.987 12.385a.5.5 0 0 0 .602.602Q11 20 15 16l-3-3" /> <path d="M15 9q4 4 7 0-3-4-7 0 4-4 0-7-4 3 0 7" /> <path d="m8 15-2.58-2.58" />',
  'cookie': '<path d="M11 17h.01" /> <path d="M11.496 2c.324-.016.558.292.529.615a4 4 0 0 0 4.235 4.368.713.713 0 0 1 .758.757 4 4 0 0 0 4.366 4.237c.323-.03.63.204.614.527a10 10 0 0 1-2.915 6.566A1 1 0 1 1 4.93 4.918 10 10 0 0 1 11.496 2" /> <path d="M12 12h.01" /> <path d="M16 16h.01" /> <path d="M16 3h.01" /> <path d="M21 4h.01" /> <path d="M21 8h.01" /> <path d="M7 14h.01" /> <path d="M9 8h.01" />',
  'cake-slice': '<path d="M16 13H3" /> <path d="M16 17H3" /> <path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" /> <circle cx="9" cy="7" r="2" />',
  'milk': '<path d="M8 2h8" /> <path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2" /> <path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />',
  'cup-soda': '<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" /> <path d="M5 8h14" /> <path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" /> <path d="m12 8 1-6h2" />',
  'ice-cream-cone': '<path d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11" /> <path d="M17 7A5 5 0 0 0 7 7" /> <path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4" />',
  'house': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
  'sofa': '<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" /> <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /> <path d="M4 18v2" /> <path d="M20 18v2" /> <path d="M12 4v9" />',
  'bed-double': '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" /> <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" /> <path d="M12 4v6" /> <path d="M2 18h20" />',
  'bath': '<path d="M10 4 8 6" /> <path d="M17 19v2" /> <path d="M2 12h20" /> <path d="M7 19v2" /> <path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />',
  'shower-head': '<path d="m4 4 2.5 2.5" /> <path d="M13.5 6.5a4.95 4.95 0 0 0-7 7" /> <path d="M15 5 5 15" /> <path d="M14 17v.01" /> <path d="M10 16v.01" /> <path d="M13 13v.01" /> <path d="M16 10v.01" /> <path d="M11 20v.01" /> <path d="M17 14v.01" /> <path d="M20 11v.01" />',
  'lamp': '<path d="M12 12v6" /> <path d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z" /> <path d="M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" />',
  'lightbulb': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /> <path d="M9 18h6" /> <path d="M10 22h4" />',
  'plug': '<path d="M12 22v-5" /> <path d="M15 8V2" /> <path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" /> <path d="M9 8V2" />',
  'flame': '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />',
  'droplet': '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7" />',
  'thermometer': '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0" />',
  'hammer': '<path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" /> <path d="m18 15 4-4" /> <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />',
  'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />',
  'paint-roller': '<rect width="16" height="6" x="2" y="2" rx="2" /> <path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" /> <rect width="4" height="6" x="8" y="16" rx="1" />',
  'brush': '<path d="m11 10 3 3" /> <path d="M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z" /> <path d="M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031" />',
  'trees': '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0" /> <path d="M7 16v6" /> <path d="M13 19v3" /> <path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" />',
  'flower-2': '<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" /> <circle cx="12" cy="8" r="2" /> <path d="M12 10v12" /> <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5" /> <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5" />',
  'sprout': '<path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" /> <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" /> <path d="M5 21h14" />',
  'trash': '<path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',
  'broom': '<path d="M13.5 10.5 22 2" /> <path d="M14.734 13.841a2 2 0 0 0-.314-2.42L12.58 9.58a2 2 0 0 0-2.421-.314l-7.657 4.461A1 1 0 0 0 2.3 15.3l6.403 6.403a1 1 0 0 0 1.571-.204z" /> <path d="m5 18 2-2" /> <path d="m7.699 10.7 5.602 5.601" />',
  'washing-machine': '<path d="M3 6h3" /> <path d="M17 6h.01" /> <rect width="18" height="20" x="3" y="2" rx="2" /> <circle cx="12" cy="13" r="5" /> <path d="M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5" />',
  'refrigerator': '<path d="M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" /> <path d="M5 10h14" /> <path d="M15 7v6" />',
  'key-round': '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" /> <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />',
  'armchair': '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /> <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /> <path d="M5 18v2" /> <path d="M19 18v2" />',
  'zap': '<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />',
  'sun': '<circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" />',
  'battery-charging': '<path d="m11 7-3 5h4l-3 5" /> <path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935" /> <path d="M22 14v-4" /> <path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936" />',
  'fuel': '<path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" /> <path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" /> <path d="M2 21h13" /> <path d="M3 9h11" />',
  'car': '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /> <circle cx="7" cy="17" r="2" /> <path d="M9 17h6" /> <circle cx="17" cy="17" r="2" />',
  'bus': '<path d="M8 6v6" /> <path d="M15 6v6" /> <path d="M2 12h19.6" /> <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" /> <circle cx="7" cy="18" r="2" /> <path d="M9 18h5" /> <circle cx="16" cy="18" r="2" />',
  'train-front': '<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1" /> <path d="m9 15-1-1" /> <path d="m15 15 1-1" /> <path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" /> <path d="m8 19-2 3" /> <path d="m16 19 2 3" />',
  'plane': '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" />',
  'ship': '<path d="M12 2v2" /> <path d="M12 9.189V13" /> <path d="M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" /> <path d="M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76" /> <path d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />',
  'truck': '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /> <path d="M15 18H9" /> <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /> <circle cx="17" cy="18" r="2" /> <circle cx="7" cy="18" r="2" />',
  'parking-meter': '<path d="M11 15h2" /> <path d="M12 12v3" /> <path d="M12 19v3" /> <path d="M15.282 19a1 1 0 0 0 .948-.68l2.37-6.988a7 7 0 1 0-13.2 0l2.37 6.988a1 1 0 0 0 .948.68z" /> <path d="M9 9a3 3 0 1 1 6 0" />',
  'heart-pulse': '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /> <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />',
  'stethoscope': '<path d="M11 2v2" /> <path d="M5 2v2" /> <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /> <path d="M8 15a6 6 0 0 0 12 0v-3" /> <circle cx="20" cy="10" r="2" />',
  'pill': '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7" /> <path d="m8.5 8.5 7 7" />',
  'hospital': '<path d="M12 7v4" /> <path d="M14 21v-3a2 2 0 0 0-4 0v3" /> <path d="M14 9h-4" /> <path d="M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" /> <path d="M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16" />',
  'syringe': '<path d="m18 2 4 4" /> <path d="m17 7 3-3" /> <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" /> <path d="m9 11 4 4" /> <path d="m5 19-3 3" /> <path d="m14 4 6 6" />',
  'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />',
  'glasses': '<circle cx="6" cy="15" r="4" /> <circle cx="18" cy="15" r="4" /> <path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" /> <path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2" /> <path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2" />',
  'activity': '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />',
  'hand-heart': '<path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" /> <path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" /> <path d="m2 15 6 6" /> <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />',
  'spray-can': '<path d="m12 19 8-3" /> <path d="M14 6h-2" /> <path d="M18 8.172V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.172" /> <path d="m20 11-8 3" /> <path d="M20 20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-9a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3z" /> <path d="M4 10h.01" /> <path d="M4 2h.01" /> <path d="M4 6h.01" /> <path d="M8 4h.01" /> <path d="M8 8h.01" />',
  'baby': '<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" /> <path d="M15 12h.01" /> <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" /> <path d="M9 12h.01" />',
  'school': '<path d="M14 21v-3a2 2 0 0 0-4 0v3" /> <path d="M18 4.933V21" /> <path d="m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6" /> <path d="m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11" /> <path d="M6 4.933V21" /> <circle cx="12" cy="9" r="2" />',
  'backpack': '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" /> <path d="M8 10h8" /> <path d="M8 18h8" /> <path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" /> <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />',
  'pencil': '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',
  'puzzle': '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />',
  'book-open': '<path d="M12 5v16" /> <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /> <path d="M22 10v6" /> <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
  'shapes': '<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" /> <rect x="3" y="14" width="7" height="7" rx="1" /> <circle cx="17.5" cy="17.5" r="3.5" />',
  'gamepad-2': '<line x1="6" x2="10" y1="11" y2="11" /> <line x1="8" x2="8" y1="9" y2="13" /> <line x1="15" x2="15.01" y1="12" y2="12" /> <line x1="18" x2="18.01" y1="10" y2="10" /> <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5" />',
  'audio-lines': '<path d="M2 10v3" /> <path d="M6 6v11" /> <path d="M10 3v18" /> <path d="M14 8v7" /> <path d="M18 5v13" /> <path d="M22 10v3" />',
  'tv': '<path d="m17 2-5 5-5-5" /> <rect width="20" height="15" x="2" y="7" rx="2" />',
  'clapperboard': '<path d="m12.296 3.464 3.02 3.956" /> <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" /> <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> <path d="m6.18 5.276 3.1 3.899" />',
  'ticket': '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /> <path d="M13 5v2" /> <path d="M13 17v2" /> <path d="M13 11v2" />',
  'camera': '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /> <circle cx="12" cy="13" r="3" />',
  'palette': '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /> <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /> <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /> <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /> <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />',
  'theater': '<path d="M2 10s3-3 3-8" /> <path d="M22 10s-3-3-3-8" /> <path d="M10 2c0 4.4-3.6 8-8 8" /> <path d="M14 2c0 4.4 3.6 8 8 8" /> <path d="M2 10s2 2 2 5" /> <path d="M22 10s-2 2-2 5" /> <path d="M8 15h8" /> <path d="M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" /> <path d="M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" />',
  'dumbbell': '<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" /> <path d="m2.5 21.5 1.4-1.4" /> <path d="m20.1 3.9 1.4-1.4" /> <path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z" /> <path d="m9.6 14.4 4.8-4.8" />',
  'trophy': '<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" /> <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" /> <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" /> <path d="M4 22h16" /> <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /> <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />',
  'party-popper': '<path d="M10 2.015a3 3 0 0 1 .836 3.216" /> <path d="M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2" /> <path d="M15 2h.01" /> <path d="M21 16h.01" /> <path d="M22 11.764a3 3 0 0 0-4.246.247" /> <path d="M22 7h.01" /> <path d="M3.828 15.828 8.13 20.13" /> <path d="m5.46 11.462 7.001 7" /> <path d="M6 3h.01" /> <path d="M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z" />',
  'gift': '<path d="M12 7v14" /> <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" /> <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" /> <rect x="3" y="7" width="18" height="4" rx="1" />',
  'ticket-check': '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /> <path d="m9 12 2 2 4-4" />',
  'shirt': '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />',
  'gem': '<path d="M10.5 3 8 9l4 13 4-13-2.5-6" /> <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" /> <path d="M2 9h20" />',
  'watch': '<path d="M12 10v2.2l1.6 1" /> <path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" /> <path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" /> <circle cx="12" cy="12" r="6" />',
  'scissors': '<circle cx="6" cy="6" r="3" /> <path d="M8.12 8.12 12 12" /> <path d="M20 4 8.12 15.88" /> <circle cx="6" cy="18" r="3" /> <path d="M14.8 14.8 20 20" />',
  'sparkles': '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" />',
  'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />',
  'piggy-bank': '<path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" /> <path d="M16 10h.01" /> <path d="M2 8v1a2 2 0 0 0 2 2h1" />',
  'landmark': '<path d="M10 18v-7" /> <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" /> <path d="M14 18v-7" /> <path d="M18 18v-7" /> <path d="M3 22h18" /> <path d="M6 18v-7" />',
  'banknote': '<rect width="20" height="12" x="2" y="6" rx="2" /> <circle cx="12" cy="12" r="2" /> <path d="M6 12h.01M18 12h.01" />',
  'coins': '<path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" /> <path d="M15 6h1v4" /> <path d="m6.134 14.768.866-.5 2 3.464" /> <circle cx="16" cy="8" r="6" />',
  'credit-card': '<rect width="20" height="14" x="2" y="5" rx="2" /> <line x1="2" x2="22" y1="10" y2="10" /> <path d="M6 14h2" />',
  'receipt': '<path d="M12 17V7" /> <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8" /> <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />',
  'euro': '<path d="M4 10h12" /> <path d="M4 14h9" /> <path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2" />',
  'briefcase': '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /> <rect width="20" height="14" x="2" y="6" rx="2" />',
  'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />',
  'file-text': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" />',
  'percent': '<line x1="19" x2="5" y1="5" y2="19" /> <circle cx="6.5" cy="6.5" r="2.5" /> <circle cx="17.5" cy="17.5" r="2.5" />',
  'hand-coins': '<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" /> <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" /> <path d="m2 16 6 6" /> <circle cx="16" cy="9" r="2.9" /> <circle cx="6" cy="5" r="3" />',
  'dog': '<path d="M11.25 16.25h1.5L12 17z" /> <path d="M16 14v.5" /> <path d="M4.42 11.247A13.2 13.2 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309" /> <path d="M8 14v.5" /> <path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.5 7.5 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />',
  'cat': '<path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5" /> <path d="M8 14v.5" /> <path d="M16 14v.5" /> <path d="M11.25 16.25h1.5L12 17z" />',
  'paw-print': '<circle cx="11" cy="4" r="2" /> <circle cx="18" cy="8" r="2" /> <circle cx="20" cy="16" r="2" /> <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z" />',
  'bird': '<path d="M16 7h.01" /> <path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" /> <path d="m20 7 2 .5-2 .5" /> <path d="M10 18v3" /> <path d="M14 17.75V21" /> <path d="M7 18a6 6 0 0 0 3.84-10.61" />',
  'smartphone': '<rect x="6" y="2" width="12" height="20" rx="2" ry="2" /> <path d="M12 18h.01" />',
  'laptop': '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" /> <path d="M20.054 15.987H3.946" />',
  'wifi': '<path d="M12 20h.01" /> <path d="M2 8.82a15 15 0 0 1 20 0" /> <path d="M5 12.859a10 10 0 0 1 14 0" /> <path d="M8.5 16.429a5 5 0 0 1 7 0" />',
  'globe': '<circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" />',
  'monitor': '<rect width="20" height="14" x="2" y="3" rx="2" /> <line x1="8" x2="16" y1="21" y2="21" /> <line x1="12" x2="12" y1="17" y2="21" />',
  'printer': '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /> <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" /> <rect x="6" y="14" width="12" height="8" rx="1" />',
  'headphones': '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />',
  'radio': '<path d="M16.247 7.761a6 6 0 0 1 0 8.478" /> <path d="M19.075 4.933a10 10 0 0 1 0 14.134" /> <path d="M4.925 19.067a10 10 0 0 1 0-14.134" /> <path d="M7.753 16.239a6 6 0 0 1 0-8.478" /> <circle cx="12" cy="12" r="2" />',
  'cloud': '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9" />',
  'package': '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /> <path d="M12 22V12" /> <polyline points="3.29 7 12 12 20.71 7" /> <path d="m7.5 4.27 9 5.15" />',
  'star': '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />',
  'heart': '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />',
  'tag': '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" /> <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />',
  'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />',
  'ellipsis': '<circle cx="12" cy="12" r="1" /> <circle cx="19" cy="12" r="1" /> <circle cx="5" cy="12" r="1" />',
  'cross': '<path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />',
};
const OLD_ICON_MAP = {
  '🏠': 'house',
  '💡': 'lightbulb',
  '💧': 'droplet',
  '🗑️': 'trash',
  '🧹': 'brush',
  '🔧': 'wrench',
  '🌳': 'trees',
  '🚿': 'shower-head',
  '🛒': 'shopping-cart',
  '🥖': 'croissant',
  '🍽️': 'utensils',
  '☕': 'coffee',
  '🍺': 'beer',
  '🛍️': 'shopping-bag',
  '🧴': 'spray-can',
  '💊': 'pill',
  '🏥': 'hospital',
  '👕': 'shirt',
  '👶': 'baby',
  '🧸': 'puzzle',
  '🏫': 'school',
  '🎒': 'backpack',
  '🚗': 'car',
  '⛽': 'fuel',
  '🚌': 'bus',
  '✈️': 'plane',
  '🎮': 'gamepad-2',
  '🎬': 'clapperboard',
  '🎵': 'audio-lines',
  '🏋️': 'dumbbell',
  '📚': 'book-open',
  '🎁': 'gift',
  '💇': 'scissors',
  '🐶': 'dog',
  '📱': 'smartphone',
  '🌐': 'globe',
  '🛡️': 'shield',
  '🏦': 'landmark',
  '🔌': 'plug',
  '❤️': 'heart',
  '⭐': 'star',
  '💰': 'piggy-bank',
  '📦': 'package',
  '🧾': 'receipt',
};
const ICONS = Object.keys(ICON_SVG);
const APP_VERSION = 'v22';
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const ACCOUNT_TYPES = { giro: 'Girokonto', tagesgeld: 'Tagesgeld', depot: 'Depot', bargeld: 'Bargeld' };
const METHOD_LABELS = { card: 'Karte', cash: 'Bar', transfer: 'Überweisung' };
const INCOME_COLOR = '#2E7D32';
const EXPENSE_COLOR = '#E53935';
const eur = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });

/** Attribute, damit Passwort-Manager dieses Feld nicht als Anmeldefeld behandeln. */
const LOCK = {
  autocomplete: 'off',
  'data-lpignore': 'true',
  'data-1p-ignore': 'true',
  'data-bwignore': 'true',
  'data-form-type': 'other',
};
const field = props => el('input', { ...LOCK, class: 'input', ...props });

// ---------- IDs und Datenformat ----------
// Beträge in Cent, Datum "JJJJ-MM-TT", Monat "JJJJ-MM".

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const isUid = id => typeof id === 'string' && (id.length >= 20 || id.startsWith('seed-'));

function seedData() {
  const defaults = [
    ['Lebensmittel', 'expense', '#66BB6A'],
    ['Wohnen', 'expense', '#42A5F5'],
    ['Verkehr', 'expense', '#FFA726'],
    ['Versicherungen', 'expense', '#78909C'],
    ['Freizeit', 'expense', '#AB47BC'],
    ['Sonstiges', 'expense', '#8D6E63'],
    ['Gehalt 1', 'income', '#26C6DA'],
    ['Gehalt 2', 'income', '#5C6BC0'],
  ];
  const out = {};
  TABLES.forEach(t => { out[t] = []; });
  out.categories = defaults.map(([name, kind, color], i) => ({ id: 'seed-' + (i + 1), name, kind, color, budget: null }));
  return out;
}

/** Bringt Daten auf das aktuelle Format. Fehlende Tabellen werden leer angelegt. */
function normalize(data, forceDirty) {
  const now = Date.now();
  const catMap = new Map();
  const out = {};
  TABLES.forEach(t => { out[t] = []; });

  for (const t of TABLES) {
    for (const r of (data[t] || [])) {
      const reassigned = !isUid(r.id);
      let id = r.id;
      if (reassigned) {
        const oldNum = Number(r.id);
        id = (t === 'categories' && oldNum >= 1 && oldNum <= 8) ? 'seed-' + oldNum : uid();
        if (t === 'categories') catMap.set(String(r.id), id);
      }
      out[t].push({
        ...r,
        ...(t === 'categories' && r.icon && OLD_ICON_MAP[r.icon] ? { icon: OLD_ICON_MAP[r.icon] } : {}),
        id,
        deleted: !!r.deleted,
        updatedAt: Number(r.updatedAt) || now,
        _dirty: !!forceDirty || reassigned || r._dirty === true,
      });
    }
  }
  for (const t of ['entries', 'recurring', 'rules']) {
    for (const r of out[t]) {
      if (catMap.has(String(r.categoryId))) r.categoryId = catMap.get(String(r.categoryId));
    }
  }
  return out;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalize(JSON.parse(raw), false);
  } catch (e) { /* Startdaten verwenden */ }
  return normalize(seedData(), true);
}

let state = loadState();

function loadStatements() {
  try { return JSON.parse(localStorage.getItem(STATEMENT_KEY)) || []; } catch (e) { return []; }
}
let statements = loadStatements();

function saveStatements() {
  try {
    localStorage.setItem(STATEMENT_KEY, JSON.stringify(statements));
  } catch (e) {
    alert('Der Speicher ist voll, der Kontoauszug konnte nicht archiviert werden.');
  }
}

const live = table => state[table].filter(r => !r.deleted);
const catById = id => live('categories').find(c => c.id === id);
const findRec = (table, id) => state[table].find(r => r.id === id);
const accountById = id => live('accounts').find(a => a.id === id);
const ymOf = e => e.ym || e.date.slice(0, 7);

function balanceOf(accountId, ym) {
  return live('balances').find(b => b.accountId === accountId && b.ym === ym) || null;
}

function saveLocal() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    alert('Die Daten konnten nicht gespeichert werden. Ist der Speicher des Browsers voll oder blockiert?');
  }
}

/** Nach jeder Änderung: lokal speichern, anzeigen, Synchronisation anstoßen. */
function persist() {
  saveLocal();
  render();
  scheduleSync();
}

function add(table, fields) {
  state[table].push({ id: uid(), ...fields, deleted: false, updatedAt: Date.now(), _dirty: true });
  persist();
}

function update(table, id, fields) {
  const rec = findRec(table, id);
  if (!rec) return;
  Object.assign(rec, fields, { updatedAt: Date.now(), _dirty: true });
  persist();
}

function remove(table, id) {
  const rec = findRec(table, id);
  if (!rec) return;
  rec.deleted = true;
  rec.updatedAt = Date.now();
  rec._dirty = true;
  persist();
}

function setBalance(accountId, ym, cents) {
  const ex = balanceOf(accountId, ym);
  if (ex) update('balances', ex.id, { amount: cents });
  else add('balances', { accountId, ym, amount: cents });
}

// ---------- Synchronisation ----------

let sync = loadSync();
let syncMsg = sync.url ? 'Nicht synchronisiert' : 'Keine Verbindung eingerichtet';
let syncTimer = null;
let syncing = false;

function loadSync() {
  try { return JSON.parse(localStorage.getItem(SYNC_KEY)) || {}; } catch (e) { return {}; }
}

function saveSync() {
  try { localStorage.setItem(SYNC_KEY, JSON.stringify(sync)); } catch (e) { /* ignorieren */ }
}

function setStatus(msg) {
  syncMsg = msg;
  const node = document.getElementById('sync-status');
  if (node) node.textContent = msg;
}

function scheduleSync() {
  if (!sync.url || !sync.token) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(runSync, 1500);
}

function payload(r) {
  const { _dirty, id, updatedAt, deleted, ...data } = r;
  return data;
}

function mergeIncoming(ch) {
  if (!TABLES.includes(ch.table)) return;
  const local = findRec(ch.table, ch.id);
  if (local) {
    if (local._dirty && local.updatedAt >= ch.updatedAt) return;
    const data = { ...ch.data };
    // Ein Gerät ohne Symbol darf ein vorhandenes Kategorie-Symbol nicht wieder entfernen
    if (ch.table === 'categories' && !data.icon && local.icon) delete data.icon;
    Object.assign(local, data, { updatedAt: ch.updatedAt, deleted: ch.deleted, _dirty: false });
  } else {
    state[ch.table].push({ ...ch.data, id: ch.id, updatedAt: ch.updatedAt, deleted: ch.deleted, _dirty: false });
  }
}

async function runSync() {
  if (!sync.url || !sync.token || syncing) return;
  if (!navigator.onLine) {
    setStatus('Offline. Die Synchronisation läuft, sobald wieder Verbindung besteht.');
    return;
  }
  syncing = true;
  setStatus('Synchronisiere …');
  try {
    const changes = [];
    for (const t of TABLES) {
      for (const r of state[t]) {
        if (r._dirty) changes.push({ table: t, id: r.id, data: payload(r), updatedAt: r.updatedAt, deleted: !!r.deleted });
      }
    }
    const res = await fetch(sync.url.replace(/\/+$/, '') + '/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + sync.token },
      body: JSON.stringify({ since: sync.seq || 0, changes }),
    });
    if (res.status === 401) throw new Error('Schlüssel falsch');
    if (!res.ok) throw new Error('Server antwortet mit ' + res.status);
    const body = await res.json();

    for (const c of changes) {
      const rec = findRec(c.table, c.id);
      if (rec && rec.updatedAt === c.updatedAt) rec._dirty = false;
    }
    body.changes.forEach(mergeIncoming);
    sync.seq = body.seq;
    saveSync();
    saveLocal();
    setStatus('Zuletzt synchronisiert: ' + new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }));
    if (body.changes.length > 0) render();
  } catch (e) {
    setStatus('Sync fehlgeschlagen: ' + e.message);
  } finally {
    syncing = false;
  }
}

// ---------- Zeit und Format ----------

const pad = n => String(n).padStart(2, '0');
const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const todayYm = () => todayIso().slice(0, 7);
const todayDay = () => Number(todayIso().slice(8, 10));
const daysIn = ym => {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m, 0).getDate();
};
const dateIn = (ym, day) => `${ym}-${pad(Math.min(day, daysIn(ym)))}`;
const money = cents => eur.format(cents / 100);
const centsToInput = c => (c / 100).toFixed(2).replace('.', ',');
const sum = list => list.reduce((s, x) => s + x.cents, 0);
const shortYm = ym => MONTHS[Number(ym.slice(5)) - 1].slice(0, 3) + ' ' + ym.slice(2, 4);

function addMonths(ym, delta) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

function monthsBetween(a, b) {
  const out = [];
  let ym = a;
  while (ym <= b) {
    out.push(ym);
    ym = addMonths(ym, 1);
  }
  return out;
}

let currentYm = todayYm();
let tab = 'overview';
let tipText = '';
let statsView = 'wealth';
let historyMode = 'all';
let suppressClick = false;

/** Euro-Eingabe in Cent, nur positive Beträge. „12,50“ und „12.50“ sind erlaubt. */
function parseCents(text) {
  const c = parseEuro(text);
  return c !== null && c > 0 ? c : 0;
}

/** Euro-Eingabe mit Vorzeichen. Leer ergibt null. */
function parseEuro(text) {
  let s = String(text).replace(/[€\s]/g, '');
  if (s === '') return null;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  const n = Number(s);
  return Number.isFinite(n) ? Math.round(n * 100) : null;
}

/** Alle Buchungen eines Monats. Fixkosten erscheinen zwischen Start- und Endmonat. */
/** Fällt eine Fixkosten-Buchung in diesen Monat? Ohne Rhythmus = monatlich. slot: Monat im Quartal (1-3) oder Monat im Jahr (1-12). */
function recurringDue(r, ym) {
  if (r.startYm > ym || (r.endYm && ym > r.endYm)) return false;
  const m = Number(ym.slice(5));
  if (r.interval === 'quarterly') return (m - 1) % 3 === ((r.slot || 1) - 1);
  if (r.interval === 'yearly') return m === (r.slot || 1);
  return true;
}

function rhythmLabel(r) {
  const day = `am ${r.day}.`;
  if (r.interval === 'quarterly') return `quartalsweise, ${r.slot || 1}. Monat im Quartal ${day}`;
  if (r.interval === 'yearly') return `jährlich im ${MONTHS[(r.slot || 1) - 1]} ${day}`;
  return `jeden Monat ${day}`;
}

function monthEntries(ym) {
  const today = todayIso();
  const tx = live('entries')
    .filter(e => ymOf(e) === ym)
    .map(e => ({ id: e.id, fixed: false, pending: false, overdue: false, kind: e.kind, amount: e.amount, categoryId: e.categoryId, note: e.note, date: e.date, method: e.method }));
  const fixed = live('recurring')
    .filter(r => recurringDue(r, ym))
    .map(r => {
      const act = r.actual && r.actual[ym];
      const date = dateIn(ym, r.day); // fester Termin: die Zeile springt beim Abhaken nicht
      return {
        id: r.id, fixed: true, kind: r.kind, ym,
        amount: act ? act.cents : r.amount, categoryId: r.categoryId, note: r.note, method: r.method,
        date,
        pending: !act,                  // noch nicht im Kontoauszug
        overdue: !act && date < today,  // fällig, aber noch nicht gebucht
      };
    });
  return [...tx, ...fixed].sort((a, b) => b.date.localeCompare(a.date));
}

/** Summen pro Kategorie. Erstattungen mindern die Ausgaben ihrer Kategorie. Umbuchungen zählen nicht. */
function segsOf(entries, kind) {
  const totals = new Map();
  entries
    .filter(e => e.kind === kind || (kind === 'expense' && e.kind === 'refund'))
    .forEach(e => {
      const v = e.kind === 'refund' ? -e.amount : e.amount;
      totals.set(e.categoryId, (totals.get(e.categoryId) || 0) + v);
    });
  return [...totals]
    .filter(([, cents]) => cents !== 0)
    .map(([id, cents]) => {
      const c = catById(id);
      return {
        id,
        name: c ? c.name : 'Ohne Kategorie',
        color: c ? c.color : '#9E9E9E',
        icon: c ? c.icon || null : null,
        cents,
        budget: c && c.budget ? c.budget : null,
      };
    })
    .sort((a, b) => b.cents - a.cents);
}

// ---------- Vermögen und Kredit ----------

/** Vermögen zum Monatsende: letzter bekannter Kontostand je Konto, abzüglich Restschuld. */
function cashAccount() { return live('accounts').find(x => x.type === 'bargeld') || null; }
function giroAccount() { return live('accounts').find(x => x.type === 'giro') || null; }
function defaultAccountId(method) {
  const acc = method === 'cash' ? cashAccount() : giroAccount();
  return acc ? acc.id : '';
}
/** Vorauswahl im Erfassungsdialog: Kartenzahlung zeigt zuerst das Konto „Gemeinschaft“. */
function methodAccountId(method) {
  if (method === 'card') {
    const g = live('accounts').find(a => /gemeinschaft/i.test(a.name));
    if (g) return g.id;
  }
  return defaultAccountId(method);
}
const accountOf = e => e.accountId || defaultAccountId(e.method);
const accountOfRec = r => r.accountId || defaultAccountId(r.method);
const daysSince = iso => Math.round((Date.parse(todayIso() + 'T00:00:00Z') - Date.parse(iso + 'T00:00:00Z')) / 86400000);
const deShort = iso => `${iso.slice(8, 10)}.${iso.slice(5, 7)}.${iso.slice(0, 4)}`;

/** Startpunkt für den Kontostand: letzter Auszug oder manuell gesetzter Stand. Alte Monatsstände dienen als Ersatz. */
function anchorOf(acc) {
  if (acc.anchorDate) return { date: acc.anchorDate, cents: acc.anchorCents || 0 };
  const b = live('balances').filter(x => x.accountId === acc.id).sort((x, y) => y.ym.localeCompare(x.ym))[0];
  return b ? { date: dateIn(b.ym, 31), cents: b.amount } : null;
}

/** Stand am Ende von upTo: Anker plus alle Buchungen danach. */
function derivedBalance(acc, upTo) {
  const anchor = anchorOf(acc);
  if (!anchor) return null;
  const from = anchor.date;
  let total = anchor.cents;
  if (upTo <= from) return total;
  const inRange = d => d > from && d <= upTo;
  for (const e of live('entries')) {
    if (!inRange(e.date)) continue;
    if (e.kind === 'transfer') {
      if (e.accountId === acc.id) total -= e.amount;
      if (e.toAccountId === acc.id) total += e.amount;
      continue;
    }
    if (accountOf(e) !== acc.id) continue;
    total += e.kind === 'income' || e.kind === 'refund' ? e.amount : -e.amount;
  }
  for (const r of live('recurring')) {
    if (accountOfRec(r) !== acc.id) continue;
    for (const ym of monthsBetween(from.slice(0, 7), upTo.slice(0, 7))) {
      if (!recurringDue(r, ym)) continue;
      const act = r.actual && r.actual[ym];
      const date = act ? act.date : dateIn(ym, r.day);
      if (!inRange(date)) continue;
      const cents = act ? act.cents : r.amount;
      total += r.kind === 'income' ? cents : -cents;
    }
  }
  return total;
}

/** Kontostand eines Kontos am Monatsende (oder heute, falls der Monat noch läuft). */
function accountBalanceAt(acc, ym) {
  const anchor = anchorOf(acc);
  if (!anchor) return null;
  const end = dateIn(ym, 31);
  if (end < anchor.date) {
    const b = live('balances').filter(x => x.accountId === acc.id && x.ym <= ym).sort((x, y) => y.ym.localeCompare(x.ym))[0];
    return b ? b.amount : null;
  }
  const today = todayIso();
  return derivedBalance(acc, end > today ? today : end);
}

function netWorth(ym) {
  let assets = 0;
  const missing = [];
  for (const a of live('accounts')) {
    const v = accountBalanceAt(a, ym);
    if (v === null) missing.push(a);
    else assets += v;
  }
  const l = live('loans')
    .filter(x => x.ym <= ym)
    .sort((x, y) => y.ym.localeCompare(x.ym))[0];
  const debt = l ? l.saldo : 0;
  return { assets, debt, net: assets - debt, missing };
}

/** Erinnerung, wenn ein Stand veraltet ist: Giro nach dem Auszug, Bargeld und Depots nach einem Monat. */
function staleAccount(a) {
  const anchor = anchorOf(a);
  return !anchor || daysSince(anchor.date) > (a.type === 'giro' ? 40 : 31);
}

function reminderNode() {
  const stale = live('accounts').filter(staleAccount);
  if (!stale.length) return null;
  const giro = stale.some(a => a.type === 'giro');
  return el('div', {
    class: 'banner',
    onclick: () => csvInput.click(),
  }, `Bitte Kontostände aktualisieren: ${stale.map(a => a.name).join(', ')}${giro ? ' (neuer Kontoauszug fällig)' : ''}. Tippen zum Importieren.`);
}

// ---------- DOM-Hilfen ----------

/** Erzeugt ein Element. Text wird immer als Text eingefügt, nicht als HTML. */
function el(tag, props, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'style') Object.assign(node.style, v);
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c === null || c === undefined || c === false) continue;
    node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return node;
}

/** Kreis mit Symbol: überall gleich groß. Ohne Symbol steht der Anfangsbuchstabe drin. */
/** Symbol als SVG aus dem Lucide-Satz (fest eingebaut, daher unbedenklich). */
function iconSvg(name) {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="ico-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_SVG[name]}</svg>`;
  return t.content.firstChild;
}

/** Kreis mit Symbol: überall gleich groß. Ohne Symbol steht der Anfangsbuchstabe drin. */
/** Kreis mit Symbol, sanft getönt in der Kategoriefarbe. Einheitlich groß. */
function iconDot(color, icon, fallbackName) {
  let glyph;
  if (icon && ICON_SVG[icon]) glyph = iconSvg(icon);
  else if (icon) glyph = el('span', { class: 'dot-glyph' }, icon);
  else glyph = el('span', { class: 'dot-glyph' }, fallbackName && fallbackName.trim() ? fallbackName.trim().charAt(0).toUpperCase() : '•');
  return el('span', { class: 'dot ico', style: { background: color + '26', color, boxShadow: `inset 0 0 0 1.5px ${color}aa` } }, glyph);
}

function dot(cat, color, label) {
  const bg = color || (cat ? cat.color : '#9E9E9E');
  return iconDot(bg, label || (cat && cat.icon), cat ? cat.name : '');
}

/** Monatskopf: Kalendersymbol öffnet die Monatsauswahl, Wischen links/rechts wechselt den Monat. */
function monthNav() {
  const [y, m] = currentYm.split('-').map(Number);
  const picker = el('input', {
    type: 'month', class: 'month-picker', value: currentYm, tabindex: '-1', 'aria-hidden': 'true',
    onchange: e => { if (e.target.value) { currentYm = e.target.value; tipText = ''; render(); } },
  });
  const openPicker = () => { try { picker.showPicker(); } catch (e) { picker.click(); } };
  const cal = svgEl('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
    svgEl('rect', { x: 3, y: 4, width: 18, height: 18, rx: 2 }),
    svgEl('line', { x1: 16, y1: 2, x2: 16, y2: 6 }),
    svgEl('line', { x1: 8, y1: 2, x2: 8, y2: 6 }),
    svgEl('line', { x1: 3, y1: 10, x2: 21, y2: 10 }));
  const nav = el('div', { class: 'monthnav' },
    el('strong', {}, `${MONTHS[m - 1]} ${y}`),
    el('button', { type: 'button', class: 'cal-btn', 'aria-label': 'Monat auswählen', onclick: openPicker }, cal),
    picker);
  let x0 = null;
  nav.addEventListener('pointerdown', e => { x0 = e.clientX; });
  nav.addEventListener('pointercancel', () => { x0 = null; });
  nav.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) shiftMonth(dx < 0 ? 1 : -1);
  });
  return nav;
}

function shiftMonth(delta) {
  currentYm = addMonths(currentYm, delta);
  tipText = '';
  render();
}

/** Nach rechts wischen zeigt „Löschen“; beim Loslassen fragt die App nach. */
function swipeable(row, onDelete, question) {
  const bg = el('div', { class: 'swipe-bg', 'aria-hidden': 'true' }, el('span', { class: 'swipe-txt' }, '🗑 Löschen'));
  const wrap = el('div', { class: 'swipe-wrap' }, bg, row);
  let x0 = null;
  let dx = 0;
  let moved = false;
  row.style.position = 'relative';
  row.style.touchAction = 'pan-y';
  row.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    x0 = e.clientX;
    dx = 0;
    moved = false;
    row.style.transition = 'none';
  });
  row.addEventListener('pointermove', e => {
    if (x0 === null) return;
    dx = Math.max(0, e.clientX - x0);
    if (dx > 8) moved = true;
    if (!moved) return;
    const shift = Math.min(dx, row.offsetWidth);
    row.style.transform = `translateX(${shift}px)`;
    bg.style.width = shift + 'px';
  });
  const end = () => {
    if (x0 === null) return;
    const confirmIt = moved && dx > row.offsetWidth * 0.35;
    x0 = null;
    row.style.transition = 'transform .2s ease';
    row.style.transform = '';
    bg.style.width = '0px';
    if (moved) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 300);
    }
    if (confirmIt && confirm(question)) onDelete();
  };
  row.addEventListener('pointerup', end);
  row.addEventListener('pointercancel', end);
  return wrap;
}

/** Zwei oder drei Knöpfe nebeneinander, einer ist aktiv. */
function segControl(options, value, onChange) {
  let current = value;
  const btns = options.map(([v, label]) => el('button', {
    type: 'button',
    class: 'seg-btn',
    onclick: () => {
      current = v;
      btns.forEach((b, i) => b.classList.toggle('on', options[i][0] === current));
      onChange(v);
    },
  }, label));
  btns.forEach((b, i) => b.classList.toggle('on', options[i][0] === current));
  return el('div', { class: 'seg' }, ...btns);
}


// ---------- Hilfen: Diagramme, Popups ----------

const monthLabel = ym => `${MONTHS[Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}`;

function svgEl(tag, attrs, ...children) {
  const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, String(v));
  for (const c of children) n.append(c);
  return n;
}

/** Donut aus Positionen mit cents und color. */
function donutSvg(items, total) {
  const R = 15.9155;
  let acc = 0;
  const parts = items.filter(i => i.cents > 0).map(i => {
    const pct = i.cents / total * 100;
    const c = svgEl('circle', {
      cx: 21, cy: 21, r: R, fill: 'none', stroke: i.color, 'stroke-width': 6,
      'stroke-dasharray': `${pct} ${100 - pct}`, 'stroke-dashoffset': 25 - acc,
    });
    acc += pct;
    return c;
  });
  return svgEl('svg', { viewBox: '0 0 42 42', class: 'donut' },
    svgEl('circle', { cx: 21, cy: 21, r: R, fill: 'none', stroke: 'var(--line)', 'stroke-width': 6 }),
    ...parts);
}

/** Popup mit Donut und Liste. items: { label, cents, color, onClick? } */
function showBreakdown(title, items) {
  const total = sum(items);
  const dlg = el('dialog', { class: 'sheet wide sheet-scroll' },
    el('h2', {}, title),
    el('div', { class: 'big-small' }, money(total)),
    total > 0 ? donutSvg(items, total) : el('p', { class: 'muted' }, 'Keine Buchungen in diesem Monat.'),
    el('div', { class: 'breakdown' }, ...items.filter(i => i.cents > 0).map(i => el('button', {
      type: 'button', class: 'brow',
      onclick: () => { if (i.onClick) { dlg.close(); i.onClick(); } },
    },
      el('span', { class: 'dot', style: { background: i.color } }),
      el('span', { class: 'grow brow-label' }, i.label),
      el('span', { class: 'muted small' }, Math.round(i.cents / total * 100) + ' %'),
      el('strong', {}, money(i.cents))))),
    el('div', { class: 'actions' },
      el('button', { type: 'button', onclick: () => dlg.close() }, 'Schließen')));
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  showDialog(dlg);
}

/** Einnahmen oder Ausgaben aufgeschlüsselt nach Kategorie. */
function openBreakdown(kind, segs, label) {
  showBreakdown(`${label} · ${monthLabel(currentYm)}`, segs.map((s, i) => ({
    label: s.name, cents: s.cents, color: s.color,
    onClick: () => openPostings(kind, s.id, s.name, s.color),
  })));
}

/** Welche Posten bilden die Summe einer Kategorie? */
function openPostings(kind, catId, name, color) {
  const groups = new Map();
  for (const e of monthEntries(currentYm)) {
    if (!(e.kind === kind || (kind === 'expense' && e.kind === 'refund')) || e.categoryId !== catId) continue;
    const key = (e.note || (e.fixed ? 'Fixkosten' : 'ohne Notiz')).slice(0, 60);
    groups.set(key, (groups.get(key) || 0) + (e.kind === 'refund' ? -e.amount : e.amount));
  }
  const items = [...groups].map(([label, cents], i) => ({
    label, cents, color: i === 0 ? color : COLORS[(i * 3) % COLORS.length],
  })).sort((x, y) => y.cents - x.cents);
  showBreakdown(`${name} · ${monthLabel(currentYm)}`, items);
}


/** Liniendiagramm über mehrere Monate mit Skala. series: { name, color, main?, values[] (Cent oder null) } */
function lineChart(months, series) {
  const W = 320, H = 180, PL = 44, PR = 6, PT = 10, PB = 22;
  const vals = series.flatMap(s => s.values.filter(v => v !== null));
  if (!vals.length) return el('p', { class: 'muted' }, 'Noch keine Kontostände erfasst.');
  const lo = Math.min(0, ...vals);
  let hi = Math.max(0, ...vals);
  if (hi === lo) hi = lo + 1;
  const x = i => PL + (months.length === 1 ? (W - PL - PR) / 2 : i * (W - PL - PR) / (months.length - 1));
  const y = v => PT + (1 - (v - lo) / (hi - lo)) * (H - PT - PB);
  const axis = cents => {
    const e = cents / 100;
    const abs = Math.abs(e);
    const s = abs >= 1000 ? (abs / 1000).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + 'k' : Math.round(abs).toLocaleString('de-DE');
    return (e < 0 ? '−' : '') + s;
  };
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, class: 'linechart' });
  for (const t of [hi, (hi + lo) / 2, lo]) {
    svg.append(svgEl('line', { x1: PL, x2: W - PR, y1: y(t), y2: y(t), class: 'lc-grid' }));
    svg.append(svgEl('text', { x: PL - 4, y: y(t) + 3, 'text-anchor': 'end', class: 'lc-label' }, axis(t)));
  }
  svg.append(svgEl('line', { x1: PL, x2: W - PR, y1: y(0), y2: y(0), class: 'lc-zero' }));
  for (const s of series) {
    let d = '';
    s.values.forEach((v, i) => {
      if (v === null) return;
      d += (d ? ' L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1);
    });
    if (d) svg.append(svgEl('path', {
      d, fill: 'none', stroke: s.color, 'stroke-width': s.main ? 3 : 2,
      'stroke-linejoin': 'round', 'stroke-linecap': 'round',
    }));
  }
  const last = months.length - 1;
  [[0, 'start'], [Math.floor(last / 2), 'middle'], [last, 'end']].forEach(([i, anchor]) => {
    svg.append(svgEl('text', { x: x(i), y: H - 6, 'text-anchor': anchor, class: 'lc-label' }, shortYm(months[i])));
  });
  return svg;
}

function seriesLegend(series) {
  return el('div', { class: 'breakdown' }, ...series.map(s => {
    const last = [...s.values].reverse().find(v => v !== null);
    return el('div', { class: 'brow' },
      el('span', { class: 'dot', style: { background: s.color } }),
      el('span', { class: 'grow brow-label' }, s.name),
      el('strong', {}, last === undefined ? '–' : money(last)));
  }));
}

function dayLabel(date) {
  return new Date(date + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
}

/** Summe mit Vorzeichen: Einnahmen +, Ausgaben −, Umbuchungen 0. */
function sumSigned(list) {
  return list.reduce((s, e) => s + (e.kind === 'income' || e.kind === 'refund' ? e.amount : e.kind === 'transfer' ? 0 : -e.amount), 0);
}

function dayHead(label, signed) {
  return el('div', { class: 'day-head' },
    el('span', {}, label),
    el('span', { class: signed >= 0 ? 'pos' : 'neg' }, (signed >= 0 ? '+' : '−') + money(Math.abs(signed))));
}

// ---------- Übersicht ----------

/** Fortschrittsring für den Anteil der Ausgaben an den Einnahmen. */
function ringNode(pct, ok) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(pct, 100)) / 100;
  return svgEl('svg', { viewBox: '0 0 64 64', class: 'ring' },
    svgEl('circle', { cx: 32, cy: 32, r, fill: 'none', stroke: 'rgba(148,163,184,.25)', 'stroke-width': 6 }),
    svgEl('circle', { cx: 32, cy: 32, r, fill: 'none', style: `stroke: ${ok ? '#10B981' : '#F87171'}`, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': `${c * p} ${c}`, transform: 'rotate(-90 32 32)' }));
}

function viewOverview() {
  const entries = monthEntries(currentYm);
  const inc = segsOf(entries, 'income');
  const exp = segsOf(entries, 'expense');
  const incT = sum(inc);
  const expT = sum(exp);
  const rest = incT - expT;
  const max = Math.max(incT, expT, 1);
  const topCat = exp.length ? Math.max(1, ...exp.map(s => s.cents)) : 1;
  // Offene Fixkosten zählen in den Summen mit und erscheinen pro Kategorie
  const pendingExp = entries.filter(e => e.kind === 'expense' && e.pending);
  const openByCat = new Map();
  for (const e of pendingExp) {
    const o = openByCat.get(e.categoryId) || { cents: 0, overdue: false };
    o.cents += e.amount;
    o.overdue = o.overdue || e.overdue;
    openByCat.set(e.categoryId, o);
  }
  const pct = incT > 0 ? Math.round(expT / incT * 100) : 0;
  const cls = rest >= 0 ? 'pos' : 'neg';

  return el('div', {},
    monthNav(),
    el('div', { class: 'card summary' },
      el('div', { class: 'sum-grid' },
        el('div', { class: 'sum-left' },
          el('div', { class: 'sum-row tap', onclick: () => openBreakdown('expense', inc, 'Einnahmen') },
            el('span', { class: 'lbl' }, 'Einnahmen'), el('strong', { class: 'pos' }, money(incT))),
          el('div', { class: 'gbar' }, el('div', { class: 'gbar-in', style: { width: (incT / max * 100) + '%' } })),
          el('div', { class: 'sum-row tap', onclick: () => openBreakdown('expense', exp, 'Ausgaben') },
            el('span', { class: 'lbl' }, 'Ausgaben'), el('strong', { class: 'neg' }, money(expT))),
          el('div', { class: 'gbar' }, el('div', { class: 'gbar-out', style: { width: (expT / max * 100) + '%' } })),
          el('div', { class: 'rest-pill ' + cls }, `Übrig: ${money(rest)}`)),
        el('div', { class: 'rest-ring ' + cls },
          el('div', { class: 'ring-stack' }, ringNode(pct, rest >= 0), el('div', { class: 'ring-txt' }, incT ? `${pct} %` : '–')),
          el('div', { class: 'ring-cap' }, 'der Einnahmen verbraucht')))),
    ...exp.map(s => catRow(s, topCat, () => openPostings('expense', s.id, s.name, s.color), openByCat.get(s.id))),
    exp.length ? null : el('p', { class: 'muted' }, 'Noch keine Ausgaben in diesem Monat.'));
}

function bar(segs, max) {
  const total = sum(segs);
  const track = el('div', { class: 'bar' });
  if (total > 0) {
    const inner = el('div', { class: 'bar-inner', style: { width: (total / max * 100) + '%' } });
    segs.forEach(s => inner.append(el('div', {
      title: `${s.name}: ${money(s.cents)}`,
      style: { flexGrow: String(s.cents), background: s.color },
      onclick: () => {
        tipText = `${s.name}: ${money(s.cents)}`;
        render();
      },
    })));
    track.append(inner);
  }
  return track;
}

function legend(title, segs) {
  if (!segs.length) return null;
  return el('div', { class: 'legend' },
    el('div', { class: 'label' }, title),
    ...segs.map(s => el('div', { class: 'legend-row' },
      el('span', { class: 'dot', style: { background: s.color } }),
      el('span', { class: 'grow' }, s.name),
      el('span', {}, money(s.cents)))));
}

function catRow(seg, total, onTap, open) {
  const pct = total ? (seg.cents / total) * 100 : 0;
  let progressPct = pct;
  let budgetLine = null;
  let over = false;
  if (seg.budget) {
    progressPct = seg.cents / seg.budget * 100;
    over = seg.cents > seg.budget;
    budgetLine = el('div', { class: over ? 'small neg' : 'muted small' },
      `${money(seg.cents)} von ${money(seg.budget)}` + (over ? ' · überschritten' : ''));
  }
  const openLine = open
    ? el('div', { class: open.overdue ? 'small neg' : 'small muted' },
      `noch offen: ${money(open.cents)}` + (open.overdue ? ' · überfällig' : ''))
    : null;
  return el('div', { class: 'cat tap', onclick: onTap },
    iconDot(seg.color, seg.icon, seg.name),
    el('div', { class: 'grow' },
      el('div', { class: 'between' }, el('span', {}, seg.name), el('span', {}, money(seg.cents))),
      el('div', { class: 'progress' }, el('div', {
        style: { width: Math.max(0, Math.min(progressPct, 100)) + '%', background: over ? 'var(--danger)' : seg.color },
      })),
      budgetLine,
      openLine));
}

// ---------- Verlauf ----------

function viewHistory() {
  const q = field({ type: 'search', placeholder: 'Suchen' });
  const catSel = el('select', { class: 'input' },
    el('option', { value: '' }, 'Alle Kategorien'),
    ...live('categories').map(c => el('option', { value: c.id }, c.name)));
  const list = el('div', {});
  const modeBox = segControl([['all', 'Alles'], ['fixed', 'Fixkosten'], ['expense', 'Ausgaben'], ['income', 'Einnahmen']],
    historyMode, v => { historyMode = v; draw(); });

  const monthAll = monthEntries(currentYm);
  const monthSum = el('div', { class: 'month-sum' },
    `Ausgaben: −${money(sum(segsOf(monthAll, 'expense')))} · Einnahmen: +${money(sum(segsOf(monthAll, 'income')))}`);
  const dupN = findDuplicatePairs().length;
  const banner = dupN
    ? el('button', { type: 'button', class: 'dup-banner', onclick: openDuplicateReview },
      `✨ ${dupN} doppelte ${dupN === 1 ? 'Buchung' : 'Buchungen'} gefunden`,
      el('span', { class: 'grow' }), 'Ansehen →')
    : null;

  function draw() {
    const term = q.value.trim().toLowerCase();
    const catId = catSel.value;
    const entries = monthEntries(currentYm).filter(e => {
      if (historyMode === 'fixed' && !e.fixed) return false;
      if (historyMode === 'expense' && e.kind !== 'expense' && e.kind !== 'refund') return false;
      if (historyMode === 'income' && e.kind !== 'income') return false;
      if (catId && e.categoryId !== catId) return false;
      if (!term) return true;
      const c = catById(e.categoryId);
      return (e.note || '').toLowerCase().includes(term) || (c && c.name.toLowerCase().includes(term));
    });
    // Alles in einer Liste nach Datum, Fixkosten am eingestellten Tag
    const byDay = new Map();
    for (const e of entries) {
      if (!byDay.has(e.date)) byDay.set(e.date, []);
      byDay.get(e.date).push(e);
    }
    const children = [];
    for (const [date, group] of byDay) {
      children.push(el('section', { class: 'day-card' },
        dayHead(dayLabel(date), sumSigned(group)),
        ...group.map(e => entryRow(e, true))));
    }
    if (!entries.length) children.push(el('p', { class: 'muted' }, 'Keine Einträge gefunden.'));
    list.replaceChildren(...children);
  }
  q.addEventListener('input', draw);
  catSel.addEventListener('change', draw);
  draw();

  return el('div', {},
    el('div', { class: 'hist-top' },
    monthNav(),
    monthSum,
    el('button', { type: 'button', class: 'import-btn', onclick: () => csvInput.click() },
      svgEl('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'imp-ico', 'aria-hidden': 'true' },
        svgEl('path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }),
        svgEl('polyline', { points: '17 8 12 3 7 8' }),
        svgEl('line', { x1: 12, y1: 3, x2: 12, y2: 15 })),
      el('span', {}, 'Kontoauszug importieren')),
    el('div', { class: 'pills' }, modeBox),
    el('div', { class: 'filters' }, q, catSel),
    banner),
    list);
}

function entryRow(e, dense) {
  const cat = catById(e.categoryId);
  const isTransfer = e.kind === 'transfer';
  const isRefund = e.kind === 'refund';
  const inc = e.kind === 'income' || isRefund;
  const table = e.fixed ? 'recurring' : 'entries';
  const catName = cat ? cat.name : 'Ohne Kategorie';
  const title = isTransfer ? 'Umbuchung' : (isRefund ? 'Erstattung' : (e.note || catName));
  const parts = [];
  if (isRefund) parts.push(catName + (e.note ? ` · ${e.note}` : ''));
  else if (!isTransfer && e.note && cat) parts.push(catName);
  if (e.fixed) parts.push(e.pending ? (e.overdue ? 'überfällig' : 'erwartet') : 'Fixkosten');
  if (!dense) { const [, m, d] = e.date.split('-'); parts.push(`${d}.${m}.`); }
  const sign = isTransfer ? '⇄ ' : (inc ? '+' : '−');
  const cls = isTransfer ? 'muted' : (inc ? 'pos' : 'neg');

  // Fixkosten: Haken „gebucht“ setzen oder zurücknehmen
  const bookBtn = e.fixed ? el('button', {
    type: 'button',
    class: 'book-btn' + (e.pending ? '' : ' on'),
    'aria-label': e.pending ? 'Als gebucht markieren' : 'Buchung zurücknehmen',
    title: e.pending ? 'Als gebucht markieren' : 'Buchung zurücknehmen',
    onclick: ev => {
      ev.stopPropagation();
      const rec = findRec('recurring', e.id);
      if (!rec) return;
      if (e.pending) {
        rec.actual = { ...(rec.actual || {}), [e.ym]: { cents: rec.amount, date: todayIso(), key: 'manuell-' + rec.id + '-' + e.ym } };
        update('recurring', rec.id, { actual: rec.actual });
      } else {
        const act = { ...(rec.actual || {}) };
        delete act[e.ym];
        update('recurring', rec.id, { actual: act });
      }
    },
  }, '✓') : null;

  const row = el('div', { class: 'row entry' + (e.pending ? ' pending' : '') },
    isTransfer ? dot(null, '#9E9E9E', '⇄') : dot(cat),
    el('div', { class: 'grow' },
      el('div', { class: 'row-title' }, title),
      el('div', { class: 'muted small' + (e.overdue ? ' overdue' : '') }, parts.join(' · '))),
    bookBtn,
    el('div', { class: 'amt ' + cls }, sign + money(e.amount)));
  row.addEventListener('click', () => {
    if (suppressClick) return;
    const rec = findRec(table, e.id);
    if (rec) openEntryDialog({ table, rec });
  });
  return swipeable(row, () => remove(table, e.id),
    e.fixed ? 'Diese Fixkosten dauerhaft entfernen?' : 'Eintrag löschen?');
}

function viewFixed() {
  return el('div', {},
    el('h2', {}, 'Fixe Buchungen'),
    el('p', { class: 'muted small' },
      'Erscheinen automatisch, monatlich, quartalsweise oder jährlich, am eingestellten Tag. Tippen zum Bearbeiten, nach rechts wischen zum Löschen. „Letzter Monat“ beendet ein Abo, ohne alte Monate zu löschen.'),
    el('button', { class: 'primary wide', onclick: () => openEntryDialog(null, true) }, 'Neue Fixkosten'),
    live('recurring').length ? null : el('p', {}, 'Noch keine Fixkosten angelegt.'),
    ...live('recurring').map(r => {
      const cat = catById(r.categoryId);
      const [y, m] = r.startYm.split('-');
      const inc = r.kind === 'income';
      let period = `ab ${m}/${y}`;
      if (r.endYm) {
        const [ey, em] = r.endYm.split('-');
        period += ` bis ${em}/${ey}`;
      }
      const node = el('div', { class: 'row compact tap' },
        dot(cat),
        el('div', { class: 'grow' },
          el('div', { class: 'row-title' }, cat ? cat.name : 'Ohne Kategorie'),
          el('div', { class: 'muted small' },
            `${inc ? 'Einnahme' : 'Ausgabe'} · ${rhythmLabel(r)} · am ${r.day}. · ${period}` + (r.note ? ` · ${r.note}` : ''))),
        el('div', { class: inc ? 'pos' : 'neg' }, (inc ? '+' : '−') + money(r.amount)));
      node.addEventListener('click', () => {
        if (!suppressClick) openEntryDialog({ table: 'recurring', rec: r });
      });
      return swipeable(node, () => remove('recurring', r.id), 'Diese Fixkosten dauerhaft entfernen?');
    }));
}

// ---------- Konten ----------

function viewAccounts() {
  const accounts = live('accounts');
  return el('div', {},
    el('h2', {}, 'Konten'),
    el('p', { class: 'muted small' }, 'Der Stand kommt aus dem letzten Kontoauszug und verändert sich mit jeder Buchung. Bargeld und Depots setzt du einmal von Hand.'),
    accounts.length ? accounts.map(accountCard) : el('p', {}, 'Noch keine Konten angelegt.'),
    el('div', { class: 'row-buttons' },
      el('button', { onclick: openAccountDialog }, 'Konto hinzufügen'),
      el('button', { onclick: openTransferDialog }, 'Umbuchung / Abheben'),
      el('button', { onclick: () => csvInput.click() }, 'Kontoauszug importieren')),
    netWorthCard(),
    loanSection(),
    statementsSection());
}

function accountCard(a) {
  const anchor = anchorOf(a);
  const now = derivedBalance(a, todayIso());
  const src = !anchor
    ? 'noch kein Stand'
    : (a.anchorDate ? `${a.type === 'giro' ? 'Auszug' : 'Stand'} vom ${deShort(anchor.date)}` : `Monatsstand ${deShort(anchor.date)}`);
  return el('div', { class: 'card acc' },
    el('div', { class: 'between' },
      el('div', {},
        el('div', { class: 'row-title' }, a.name),
        el('div', { class: 'muted small' }, ACCOUNT_TYPES[a.type] + (a.iban ? ' · ····' + a.iban.slice(-4) : ''))),
      el('div', { class: 'acc-amount ' + (now !== null && now < 0 ? 'neg' : '') }, now === null ? '–' : money(now))),
    el('div', { class: 'muted small' }, src + (staleAccount(a) ? ' · bitte aktualisieren' : '')),
    el('div', { class: 'row-buttons' },
      a.type === 'giro' ? null : el('button', { onclick: () => openSetBalanceDialog(a) }, 'Stand setzen'),
      el('button', {
        onclick: () => {
          if (confirm(`„${a.name}“ löschen? Die Buchungen bleiben erhalten.`)) remove('accounts', a.id);
        },
      }, 'Löschen')));
}

function openSetBalanceDialog(acc) {
  const amountInput = field({ type: 'text', inputmode: 'decimal', placeholder: '0,00', value: '' });
  const dateInput = field({ type: 'date', value: todayIso() });
  const saveBtn = el('button', { type: 'button', class: 'primary' }, 'Speichern');
  const validate = () => { saveBtn.disabled = parseEuro(amountInput.value) === null; };
  amountInput.addEventListener('input', validate);
  saveBtn.addEventListener('click', () => {
    const cents = parseEuro(amountInput.value);
    dlg.close();
    update('accounts', acc.id, { anchorDate: dateInput.value || todayIso(), anchorCents: cents });
  });
  const dlg = el('dialog', { class: 'sheet' },
    el('h2', {}, `Stand: ${acc.name}`),
    el('p', { class: 'muted small' }, 'Gib den aktuellen Kontostand ein. Buchungen nach diesem Datum werden danach automatisch verrechnet.'),
    el('div', { class: 'label' }, 'Kontostand in €'), amountInput,
    el('div', { class: 'label' }, 'Stand vom'), dateInput,
    el('div', { class: 'actions' },
      el('button', { type: 'button', onclick: () => dlg.close() }, 'Abbrechen'),
      saveBtn));
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  validate();
  showDialog(dlg);
  amountInput.focus();
}

function openTransferDialog() {
  const accounts = live('accounts');
  const fromSel = el('select', { class: 'input', ...LOCK }, ...accounts.map(x => el('option', { value: x.id }, x.name)));
  const toSel = el('select', { class: 'input', ...LOCK }, ...accounts.map(x => el('option', { value: x.id }, x.name)));
  const giro = giroAccount(), cash = cashAccount();
  if (giro && cash) { fromSel.value = giro.id; toSel.value = cash.id; }
  const amountInput = field({ type: 'text', inputmode: 'decimal', placeholder: '0,00', value: '' });
  const dateInput = field({ type: 'date', value: todayIso() });
  const noteInput = field({ type: 'text', placeholder: 'z. B. Geld abheben', value: '' });
  const saveBtn = el('button', { type: 'button', class: 'primary' }, 'Speichern');
  const validate = () => {
    saveBtn.disabled = !(parseEuro(amountInput.value) > 0) || fromSel.value === toSel.value || accounts.length < 2;
  };
  amountInput.addEventListener('input', validate);
  fromSel.addEventListener('change', validate);
  toSel.addEventListener('change', validate);
  saveBtn.addEventListener('click', () => {
    dlg.close();
    add('entries', {
      kind: 'transfer', amount: parseEuro(amountInput.value), categoryId: null,
      accountId: fromSel.value, toAccountId: toSel.value, method: 'transfer',
      date: dateInput.value || todayIso(), note: noteInput.value.trim() || 'Umbuchung',
    });
  });
  const dlg = el('dialog', { class: 'sheet' },
    el('h2', {}, 'Umbuchung'),
    el('p', { class: 'muted small' }, 'Zum Beispiel Geld vom Girokonto abheben oder Bargeld einzahlen.'),
    el('div', { class: 'label' }, 'Von'), fromSel,
    el('div', { class: 'label' }, 'Nach'), toSel,
    el('div', { class: 'label' }, 'Betrag in €'), amountInput,
    el('div', { class: 'label' }, 'Datum'), dateInput,
    el('div', { class: 'label' }, 'Notiz'), noteInput,
    el('div', { class: 'actions' },
      el('button', { type: 'button', onclick: () => dlg.close() }, 'Abbrechen'),
      saveBtn));
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  validate();
  showDialog(dlg);
  amountInput.focus();
}

function netWorthCard() {
  const nw = netWorth(currentYm);
  return el('div', {},
    el('h3', {}, 'Vermögen'),
    el('div', { class: 'card' },
      el('div', { class: 'bar-label' }, el('span', {}, 'Konten und Depots'), el('strong', {}, money(nw.assets))),
      el('div', { class: 'bar-label' }, el('span', {}, 'Restschuld Kredit'), el('strong', {}, '− ' + money(nw.debt))),
      el('div', { class: 'rest ' + (nw.net >= 0 ? 'pos' : 'neg') }, `Netto: ${money(nw.net)}`),
      nw.missing.length
        ? el('div', { class: 'muted small' }, 'Fehlt noch für diesen Monat: ' + nw.missing.map(a => a.name).join(', '))
        : null));
}

function loanSection() {
  const loans = live('loans').slice().sort((a, b) => b.ym.localeCompare(a.ym));
  if (!loans.length) {
    return el('div', {},
      el('h3', {}, 'Immobilienkredit'),
      el('p', { class: 'muted small' },
        'Noch keine Kreditdaten. Sie kommen automatisch aus dem Kontoauszug, sobald dort eine Rate mit Tilgung und Zinsen steht.'));
  }

  const last = loans[0];
  const monthly = last.zins / (last.saldo + last.tilg);
  const annual = (monthly * 12 * 100).toFixed(2).replace('.', ',');

  const proj = [];
  let s = last.saldo;
  let ym = last.ym;
  for (let n = 1; n <= 600 && s > 0; n++) {
    ym = addMonths(ym, 1);
    const z = Math.round(s * monthly);
    const t = last.rate - z;
    if (t <= 0) break;
    const t2 = Math.min(t, s);
    s -= t2;
    proj.push({ ym, z, t: t2, s });
  }
  const end = proj.length ? proj[proj.length - 1].ym : null;

  return el('div', {},
    el('h3', {}, 'Immobilienkredit'),
    el('div', { class: 'card' },
      el('div', { class: 'bar-label' }, el('span', {}, 'Restschuld'), el('strong', {}, money(last.saldo))),
      el('div', { class: 'bar-label' }, el('span', {}, 'Monatliche Rate'), el('strong', {}, money(last.rate))),
      el('div', { class: 'muted small' }, `Zinssatz ca. ${annual} % pro Jahr (aus den Buchungen berechnet)`),
      end ? el('div', { class: 'muted small' }, `Bei gleicher Rate ca. ${proj.length} Monate, Ende ca. ${shortYm(end)}. Sondertilgungen sind nicht berücksichtigt.`) : null),
    el('h3', {}, 'Vorschau nächste 6 Monate'),
    tableNode(['Monat', 'Zinsen', 'Tilgung', 'Restschuld'],
      proj.slice(0, 6).map(p => [shortYm(p.ym), money(p.z), money(p.t), money(p.s)])),
    el('h3', {}, 'Bisherige Raten'),
    tableNode(['Monat', 'Rate', 'Zinsen', 'Tilgung', 'Restschuld'],
      loans.slice(0, 12).map(l => [shortYm(l.ym), money(l.rate), money(l.zins), money(l.tilg), money(l.saldo)])));
}

function tableNode(headers, rows) {
  return el('table', { class: 'tbl' },
    el('thead', {}, el('tr', {}, ...headers.map(h => el('th', {}, h)))),
    el('tbody', {}, ...rows.map(r => el('tr', {}, ...r.map(c => el('td', {}, c))))));
}

function statementsSection() {
  return el('div', {},
    el('h3', {}, 'Kontoauszüge'),
    el('p', { class: 'muted small' }, 'Alle importierten Auszüge bleiben hier gespeichert, auch über mehrere Jahre. Sie liegen nur auf diesem Gerät.'),
    statements.length ? null : el('p', {}, 'Noch keine Auszüge importiert.'),
    ...statements.map(st => el('div', { class: 'row compact' },
      el('div', { class: 'grow' },
        el('div', { class: 'row-title' }, st.name),
        el('div', { class: 'muted small' },
          `${st.periodYm ? shortYm(st.periodYm) : ''} · ${st.count} neue Buchungen · importiert ${new Date(st.savedAt).toLocaleDateString('de-DE')}`)),
      el('button', {
        class: 'icon', 'aria-label': 'Anzeigen',
        onclick: () => showStatement(st),
      }, '👁'),
      el('button', {
        class: 'icon trash', 'aria-label': 'Auszug löschen',
        onclick: () => {
          if (!confirm('Diesen Kontoauszug aus dem Archiv löschen? Die Buchungen bleiben erhalten.')) return;
          statements = statements.filter(x => x.id !== st.id);
          saveStatements();
          render();
        },
      }, '🗑'))));
}

function showStatement(st) {
  const dlg = el('dialog', { class: 'sheet wide' },
    el('h2', {}, st.name),
    el('pre', { class: 'raw' }, st.raw),
    el('div', { class: 'actions' }, el('button', { type: 'button', onclick: () => dlg.close() }, 'Schließen')));
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  showDialog(dlg);
}

function openAccountDialog() {
  let type = 'giro';
  const nameInput = field({ type: 'text', placeholder: 'Name, z. B. DKB Girokonto', value: '' });
  const ibanInput = field({ type: 'text', placeholder: 'IBAN (optional, für Umbuchungen)', value: '' });
  const typeSel = el('select', { class: 'input' },
    ...Object.entries(ACCOUNT_TYPES).map(([v, label]) => el('option', { value: v }, label)));
  const saveBtn = el('button', { type: 'button', class: 'primary' }, 'Speichern');
  const validate = () => { saveBtn.disabled = nameInput.value.trim() === ''; };
  nameInput.addEventListener('input', validate);
  saveBtn.addEventListener('click', () => {
    const fields = { name: nameInput.value.trim(), type: typeSel.value, iban: ibanInput.value.replace(/\s/g, '') };
    dlg.close();
    add('accounts', fields);
  });
  const dlg = el('dialog', { class: 'sheet' },
    el('h2', {}, 'Neues Konto'),
    el('div', { class: 'label' }, 'Name'), nameInput,
    el('div', { class: 'label' }, 'Art'), typeSel,
    el('div', { class: 'label' }, 'IBAN'), ibanInput,
    el('div', { class: 'actions' },
      el('button', { type: 'button', onclick: () => dlg.close() }, 'Abbrechen'),
      saveBtn));
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  validate();
  showDialog(dlg);
  nameInput.focus();
}

// ---------- Auswertung ----------

/** Erster Monat mit Buchungen oder Fixkosten. */
function firstDataYm() {
  const yms = [
    ...live('entries').map(e => ymOf(e)),
    ...live('recurring').map(r => r.startYm),
  ].filter(Boolean).sort();
  return yms[0] || null;
}

function viewStats() {
  const from = addMonths(currentYm, -11);
  const first = firstDataYm();
  // Monatsansicht beginnt beim ersten Monat mit Daten, höchstens 12 Monate zurück
  const monthStart = first && first > from ? (first > currentYm ? currentYm : first) : from;
  const months = statsView === 'month' ? monthsBetween(monthStart, currentYm) : monthsBetween(from, currentYm);
  const body = statsView === 'wealth' ? statsWealth(months)
    : statsView === 'month' ? statsMonth(months)
    : statsView === 'cat' ? statsCategories()
    : statsLoan(months);
  return el('div', {},
    monthNav(),
    segControl([['wealth', 'Vermögen'], ['month', 'Monat'], ['cat', 'Kategorien'], ['loan', 'Kredit']], statsView, v => {
      statsView = v;
      render();
    }),
    body);
}

function statsWealth(months) {
  const nw = netWorth(currentYm);
  const accounts = live('accounts');
  const netSeries = { name: 'Netto-Vermögen', color: '#26A69A', main: true, values: months.map(ym => netWorth(ym).net) };
  const accSeries = accounts.map((a, i) => ({
    name: a.name,
    color: ACCOUNT_COLORS[i % ACCOUNT_COLORS.length],
    values: months.map(ym => accountBalanceAt(a, ym)),
  }));
  const totalSeries = { name: 'Summe Konten und Bargeld', color: '#FFB300', main: true, values: months.map(ym => netWorth(ym).assets) };
  return el('div', {},
    el('div', { class: 'card' },
      el('div', { class: 'big-small' }, money(nw.net)),
      el('div', { class: 'muted small' }, `Konten und Depots ${money(nw.assets)} · Restschuld ${money(nw.debt)}`)),
    el('h3', {}, 'Vermögensverlauf in €'),
    lineChart(months, [netSeries]),
    el('h3', {}, 'Einzelkonten in €'),
    lineChart(months, [...accSeries, totalSeries]),
    seriesLegend([...accSeries, totalSeries]),
    nw.missing.length ? el('p', { class: 'muted small' }, 'Fehlt noch für diesen Monat: ' + nw.missing.map(x => x.name).join(', ')) : null);
}

function statsMonth(months) {
  const data = months.map(ym => {
    const e = monthEntries(ym);
    const inc = sum(segsOf(e, 'income'));
    const exp = sum(segsOf(e, 'expense'));
    return { ym, inc, exp, rest: inc - exp };
  });
  const maxExp = Math.max(1, ...data.map(d => Math.max(d.inc, d.exp)));
  return el('div', {},
    ...data.map(d => el('div', { class: 'stat-block' },
      el('div', { class: 'stat-head' },
        el('span', {}, shortYm(d.ym)),
        el('span', { class: d.rest >= 0 ? 'pos' : 'neg' }, `Rest ${money(d.rest)}`)),
      statRow('Einnahmen', money(d.inc), d.inc / maxExp * 100, INCOME_COLOR),
      statRow('Ausgaben', money(d.exp), d.exp / maxExp * 100, EXPENSE_COLOR))),
    el('h3', {}, 'Sparquote'),
    ...data.map(d => {
      const rate = d.inc > 0 ? Math.round(d.rest / d.inc * 100) : null;
      return statRow(shortYm(d.ym), rate === null ? 'keine Einnahmen' : `${rate} %`, rate === null ? 0 : Math.max(0, rate), rate !== null && rate >= 0 ? INCOME_COLOR : EXPENSE_COLOR);
    }));
}

function statsCategories() {
  const year = currentYm.slice(0, 4);
  const yearEntries = [];
  for (const e of live('entries')) if (ymOf(e).startsWith(year)) yearEntries.push(e);
  for (const r of live('recurring')) {
    for (const ym of monthsBetween(year + '-01', year + '-12')) {
      if (recurringDue(r, ym)) yearEntries.push({ kind: r.kind, amount: r.amount, categoryId: r.categoryId });
    }
  }
  const cats = segsOf(yearEntries, 'expense');
  const total = sum(cats);
  return el('div', {},
    el('h3', {}, `Ausgaben nach Kategorie, ${year}`),
    cats.length
      ? cats.map(c => statRow(c.name, money(c.cents), total ? c.cents / total * 100 : 0, c.color))
      : el('p', { class: 'muted' }, 'Noch keine Ausgaben in diesem Jahr.'));
}

function statsLoan(months) {
  const withLoan = months.map(ym => ({ ym, loan: live('loans').find(l => l.ym === ym) })).filter(d => d.loan);
  return el('div', {},
    withLoan.length
      ? el('div', {},
        el('h3', {}, 'Zinsen und Tilgung je Rate'),
        ...withLoan.map(d => statRow(shortYm(d.ym), `Z ${money(d.loan.zins)} · T ${money(d.loan.tilg)}`, d.loan.zins / d.loan.rate * 100, '#8D6E63')),
        el('p', { class: 'muted small' }, 'Balken: Zinsanteil an der Rate. Der Rest ist Tilgung.'))
      : el('p', { class: 'muted' }, 'Noch keine Kreditdaten im Zeitraum.'),
    loanSection());
}

function statRow(label, value, pct, color) {
  const w = Math.max(0, Math.min(100, pct));
  return el('div', { class: 'stat' },
    el('div', { class: 'lbl' }, label),
    el('div', { class: 'track' }, el('div', { style: { width: w + '%', background: color } })),
    el('div', { class: 'val' }, value));
}

// ---------- Einstellungen ----------

function duplicatesSection() {
  const list = findFixedDuplicates();
  if (!list.length) return el('p', { class: 'muted' }, 'Keine doppelten Fixkosten gefunden.');
  return el('div', {},
    el('p', { class: 'muted small' }, 'Diese Buchungen sind schon als Fixkosten da und wurden zusätzlich übernommen. Beim Bereinigen wird der echte Betrag und das Datum an die Fixkosten geschrieben, die doppelte Buchung wird entfernt.'),
    ...list.map(d => el('div', { class: 'row compact' },
      el('div', { class: 'grow' },
        el('div', { class: 'row-title' }, d.rec.note || (catById(d.rec.categoryId) || {}).name || 'Fixkosten'),
        el('div', { class: 'muted small' }, `${deShort(d.entry.date)} · Buchung ${money(d.entry.amount)} · Fixkosten ${money(d.rec.amount)}`)))),
    el('button', {
      class: 'primary wide',
      onclick: ev => {
        ev.currentTarget.closest('dialog').close();
        cleanFixedDuplicates(list);
      },
    }, `${list.length} doppelte bereinigen`));
}

function goTab(t) {
  setTab(t);
}

function tile(title, sub, build, live = false) {
  return el('button', { class: 'tile', onclick: () => openSheet(title, build, live) },
    el('div', { class: 'row-title' }, title),
    el('div', { class: 'muted small' }, sub));
}

/** Lebendes Fenster: wird nach jeder Änderung neu gezeichnet (z. B. Kategorien). */
let liveSheet = null;

function openSheet(title, build, live = false) {
  const body = el('div', {}, build());
  const dlg = el('dialog', { class: 'sheet wide sheet-scroll' },
    el('h2', {}, title),
    body,
    el('div', { class: 'actions' },
      el('button', { type: 'button', onclick: () => dlg.close() }, 'Schließen')));
  dlg.addEventListener('close', () => {
    dlg.remove();
    if (liveSheet && liveSheet.dlg === dlg) liveSheet = null;
  });
  liveSheet = live ? { dlg, body, build } : null;
  document.body.append(dlg);
  showDialog(dlg);
}

/** Hauptrubriken der Einstellungen: jede Zeile öffnet eine Unterseite. */
let settingsGroup = null;
const SETTINGS_GROUPS = {
  konten: {
    title: 'Konten und Import', sub: 'Konten, Zuordnungsregeln',
    tiles: () => [
      tile('Konten', `${live('accounts').length} Konten`, () => viewAccounts()),
      tile('Zuordnungsregeln', `${live('rules').length} Regeln aus Importen`, rulesSection),
    ],
  },
  buchungen: {
    title: 'Buchungen', sub: 'Kategorien, Fixkosten, doppelte Prüfung',
    tiles: () => [
      tile('Kategorien und Einnahmequellen', `${live('categories').length} Einträge`, categoriesSection, true),
      tile('Fixkosten', `${live('recurring').length} Einträge`, () => viewFixed()),
      tile('Doppelte Fixkosten prüfen', `${findFixedDuplicates().length} gefunden`, duplicatesSection),
    ],
  },
  daten: {
    title: 'Daten', sub: 'Synchronisation, Sichern, CSV',
    tiles: () => [
      tile('Synchronisation', sync.url ? 'eingerichtet' : 'nicht eingerichtet', syncSection),
      tile('Daten sichern', 'Sicherung, Wiederherstellen, CSV', dataSection),
    ],
  },
  app: {
    title: 'Darstellung und App', sub: 'Design, Version, App neu laden',
    tiles: () => [
      tile('Darstellung', 'Hell oder dunkel, Hauptfarbe', () => el('div', {}, themeSection(), accentSection()), true),
      tile('App neu laden', `Version ${APP_VERSION}`, () => el('div', {},
        el('p', { class: 'muted small' }, 'Wie Strg+F5: holt die neueste Version aufs Handy. Deine Daten bleiben erhalten.'),
        el('div', { class: 'row-buttons' }, el('button', { onclick: hardReload }, 'App neu laden')))),
    ],
  },
};

function viewSettings() {
  const group = settingsGroup && SETTINGS_GROUPS[settingsGroup];
  if (group) {
    return el('div', {},
      el('div', { class: 'sub-head' },
        el('button', { type: 'button', class: 'back-big', 'aria-label': 'Zurück zu Einstellungen', onclick: () => closeGroup() }, '‹'),
        el('h2', {}, group.title)),
      el('div', { class: 'tiles' }, ...group.tiles()));
  }
  const row = (key) => {
    const g = SETTINGS_GROUPS[key];
    return el('button', { type: 'button', class: 'set-row', onclick: () => openGroup(key) },
      el('div', { class: 'set-txt' },
        el('div', { class: 'set-title' }, g.title),
        el('div', { class: 'set-sub' }, g.sub)));
  };
  return el('div', {},
    el('h2', {}, 'Einstellungen'),
    el('div', { class: 'set-card' }, row('konten'), row('buchungen'), row('daten'), row('app')),
    el('p', { class: 'muted small set-ver' }, `Version ${APP_VERSION}`));
}

function categoriesSection() {
  const sorted = [...live('categories')].sort((a, b) =>
    a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name, 'de'));
  return el('div', {},
    el('button', { class: 'primary wide', onclick: () => openCategoryDialog(null) }, 'Neue Kategorie oder Einnahmequelle'),
    ...sorted.map(c => {
      const sub = (c.kind === 'income' ? 'Einnahmequelle' : 'Ausgabenkategorie') +
        (c.budget ? ` · Budget ${money(c.budget)}` : '');
      const node = el('div', { class: 'row compact tap' },
        dot(c),
        el('div', { class: 'grow' },
          el('div', { class: 'row-title' }, c.name),
          el('div', { class: 'muted small' }, sub)),
        el('button', {
          class: 'icon trash', 'aria-label': 'Kategorie löschen',
          onclick: ev => {
            ev.stopPropagation();
            if (confirm(`„${c.name}“ löschen? Vorhandene Buchungen verlieren dann den Namen.`)) remove('categories', c.id);
          },
        }, '🗑'));
      node.addEventListener('click', () => { if (!suppressClick) openCategoryDialog(c); });
      return node;
    }));
}

function rulesSection() {
  const rules = live('rules');
  return el('div', {},
    rules.length
      ? rules.map(r => {
        const target = r.target === 'transfer' ? 'Umbuchung' : (catById(r.target) ? catById(r.target).name : 'gelöschte Kategorie');
        const dir = r.sign === 'income' ? ' (Gutschrift)' : r.sign === 'expense' ? ' (Ausgabe)' : '';
        return el('div', { class: 'row compact' },
          el('div', { class: 'grow' },
            el('div', { class: 'row-title' }, `„${r.match}“${dir}`),
            el('div', { class: 'muted small' }, `→ ${target}`)),
          el('button', {
            class: 'icon trash', 'aria-label': 'Regel löschen',
            onclick: () => remove('rules', r.id),
          }, '🗑'));
      })
      : el('p', { class: 'muted small' }, 'Noch keine Regeln. Sie entstehen beim Import, wenn du „merken“ aktiv lässt.'));
}

function dataSection() {
  return el('div', {},
    el('p', { class: 'muted small' }, 'Sicherungsdatei zum Speichern oder Wiederherstellen, und eine CSV-Datei für Excel.'),
    el('div', { class: 'row-buttons' },
      el('button', { onclick: exportData }, 'Sicherung'),
      el('button', { onclick: () => restoreInput.click() }, 'Wiederherstellen'),
      el('button', { onclick: exportCsv }, 'CSV')));
}

function themeSection() {
  let current = 'auto';
  try { current = localStorage.getItem(THEME_KEY) || 'auto'; } catch (e) { /* Standard */ }
  return el('div', {},
    el('h3', {}, 'Darstellung'),
    segControl([['auto', 'Automatisch'], ['light', 'Hell'], ['dark', 'Dunkel']], current, v => {
      try { localStorage.setItem(THEME_KEY, v); } catch (e) { /* ignorieren */ }
      applyTheme(v);
    }));
}

function applyTheme(v) {
  if (v === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = v;
  syncBarColor();
}

function syncSection() {
  const urlInput = field({ type: 'url', placeholder: 'https://ausgaben.deine-domain.de', value: sync.url || '' });
  const tokenInput = field({ type: 'password', placeholder: 'Gemeinsamer Schlüssel', value: sync.token || '' });
  return el('div', {},
    el('h3', {}, 'Synchronisation'),
    el('p', { class: 'muted small' }, 'Adresse des Servers und der gemeinsame Schlüssel. Auf beiden Handys gleich eintragen.'),
    urlInput,
    tokenInput,
    el('div', { class: 'row-buttons' },
      el('button', {
        onclick: () => {
          const prevUrl = sync.url;
          sync.url = urlInput.value.trim();
          sync.token = tokenInput.value.trim();
          if (sync.url !== prevUrl) sync.seq = 0;
          saveSync();
          runSync();
        },
      }, 'Speichern und synchronisieren'),
      el('button', {
        onclick: () => {
          sync = {};
          saveSync();
          setStatus('Keine Verbindung eingerichtet');
          render();
        },
      }, 'Trennen')),
    el('p', { id: 'sync-status', class: 'muted small' }, syncMsg));
}

const views = {
  overview: viewOverview,
  history: viewHistory,
  fixed: viewFixed,
  accounts: viewAccounts,
  stats: viewStats,
  settings: viewSettings,
};

function render() {
  const main = document.getElementById('main');
  const node = views[tab]();
  const banner = tab === 'overview' ? reminderNode() : null;
  main.replaceChildren(...(banner ? [banner, node] : [node]));
  if (liveSheet && liveSheet.dlg.open) liveSheet.body.replaceChildren(liveSheet.build());
  document.querySelectorAll('nav button[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.getElementById('fab').hidden = true;
}

// ---------- Dialoge ----------

/** Umschalter Ausgabe / Einnahme. */
function kindToggle(initial, onChange) {
  let value = initial;
  const expBtn = el('button', { type: 'button', class: 'seg-btn', onclick: () => set('expense') }, 'Ausgabe');
  const incBtn = el('button', { type: 'button', class: 'seg-btn', onclick: () => set('income') }, 'Einnahme');
  function paint() {
    expBtn.classList.toggle('on', value === 'expense');
    incBtn.classList.toggle('on', value === 'income');
  }
  function set(v) {
    value = v;
    paint();
    onChange(v);
  }
  paint();
  return { node: el('div', { class: 'seg' }, expBtn, incBtn) };
}

/** Farbauswahl aus der Palette. */
function swatches(initial, onChange) {
  let value = initial;
  const node = el('div', { class: 'swatches' });
  function paint() {
    node.replaceChildren(...COLORS.map(c => el('button', {
      type: 'button',
      class: 'swatch' + (c === value ? ' on' : ''),
      style: { background: c },
      'aria-label': c,
      onclick: () => { value = c; paint(); onChange(c); },
    })));
  }
  paint();
  return { node };
}

/** Buchung anlegen oder bearbeiten. existing = { table: 'entries'|'recurring', rec } oder null. */
/** Auswertung eines Rechenausdrucks wie 12,50 + 30 × 2. Ergebnis in Cent. */
function evalExpr(s) {
  const t = (s || '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.').replace(/[+\-*/]+$/, '');
  const tok = t.match(/\d+(?:\.\d+)?|[+\-*/]/g);
  if (!tok || !/\d/.test(tok[0])) return 0;
  const vals = [Number(tok[0])];
  const ops = [];
  for (let i = 1; i + 1 < tok.length; i += 2) {
    const op = tok[i];
    const n = Number(tok[i + 1]);
    if (op === '*' || op === '/') {
      const last = vals.length - 1;
      vals[last] = op === '*' ? vals[last] * n : (n ? vals[last] / n : vals[last]);
    } else {
      ops.push(op);
      vals.push(n);
    }
  }
  let total = vals[0];
  ops.forEach((op, i) => { total += op === '+' ? vals[i + 1] : -vals[i + 1]; });
  return Math.round(total * 100);
}

/** Neuer Eintrag oder Bearbeiten in zwei Schritten: 1) Betrag mit Rechner-Tasten, 2) Details. */
const clampDay = v => Math.min(31, Math.max(1, Number(v) || todayDay()));

/** Rhythmus, Zahlungsmonat, Startmonat, Ende und Buchungstag. Wird im Assistenten und im Formular genutzt. */
function recurrenceFields(init) {
  const s = { interval: init.interval || 'monthly', slot: init.slot || 1 };
  const startInput = field({ type: 'month', value: init.startYm || currentYm });
  const endInput = field({ type: 'month', value: init.endYm || '' });
  const dayInput = field({ type: 'number', inputmode: 'numeric', min: '1', max: '31', value: String(init.day || todayDay()) });
  const intervalBox = el('div', {});
  const slotBox = el('div', {});

  function drawSlot() {
    if (s.interval === 'monthly') { slotBox.replaceChildren(); return; }
    const opts = s.interval === 'quarterly'
      ? [[1, '1. Monat (Jan/Apr/Jul/Okt)'], [2, '2. Monat (Feb/Mai/Aug/Nov)'], [3, '3. Monat (Mär/Jun/Sep/Dez)']]
      : MONTHS.map((mn, i) => [i + 1, mn]);
    if (!opts.some(o => o[0] === s.slot)) s.slot = 1;
    const sel = el('select', { class: 'input', ...LOCK }, ...opts.map(([v, l]) => el('option', { value: String(v) }, l)));
    sel.value = String(s.slot);
    sel.addEventListener('change', () => { s.slot = Number(sel.value); });
    slotBox.replaceChildren(
      el('div', { class: 'label' }, s.interval === 'quarterly' ? 'Welcher Monat im Quartal?' : 'Zahlungsmonat'),
      sel);
  }
  function drawInterval() {
    intervalBox.replaceChildren(
      el('div', { class: 'label' }, 'Zahlungsrhythmus'),
      segControl([['monthly', 'Monatlich'], ['quarterly', 'Quartalsweise'], ['yearly', 'Jährlich']], s.interval, v => {
        s.interval = v;
        drawSlot();
      }));
    drawSlot();
  }
  drawInterval();

  const node = el('div', {},
    intervalBox, slotBox,
    el('div', { class: 'label' }, 'Startmonat'), startInput,
    el('div', { class: 'label' }, 'Letzter Monat (leer = unbegrenzt)'), endInput,
    el('div', { class: 'label' }, 'Buchungstag (1–31)'), dayInput);
  return {
    node, startInput, endInput, dayInput,
    get interval() { return s.interval; },
    get slot() { return s.slot; },
  };
}

/** Neue Buchung: Schritt 1 Betrag, Schritt 2 Details. Bearbeiten zeigt beides untereinander auf einer Tafel. */
/** Beschriftete Gruppe: Abstand zwischen Überschrift und Feld ist überall gleich. */
const fgroup = (label, ...kids) => el('div', { class: 'fgroup' },
  label ? el('div', { class: 'label' }, label) : null, ...kids);

function openEntryWizard(presetFixed, existing) {
  const isEdit = !!existing;
  const table = isEdit ? existing.table : null;
  const rec = isEdit ? existing.rec : null;
  let fixed = isEdit ? table === 'recurring' : !!presetFixed;
  let kind = isEdit ? rec.kind : 'expense';
  let expr = isEdit ? centsToInput(rec.amount) : '';
  let categoryId = isEdit ? rec.categoryId : null;
  let method = isEdit && rec.method ? rec.method : (kind === 'income' ? 'transfer' : 'card');
  let step = 1;

  const noteInput = field({ type: 'text', placeholder: 'Notiz (optional)', value: isEdit ? (rec.note || '') : '' });
  const dateInput = field({ type: 'date', value: isEdit && !fixed ? rec.date : dateIn(currentYm, todayDay()) });
  const recFields = recurrenceFields(isEdit && fixed
    ? { interval: rec.interval, slot: rec.slot, startYm: rec.startYm, endYm: rec.endYm, day: rec.day }
    : { startYm: currentYm, day: todayDay() });
  const accountSel = el('select', { class: 'input', ...LOCK },
    ...live('accounts').map(x => el('option', { value: x.id }, x.name)));
  const accountRow = fgroup('Konto', accountSel);
  const display = el('div', { class: 'amt-display' });
  const hint = el('div', { class: 'small muted' });
  const weiter = el('button', { type: 'button', class: 'primary wide', onclick: () => {
    expr = centsToInput(evalExpr(expr));
    paintAmount();
    goStep(2);
  } }, 'Weiter →');
  const kindBox = el('div', {});
  const pill = el('button', { type: 'button', class: 'wiz-pill', onclick: () => goStep(1) });
  const grid = el('div', { class: 'wiz-cats' });
  const methodBox = el('div', { class: 'fgroup' });
  const artBox = el('div', { class: 'fgroup' });
  const dateRow = fgroup('Datum', dateInput);
  const fixedRow = el('div', {}, recFields.node);
  const saveBtn = el('button', { type: 'button', class: 'primary wide' }, isEdit ? 'Speichern' : 'Eintrag speichern');
  const delBtn = isEdit ? el('button', { type: 'button', class: 'primary wide danger', onclick: () => {
    const q = fixed ? 'Diese Fixkosten dauerhaft entfernen?' : 'Eintrag löschen?';
    if (confirm(q)) { dlg.close(); remove(table, rec.id); }
  } }, fixed ? 'Fixkosten löschen' : 'Eintrag löschen') : null;

  const OPS = /[+−×÷]/;
  const KEYS = ['1', '2', '3', '+', '4', '5', '6', '−', '7', '8', '9', '×', ',', '0', '⌫', '÷'];
  function press(k) {
    if (k === '⌫') {
      expr = expr.slice(0, -1);
    } else if (OPS.test(k)) {
      if (expr === '') return;
      expr = OPS.test(expr.slice(-1)) ? expr.slice(0, -1) + k : expr + k;
    } else if (k === ',') {
      const lastNum = expr.split(/[+−×÷]/).pop();
      if (OPS.test(expr.slice(-1)) || expr === '') expr += '0,';
      else if (!lastNum.includes(',')) expr += ',';
    } else {
      if (expr === '0') expr = k;
      else if (expr.length < 24) expr += k;
    }
    paintAmount();
  }
  const keypad = el('div', { class: 'keypad' },
    ...KEYS.map(k => el('button', { type: 'button', class: k === '⌫' ? 'del' : (OPS.test(k) ? 'op' : ''), onclick: () => press(k) }, k)));

  function paintAmount() {
    const cents = evalExpr(expr);
    display.textContent = (expr || '0,00').replace(/\*/g, '×') + ' €';
    hint.textContent = OPS.test(expr) && cents > 0 ? `= ${money(cents)}` : '';
    weiter.disabled = cents <= 0;
    validate();
  }

  function paintPill() {
    const label = fixed ? 'Fixkosten' : (kind === 'income' ? 'Einnahme' : 'Ausgabe');
    pill.textContent = `${label} • ${money(evalExpr(expr))}`;
  }

  function paintKind() {
    const opts = fixed
      ? [['expense', 'Ausgabe'], ['income', 'Einnahme']]
      : [['expense', 'Ausgabe'], ['income', 'Einnahme'], ['refund', 'Erstattung']];
    if (!opts.some(o => o[0] === kind)) kind = 'expense';
    kindBox.replaceChildren(segControl(opts, kind, v => {
      kind = v;
      categoryId = null;
      method = kind === 'income' ? 'transfer' : 'card';
      paintMethod();
      accountSel.value = methodAccountId(method);
      paintGrid();
      paintPill();
      validate();
    }));
  }

  function paintGrid() {
    const catKind = kind === 'income' ? 'income' : 'expense';
    grid.replaceChildren(...live('categories')
      .filter(c => c.kind === catKind)
      .map(c => el('button', {
        type: 'button',
        class: 'wiz-cat' + (categoryId === c.id ? ' on' : ''),
        onclick: () => { categoryId = c.id; paintGrid(); validate(); },
      }, iconDot(c.color, c.icon, c.name), el('span', {}, c.name))));
  }

  function paintMethod() {
    const options = kind === 'income'
      ? [['transfer', 'Überweisung'], ['cash', 'Bar']]
      : [['card', 'Karte'], ['cash', 'Bar']];
    if (!options.some(o => o[0] === method)) method = options[0][0];
    methodBox.replaceChildren(
      el('div', { class: 'label' }, kind === 'income' ? 'Eingang über' : 'Bezahlt mit'),
      segControl(options, method, v => { method = v; accountSel.value = methodAccountId(method); }));
  }

  function paintArt() {
    artBox.hidden = isEdit;
    artBox.replaceChildren(
      el('div', { class: 'label' }, 'Art'),
      segControl([['single', 'Einzelbuchung'], ['fixed', 'Fixkosten']], fixed ? 'fixed' : 'single', v => {
        fixed = v === 'fixed';
        paintKind();
        paintMode();
        paintPill();
        validate();
      }));
  }

  function paintMode() {
    dateRow.hidden = fixed;
    fixedRow.hidden = !fixed;
    saveBtn.textContent = isEdit ? 'Speichern' : (fixed ? 'Fixkosten speichern' : 'Eintrag speichern');
  }

  function validate() {
    saveBtn.disabled = !(evalExpr(expr) > 0 && categoryId !== null && (!fixed || recFields.startInput.value));
  }

  function goStep(n) {
    if (isEdit) return;
    step = n;
    step1.hidden = n !== 1;
    step2.hidden = n !== 2;
    if (n === 2) { paintPill(); paintGrid(); }
  }

  saveBtn.addEventListener('click', () => {
    const base = {
      kind,
      amount: evalExpr(expr),
      categoryId,
      method,
      accountId: accountSel.value || null,
      note: noteInput.value.trim(),
    };
    const recFieldsData = {
      day: clampDay(recFields.dayInput.value),
      startYm: recFields.startInput.value,
      endYm: recFields.endInput.value || null,
      interval: recFields.interval,
      slot: recFields.interval === 'monthly' ? null : recFields.slot,
    };
    dlg.close();
    if (isEdit) {
      if (fixed) update('recurring', rec.id, { ...base, ...recFieldsData });
      else update('entries', rec.id, { ...base, date: dateInput.value || rec.date });
    } else if (fixed) {
      add('recurring', { ...base, ...recFieldsData });
    } else {
      add('entries', { ...base, date: dateInput.value || dateIn(currentYm, todayDay()) });
    }
  });

  const step1 = el('div', { class: 'wiz-step' },
    el('div', { class: 'wiz-head' },
      el('span', { class: 'wiz-spacer' }),
      el('div', { class: 'wiz-title' }, el('h2', {}, 'Betrag eingeben'), el('span', { class: 'wiz-badge' }, '1/2')),
      el('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Schließen', onclick: () => dlg.close() }, '✕')),
    kindBox,
    display,
    hint,
    keypad,
    weiter);

  const step2 = el('div', { class: 'wiz-step' },
    el('div', { class: 'wiz-head' },
      el('button', { type: 'button', class: 'back-big', 'aria-label': 'Zurück', onclick: () => goStep(1) }, '‹'),
      el('div', { class: 'wiz-title' }, el('h2', {}, 'Details wählen'), el('span', { class: 'wiz-badge' }, '2/2')),
      el('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Schließen', onclick: () => dlg.close() }, '✕')),
    pill,
    artBox,
    fgroup('Kategorie oder Einnahmequelle', grid),
    methodBox,
    accountRow,
    dateRow,
    fixedRow,
    fgroup('Notiz', noteInput),
    saveBtn);

  // Bearbeiten: alles untereinander auf einer Tafel. Nur im Bearbeiten-Modus gebaut,
  // sonst würden die Felder der Schritte herausgerissen.
  const editStack = isEdit ? el('div', { class: 'wiz-step edit-stack' },
    el('h2', {}, fixed ? 'Fixkosten bearbeiten' : 'Eintrag bearbeiten'),
    kindBox,
    display,
    hint,
    keypad,
    fgroup('Kategorie oder Einnahmequelle', grid),
    methodBox,
    accountRow,
    dateRow,
    fixedRow,
    fgroup('Notiz', noteInput),
    delBtn,
    saveBtn) : null;

  const dlg = el('dialog', { class: 'sheet wizard' + (isEdit ? ' is-edit' : '') },
    ...(isEdit ? [editStack] : [step1, step2]));
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  paintAmount();
  paintKind();
  paintArt();
  paintMethod();
  paintGrid();
  paintPill();
  paintMode();
  accountSel.value = isEdit && rec.accountId ? rec.accountId : methodAccountId(method);
  if (!isEdit) goStep(1);
  showDialog(dlg);
}

/** Einstieg: Eintrag antippen öffnet dieselbe Tafel zum Bearbeiten, „+“ den neuen Assistenten. */
function openEntryDialog(existing, presetFixed) {
  return openEntryWizard(!!presetFixed, existing || null);
}

/** Vorschläge für Symbol und Farbe anhand des Namens. Der erste Treffer gewinnt. */
const SUGGESTIONS = [
  [/strom|energie|elektr/, 'zap', '#FBC02D'],
  [/gas|heiz|wärme|heizöl/, 'flame', '#EF6C00'],
  [/wasser|abwasser/, 'droplet', '#42A5F5'],
  [/müll|abfall|straßenreinig|reinigung/, 'trash', '#757575'],
  [/miete|wohn|nebenkosten|hausgeld|haus/, 'house', '#1565C0'],
  [/lebensmittel|einkauf|supermarkt|rewe|aldi|lidl|edeka|kaufland|penny|netto/, 'shopping-cart', '#66BB6A'],
  [/restaurant|essen|imbiss|lieferando|pizza|mittag/, 'utensils', '#EF6C00'],
  [/café|kaffee|bäcker|brot/, 'coffee', '#8D6E63'],
  [/drogerie|dm\b|rossmann|kosmetik|pflege/, 'sparkles', '#EC407A'],
  [/tanken|sprit|benzin|kfz|auto/, 'car', '#FFA726'],
  [/bahn|bus|öpnv|ticket|verkehr|parken/, 'train-front', '#26C6DA'],
  [/flug|urlaub|reise|hotel/, 'plane', '#00838F'],
  [/versicherung|haftpflicht|zurich|volkswohl/, 'shield', '#546E7A'],
  [/arzt|apotheke|medikament|gesund|zahn|krankenkasse|brille/, 'heart-pulse', '#E53935'],
  [/fitness|sport|verein|studio/, 'dumbbell', '#43A047'],
  [/kita|kind|schule|kindergeld|familienkasse|windel|babysitter/, 'baby', '#AB47BC'],
  [/kleidung|mode|schuh/, 'shirt', '#EC407A'],
  [/handy|telefon|mobil|internet|dsl|wlan/, 'smartphone', '#5C6BC0'],
  [/streaming|netflix|spotify|abo|disney|prime|youtube|dazn/, 'tv', '#7B1FA2'],
  [/rundfunk|gez|beitrag/, 'radio', '#8D6E63'],
  [/gehalt|lohn|einkommen/, 'wallet', '#26C6DA'],
  [/kredit|darlehen|tilgung|zins/, 'landmark', '#8D6E63'],
  [/sparen|sparplan|depot|etf|rücklage/, 'piggy-bank', '#66BB6A'],
  [/geschenk|geburtstag/, 'gift', '#E91E63'],
  [/hund|katze|tier/, 'paw-print', '#8D6E63'],
  [/freizeit|hobby|kino|spiel|spaß|konzert/, 'gamepad-2', '#AB47BC'],
  [/buch|schreib|büro/, 'book-open', '#3949AB'],
  [/steuer|finanzamt/, 'receipt', '#546E7A'],
  [/spende|kirche/, 'hand-heart', '#E53935'],
];

function suggestFor(name) {
  const n = (name || '').toLowerCase();
  if (!n.trim()) return null;
  const hit = SUGGESTIONS.find(([re]) => re.test(n));
  return hit ? { icon: hit[1], color: hit[2] } : null;
}

/** Kategorie anlegen oder bearbeiten (cat = bestehende Kategorie oder null). */
/** Auswahl-Popup mit Raster. Ausgegraut = schon von einer anderen Kategorie benutzt. */
function openPickerDialog(title, options, selected, used, onPick) {
  const dlg = el('dialog', { class: 'sheet picker' },
    el('h2', {}, title),
    el('div', { class: 'pick-grid' + (options.some(o => o.style) ? ' cols4' : '') }, ...options.map(o => el('button', {
      type: 'button',
      class: 'pick' + (o.icon ? ' icon-pick' : '') + (o.value === selected ? ' on' : '') + (used.has(o.value) && o.value !== selected ? ' used' : ''),
      style: o.style || {},
      onclick: () => { dlg.close(); onPick(o.value); },
    }, o.label))),
    el('p', { class: 'muted small' }, 'Ausgegraut: schon von einer anderen Kategorie benutzt. Du kannst sie trotzdem wählen.'),
    el('div', { class: 'actions' },
      el('button', { type: 'button', onclick: () => dlg.close() }, 'Abbrechen')));
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  showDialog(dlg);
}

function openCategoryDialog(cat) {
  const isEdit = !!cat;
  let kind = cat ? cat.kind : 'expense';
  let color = cat ? cat.color : (COLORS.find(c => !live('categories').some(x => x.color === c)) || COLORS[0]);
  let icon = cat && cat.icon ? cat.icon : '';
  const usedColors = new Set(live('categories').filter(c => !cat || c.id !== cat.id).map(c => c.color));
  const usedIcons = new Set(live('categories').filter(c => (!cat || c.id !== cat.id) && c.icon).map(c => c.icon));

  const nameInput = field({ type: 'text', placeholder: 'Name', value: cat ? cat.name : '' });
  const budgetInput = field({ type: 'text', inputmode: 'decimal', placeholder: 'Monatsbudget in € (optional)', value: cat && cat.budget ? centsToInput(cat.budget) : '' });
  const budgetRow = el('div', {}, el('div', { class: 'label' }, 'Monatsbudget'), budgetInput);
  const preview = el('div', { class: 'cat-preview' });
  const suggBox = el('div', { class: 'sugg' });
  const saveBtn = el('button', { type: 'button', class: 'primary' }, 'Speichern');

  function paintPreview() {
    preview.replaceChildren(
      iconDot(color, icon, nameInput.value.trim()),
      el('span', {}, nameInput.value.trim() || 'Vorschau'));
  }

  const colorBtn = el('button', { type: 'button', class: 'pickbtn' });
  const iconBtn = el('button', { type: 'button', class: 'pickbtn' });
  function paintButtons() {
    colorBtn.replaceChildren(
      el('span', { class: 'ico-badge', style: { background: color } }),
      ' Farbe ändern');
    iconBtn.replaceChildren(
      iconDot(color, icon, nameInput.value.trim()),
      icon ? ' Icon ändern' : ' Icon wählen');
  }
  colorBtn.addEventListener('click', () => openPickerDialog('Wähle eine Farbe',
    COLORS.map(c => ({ value: c, style: { background: c } })), color, usedColors,
    c => { color = c; paintButtons(); paintPreview(); }));
  iconBtn.addEventListener('click', () => openPickerDialog('Symbol ändern',
    [{ value: '', label: '–', icon: true }, ...ICONS.map(i => ({ value: i, label: iconSvg(i), icon: true }))],
    icon, usedIcons,
    i => { icon = i; paintButtons(); paintPreview(); }));

  const toggle = kindToggle(kind, v => {
    kind = v;
    budgetRow.hidden = v === 'income';
  });

  function paintSugg() {
    const s = suggestFor(nameInput.value);
    if (!s || (s.icon === icon && s.color === color)) { suggBox.replaceChildren(); return; }
    suggBox.replaceChildren(el('button', {
      type: 'button', class: 'pickbtn',
      onclick: () => { icon = s.icon; color = s.color; paintButtons(); paintPreview(); paintSugg(); },
    }, iconDot(s.color, s.icon, ''), ' Vorschlag übernehmen (Symbol und Farbe)'));
  }

  function validate() {
    saveBtn.disabled = nameInput.value.trim() === '';
    paintPreview();
    paintSugg();
  }
  nameInput.addEventListener('input', validate);
  saveBtn.addEventListener('click', () => {
    const b = parseCents(budgetInput.value);
    const fields = {
      name: nameInput.value.trim(),
      kind,
      color,
      icon: icon || null,
      budget: kind === 'expense' && b > 0 ? b : null,
    };
    dlg.close();
    if (isEdit) update('categories', cat.id, fields);
    else add('categories', fields);
  });

  const dlg = el('dialog', { class: 'sheet' },
    el('h2', {}, isEdit ? 'Kategorie bearbeiten' : 'Neue Kategorie'),
    toggle.node,
    nameInput,
    budgetRow,
    el('div', { class: 'label' }, 'Farbe und Icon'),
    colorBtn,
    iconBtn,
    preview,
    suggBox,
    el('div', { class: 'actions' },
      el('button', { type: 'button', onclick: () => dlg.close() }, 'Abbrechen'),
      saveBtn));

  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  budgetRow.hidden = kind === 'income';
  paintButtons();
  validate();
  showDialog(dlg);
  nameInput.focus();
}

// ---------- Kontoauszug importieren ----------

/** Zerlegt eine CSV-Zeile mit Semikolon und Anführungszeichen. */
function splitCsv(line) {
  const out = [];
  let cur = '';
  let quoted = false;
  for (const ch of line) {
    if (ch === '"') quoted = !quoted;
    else if (ch === ';' && !quoted) { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

const squash = s => String(s || '').replace(/\s+/g, ' ').trim();

/** „30.01.26“ oder „30.01.2026“ wird zu „2026-01-30“. */
function deDate(s) {
  const parts = squash(s).split('.');
  const y = parts[2].length === 2 ? '20' + parts[2] : parts[2];
  return `${y}-${pad(Number(parts[1]))}-${pad(Number(parts[0]))}`;
}

/** „-1.542,8“ wird zu -154280 Cent. */
function germanCents(s) {
  const n = Number(String(s).replace(/[€\s]/g, '').replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
}

/** Liest den DKB-Export: Kopfzeilen, Tabellenkopf, dann die Buchungen. */
function parseDkb(text) {
  const lines = text.replace(/^﻿/, '').split(/\r?\n/);
  let iban = null;
  let periodYm = null;
  let balance = null;
  let headerIdx = -1;

  lines.forEach((line, i) => {
    if (headerIdx >= 0) return;
    const c = splitCsv(line);
    if (c[0] === 'Buchungsdatum') headerIdx = i;
    else if (!iban && c[1] && /^[A-Z]{2}\d{2}[A-Z0-9]{10,}$/.test(c[1].trim())) iban = c[1].trim();
    else if (c[0].startsWith('Zeitraum')) {
      const m = c[1] ? c[1].match(/(\d{2}\.\d{2}\.\d{4})/) : null;
      if (m) periodYm = deDate(m[1]).slice(0, 7);
    } else if (c[0].startsWith('Kontostand vom')) {
      const m = c[0].match(/(\d{2}\.\d{2}\.\d{4})/);
      if (m) {
        // Kontostand am Monatsanfang = Monatsende des Vormonats
        const d = deDate(m[1]);
        const ym = d.endsWith('-01') ? addMonths(d.slice(0, 7), -1) : d.slice(0, 7);
        balance = { ym, date: d, cents: germanCents(c[1]) };
      }
    }
  });

  if (headerIdx < 0) throw new Error('Kein Tabellenkopf „Buchungsdatum“ gefunden.');
  if (!iban) throw new Error('Keine IBAN gefunden.');

  const rows = [];
  for (const line of lines.slice(headerIdx + 1)) {
    const c = splitCsv(line);
    if (c.length < 9 || !c[0].trim()) continue;
    const cents = germanCents(c[8]);
    rows.push({
      date: deDate(c[0]),
      status: squash(c[2]),
      partner: squash(cents < 0 ? c[4] : c[3]),
      text: squash(c[5]),
      cents,
      counterIban: squash(c[7]).replace(/\s/g, ''),
    });
  }
  return { iban, periodYm, balance, rows };
}

/** Kreditrate im Verwendungszweck: Saldo, Tilgung, Zinsen und Zeitraum. */
function parseLoan(text) {
  const grab = re => {
    const x = text.match(re);
    return x ? Math.round(Number(x[1].replace(/\./g, '').replace(',', '.')) * 100) : null;
  };
  const saldo = grab(/Saldo:\s*([\d.]+,\d+)/);
  const tilg = grab(/Tilg\.:\s*([\d.]+,\d+)/);
  const zins = grab(/Zins\/Entg:\s*([\d.]+,\d+)/);
  if (saldo === null || tilg === null || zins === null) return null;
  const start = text.match(/(\d{2}\.\d{2}\.\d{4})/);
  if (!start) return null;
  return { saldo, tilg, zins, periodYm: deDate(start[1]).slice(0, 7) };
}

const groupKeyOf = r => (r.partner || r.text).toLowerCase() + (r.cents < 0 ? '|out' : '|in');
/** Anzeige-Name einer Buchung: Empfänger, sonst Verwendungszweck, sonst Datum und Betrag. */
const groupLabel = r => r.partner
  || (r.text && r.text.replace(/[.\s]/g, '').length >= 3 ? r.text.slice(0, 60) : `Ohne Zweck · ${deShort(r.date)} ${money(r.cents)}`);

/** Fixkosten-Kandidaten: gleicher Betrag, im selben Monat, Monat fällig und noch nicht bestätigt.
 *  Zahlungen in den ersten Tagen können auch zum Vormonat gehören (prev: true, dann wird nachgefragt). */
function fixedCandidates(dateIso, cents, kind) {
  const amt = Math.abs(cents);
  const ymP = dateIso.slice(0, 7);
  const postDay = Number(dateIso.slice(8, 10));
  const prev = addMonths(ymP, -1);
  const out = [];
  for (const rec of live('recurring')) {
    if (rec.kind !== kind || rec.amount !== amt) continue;
    if (recurringDue(rec, ymP) && !(rec.actual && rec.actual[ymP])) out.push({ rec, ym: ymP, prev: false });
    if (postDay <= 7 && rec.day >= 24 && recurringDue(rec, prev) && !(rec.actual && rec.actual[prev])) out.push({ rec, ym: prev, prev: true });
  }
  return out;
}

const catNameOf = x => (catById(x.categoryId) || {}).name || 'Ohne Kategorie';

/** Vorschlag für eine Gutschrift: dieselbe Ausgabenkategorie wie bei früheren Zahlungen dieses Empfängers. */
function suggestRefund(label) {
  const l = label.toLowerCase();
  const rule = live('rules').find(x => x.sign === 'expense' && x.target !== 'transfer' && l.includes(x.match));
  const ruleCat = rule ? catById(rule.target) : null;
  if (ruleCat && ruleCat.kind === 'expense') return ruleCat;
  const past = live('entries')
    .filter(e => e.kind === 'expense' && e.categoryId && (e.note || '').toLowerCase() === l)
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  const pastCat = past ? catById(past.categoryId) : null;
  return pastCat && pastCat.kind === 'expense' ? pastCat : null;
}

/** Zuordnung ohne Rückfrage: Kredit-Rate, eigene Umbuchung, gemerkte Regel, sonst offen. */
function classifyPlain(r, ownIbans, sign) {
  const loan = r.text.includes('Tilg.:') ? parseLoan(r.text) : null;
  if (loan) return { type: 'loan', loan };
  if (r.counterIban && ownIbans.has(r.counterIban)) return { type: 'transfer' };
  const hay = (r.partner + ' ' + r.text).toLowerCase();
  const rule = live('rules').find(x => hay.includes(x.match) && (!x.sign || x.sign === sign));
  const ruleCat = rule ? live('categories').find(c => c.id === rule.target) : null;
  if (rule && (rule.target === 'transfer' || (ruleCat && ruleCat.kind === sign))) {
    return { type: rule.target === 'transfer' ? 'transfer' : 'auto', target: rule.target };
  }
  return { type: 'open' };
}

/** Schon importierte Fixkosten-Zahlungen, die noch als Buchung da sind (Dubletten). */
function findFixedDuplicates() {
  const out = [];
  const used = new Set();
  for (const e of live('entries')) {
    if (e.kind === 'transfer') continue;
    const cands = fixedCandidates(e.date, e.amount, e.kind)
      .filter(c => !c.prev && !used.has(c.rec.id + c.ym));
    if (!cands.length) continue;
    used.add(cands[0].rec.id + cands[0].ym);
    out.push({ entry: e, rec: cands[0].rec, ym: cands[0].ym });
  }
  return out;
}

function cleanFixedDuplicates(list) {
  for (const d of list) {
    const rec = findRec('recurring', d.rec.id);
    const en = findRec('entries', d.entry.id);
    if (!rec || !en || rec.actual && rec.actual[d.ym]) continue;
    rec.actual = { ...(rec.actual || {}), [d.ym]: { cents: en.amount, date: en.date, key: en.importKey || ('manuell-' + en.id) } };
    rec._dirty = true;
    rec.updatedAt = Date.now();
    en.deleted = true;
    en._dirty = true;
    en.updatedAt = Date.now();
  }
  persist();
}

function openImportReview(parsed, fileName, raw) {
  if (!live('categories').some(c => c.name === 'Erstattungen' && c.kind === 'income')) {
    state.categories.push({ id: uid(), name: 'Erstattungen', kind: 'income', color: '#9CCC65', budget: null, deleted: false, updatedAt: Date.now(), _dirty: true });
  }
  const ownIbans = new Set(live('accounts').map(a => a.iban).filter(Boolean));
  ownIbans.add(parsed.iban);
  const existingKeys = new Set(live('entries').map(e => e.importKey).filter(Boolean));
  live('recurring').forEach(rc => Object.values(rc.actual || {}).forEach(x => existingKeys.add(x.key)));
  // Manuell erfasste Buchungen ohne Umsatz-Verknüpfung
  const manualFree = live('entries').filter(e => !e.importKey && e.kind !== 'transfer');

  // Jede Zeile: fester Vorschlag (auto), Rückfrage (ask) oder normale Zuordnung (plain)
  const rows = [];
  let already = 0;
  for (const r of parsed.rows) {
    const key = [r.date, r.cents, r.counterIban, r.text].join('|');
    if (existingKeys.has(key)) { already++; continue; }
    const sign = r.cents < 0 ? 'expense' : 'income';
    const plain = classifyPlain(r, ownIbans, sign);

    const cands = fixedCandidates(r.date, r.cents, sign);
    const manual = manualFree.filter(e => e.kind === sign && e.amount === Math.abs(r.cents) && e.date === r.date);
    const options = [
      ...cands.map(c => ({
        value: 'fix:' + c.rec.id + '|' + c.ym, kind: 'fixed', rec: c.rec, ym: c.ym, prev: c.prev,
        label: `Fixkosten „${c.rec.note || catNameOf(c.rec)}“ · ${monthLabel(c.ym)}`,
      })),
      ...manual.map(e => ({
        value: 'man:' + e.id, kind: 'manual', entry: e,
        label: `Manuell erfasst: „${e.note || catNameOf(e)}“ · ${deShort(e.date)}`,
      })),
    ];
    if (!options.length) { rows.push({ r, key, plain }); continue; }
    // Eindeutig im selben Monat: still bestätigen. Alles andere fragen wir nach.
    const auto = options.length === 1 && options[0].kind === 'fixed' && !options[0].prev;
    if (auto) { rows.push({ r, key, plain, options, decision: options[0].value, ask: false }); continue; }
    const question = cands.length && manual.length ? 'Ist diese Zahlung schon eingetragen?'
      : cands.length ? 'Gehört diese Zahlung zu den Fixkosten?'
      : 'Ist diese Buchung schon eingetragen?';
    options.push({ value: 'new', kind: 'new', label: 'Nein, neue Buchung anlegen' });
    rows.push({ r, key, plain, options, decision: '', ask: true, question });
  }

  const gdec = new Map(); // Entscheidung je Empfänger, bleibt beim Neuzeichnen erhalten
  const erstattung = live('categories').find(c => c.name === 'Erstattungen' && c.kind === 'income');
  const remember = el('input', { type: 'checkbox', checked: true });
  const saveBtn = el('button', { type: 'button', class: 'primary' }, 'Übernehmen');
  const body = el('div', {});
  let resolved = [];
  let groups = new Map();

  /** Wendet die Entscheidungen an. Jede Fixkosten-Zahlung und jede manuelle Buchung nur einmal. */
  function resolveRows() {
    const claimedOcc = new Set();
    const claimedEntries = new Set();
    return rows.map(row => {
      const { r, key } = row;
      if (row.ask && row.decision === '') return { type: 'pending', r, key };
      const opt = row.options && row.options.find(o => o.value === row.decision);
      if (opt && opt.kind === 'fixed') {
        const k = opt.rec.id + opt.ym;
        if (!claimedOcc.has(k)) { claimedOcc.add(k); return { type: 'fixed', rec: opt.rec, ym: opt.ym, r, key }; }
      }
      if (opt && opt.kind === 'manual') {
        if (!claimedEntries.has(opt.entry.id)) { claimedEntries.add(opt.entry.id); return { type: 'linked', entry: opt.entry, r, key }; }
      }
      return { ...row.plain, r, key };
    });
  }

  function buildGroups() {
    const map = new Map();
    for (const it of resolved.filter(i => i.type === 'open')) {
      const gk = groupKeyOf(it.r);
      if (!map.has(gk)) {
        map.set(gk, { key: gk, label: groupLabel(it.r), count: 0, cents: 0, expense: it.r.cents < 0, decision: '', recurring: false });
      }
      const g = map.get(gk);
      g.count++;
      g.cents += it.r.cents;
    }
    for (const g of map.values()) {
      const saved = gdec.get(g.key);
      if (saved) Object.assign(g, saved);
      else if (!g.expense) { const s = suggestRefund(g.label); if (s) { g.decision = 'refund:' + s.id; g.suggested = true; } }
    }
    return map;
  }

  function paint() {
    resolved = resolveRows();
    groups = buildGroups();
    const count = t => resolved.filter(i => i.type === t).length;
    const pending = count('pending');

    const summary = el('p', { class: 'muted small' },
      `${count('auto')} automatisch zugeordnet · ${count('transfer')} Umbuchungen · ${count('loan')} Kredit-Raten · ${count('fixed')} Fixkosten bestätigt · ${count('linked')} manuell erfasst (verknüpft) · ${already} schon importiert` +
      (pending ? ` · ${pending} Fragen offen` : ''));

    const askNodes = rows.filter(row => row.ask).map(row => {
      const sel = el('select', { class: 'input', ...LOCK },
        el('option', { value: '' }, '— bitte wählen —'),
        ...row.options.map(o => el('option', { value: o.value }, o.label)));
      sel.value = row.decision;
      sel.addEventListener('change', () => { row.decision = sel.value; paint(); });
      return el('div', { class: 'grp' },
        el('div', { class: 'row-title' }, groupLabel(row.r)),
        el('div', { class: 'muted small' }, `${deShort(row.r.date)} · ${money(row.r.cents)}`),
        el('div', { class: 'small' }, row.question),
        sel);
    });

    const groupNodes = [...groups.values()].map(g => {
      const sel = el('select', { class: 'input', ...LOCK },
        el('option', { value: '' }, '— bitte wählen —'),
        el('option', { value: 'transfer' }, 'Umbuchung zwischen eigenen Konten'),
        el('option', { value: 'skip' }, 'Überspringen'),
        ...live('categories')
          .filter(c => c.kind === (g.expense ? 'expense' : 'income'))
          .sort((a, b) => a.name.localeCompare(b.name, 'de'))
          .map(c => el('option', { value: c.id }, c.name)),
        ...(g.expense ? [] : [el('optgroup', { label: 'Erstattung einer Ausgabe' },
          ...live('categories')
            .filter(c => c.kind === 'expense')
            .sort((a, b) => a.name.localeCompare(b.name, 'de'))
            .map(c => el('option', { value: 'refund:' + c.id }, c.name)))]));
      sel.value = g.decision;
      sel.addEventListener('change', () => {
        gdec.set(g.key, { decision: sel.value, recurring: g.recurring });
        paint();
      });
      const recCb = el('input', { type: 'checkbox' });
      recCb.checked = g.recurring;
      recCb.addEventListener('change', () => {
        gdec.set(g.key, { decision: g.decision, recurring: recCb.checked });
      });
      const postings = resolved.filter(i => i.type === 'open' && groupKeyOf(i.r) === g.key).map(i => i.r)
        .sort((x, y) => x.date.localeCompare(y.date));
      const detail = postings.slice(0, 3).map(r => `${deShort(r.date).slice(0, 5)} ${money(r.cents)}`).join(' · ')
        + (postings.length > 3 ? ` · +${postings.length - 3} weitere` : '');
      return el('div', { class: 'grp' },
        el('div', { class: 'row-title' }, g.label),
        el('div', { class: 'muted small' }, `${g.count}× · ${money(g.cents)}`),
        el('div', { class: 'muted small' }, detail),
        g.suggested ? el('div', { class: 'small' }, 'Vorschlag: als Erstattung bei dieser Kategorie buchen. Du kannst es ändern.') : null,
        sel,
        el('label', { class: 'small' }, recCb, ' monatlich wiederkehrend (als Fixkosten anlegen)'));
    });

    body.replaceChildren(
      summary,
      askNodes.length ? el('div', { class: 'label' }, 'Bitte bestätigen') : null,
      ...askNodes,
      groups.size ? el('div', { class: 'label' }, 'Diese Empfänger sind neu. Wohin sollen sie?') : null,
      ...groupNodes,
      groups.size ? el('label', { class: 'check' }, remember, ' Zuordnung für künftige Importe merken') : null);
    saveBtn.disabled = pending > 0 || [...groups.values()].some(g => g.decision === '');
  }

  saveBtn.addEventListener('click', () => {
    dlg.close();
    commitImport({ parsed, fileName, raw, items: resolved, groups, remember: remember.checked });
  });

  const dlg = el('dialog', { class: 'sheet wide sheet-scroll' },
    el('h2', {}, 'Kontoauszug prüfen'),
    el('p', { class: 'muted small' }, `${fileName} · Konto ····${parsed.iban.slice(-4)}`),
    body,
    el('div', { class: 'actions' },
      el('button', { type: 'button', onclick: () => dlg.close() }, 'Abbrechen'),
      saveBtn));
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  paint();
  showDialog(dlg);
}

// ---------- Doppelte Buchungen im Verlauf ----------

/** Paare mit gleichem Betrag, gleicher Art und im selben Monat, außer Paaren, die als „beide behalten“ markiert sind. */
/** Alle Posten, die doppelt sein können: Einträge und gebuchte Fixkosten. */
function dupItems() {
  const items = [];
  for (const e of live('entries')) {
    items.push({ id: e.id, src: 'entry', table: 'entries', recId: e.id, keep: e.keep || [],
      kind: e.kind, amount: e.amount, ym: ymOf(e), date: e.date, categoryId: e.categoryId, note: e.note, method: e.method });
  }
  for (const r of live('recurring')) {
    for (const [ym, act] of Object.entries(r.actual || {})) {
      items.push({ id: 'fx:' + r.id + ':' + ym, src: 'fixed', table: 'recurring', recId: r.id, ym, keep: r.keep || [],
        kind: r.kind, amount: act.cents, date: act.date, categoryId: r.categoryId, note: r.note, method: r.method });
    }
  }
  return items;
}

/** Paare mit gleichem Betrag, gleicher Art und im selben Monat, außer Paaren, die als „beide behalten“ markiert sind. */
function findDuplicatePairs() {
  const groups = new Map();
  for (const it of dupItems()) {
    if (it.kind === 'transfer') continue;
    const k = [it.kind, it.amount, it.ym].join('|');
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(it);
  }
  const pairs = [];
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    list.sort((a, b) => a.date.localeCompare(b.date));
    for (let i = 0; i + 1 < list.length; i++) {
      const a = list[i];
      const b = list[i + 1];
      if (a.keep.includes(b.id) || b.keep.includes(a.id)) continue;
      pairs.push([a, b]);
    }
  }
  return pairs;
}

function keepBoth(a, b) {
  const now = Date.now();
  for (const [x, other] of [[a, b], [b, a]]) {
    const rec = findRec(x.table, x.recId);
    if (!rec) continue;
    rec.keep = [...(rec.keep || []), other.id];
    rec._dirty = true;
    rec.updatedAt = now;
  }
  persist();
}

/** Löschen bei einem Eintrag; bei einer Fixkosten-Buchung wird der Haken entfernt, der Eintrag bleibt. */
function deleteDupItem(x) {
  if (x.src === 'entry') { remove('entries', x.recId); return; }
  const r = findRec('recurring', x.recId);
  if (!r) return;
  const act = { ...(r.actual || {}) };
  delete act[x.ym];
  update('recurring', r.id, { actual: act });
}

function dupCard(x, onDelete) {
  const cat = catById(x.categoryId);
  const [y, m, d] = x.date.split('-');
  const isTransfer = x.kind === 'transfer';
  const title = x.note || (isTransfer ? 'Umbuchung' : (cat ? cat.name : 'Ohne Kategorie'));
  const sub = [cat && x.note ? cat.name : null, x.src === 'fixed' ? 'Fixkosten (gebucht)' : (METHOD_LABELS[x.method] || null)].filter(Boolean).join(' · ');
  return el('div', { class: 'dup-card' },
    el('div', { class: 'dup-head' },
      isTransfer ? dot(null, '#9E9E9E', '⇄') : dot(cat),
      el('div', { class: 'grow' },
        el('div', { class: 'row-title' }, title),
        el('div', { class: 'muted small' }, sub))),
    el('div', { class: 'between' },
      el('span', { class: 'muted small' }, `${d}.${m}.${y}`),
      el('strong', { class: x.kind === 'income' ? 'pos' : (isTransfer ? 'muted' : 'neg') }, money(x.amount))),
    el('button', { type: 'button', class: 'wide', onclick: onDelete },
      x.src === 'fixed' ? 'Als nicht gebucht setzen' : 'Diese löschen'));
}

function openDuplicateReview() {
  const body = el('div', {});
  const dlg = el('dialog', { class: 'sheet wide sheet-scroll' },
    el('h2', {}, 'Doppelte Buchungen'),
    body,
    el('div', { class: 'actions' },
      el('button', { type: 'button', onclick: () => dlg.close() }, 'Schließen')));
  dlg.addEventListener('close', () => dlg.remove());

  function paint() {
    const pairs = findDuplicatePairs();
    if (!pairs.length) {
      body.replaceChildren(el('p', {}, 'Keine doppelten Buchungen mehr gefunden.'));
      return;
    }
    const [a, b] = pairs[0];
    body.replaceChildren(
      el('p', { class: 'muted small' }, `Noch ${pairs.length} ${pairs.length === 1 ? 'Paar' : 'Paare'} zu prüfen. Gleicher Betrag, gleiche Art, im selben Monat.`),
      el('div', { class: 'dup-pair' },
        dupCard(a, () => { deleteDupItem(a); paint(); }),
        dupCard(b, () => { deleteDupItem(b); paint(); })),
      el('button', { type: 'button', class: 'wide', onclick: () => { keepBoth(a, b); paint(); } }, 'Beide behalten'));
  }

  document.body.append(dlg);
  paint();
  showDialog(dlg);
}

/** Wie Strg+F5: alte Zwischenspeicher der App wegwerfen und neu laden. Die Daten bleiben erhalten. */
async function hardReload() {
  try {
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }
    if (window.caches) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
  } catch (e) { /* ohne Erfolg trotzdem neu laden */ }
  location.replace(location.pathname + '?neu=' + Date.now());
}

function commitImport(ctx) {
  const { parsed, fileName, raw, items, groups, remember } = ctx;

  let account = live('accounts').find(a => a.iban === parsed.iban);
  if (!account) {
    account = { id: uid(), name: 'DKB Girokonto', type: 'giro', iban: parsed.iban, deleted: false, updatedAt: Date.now(), _dirty: true };
    state.accounts.push(account);
  }

  let kredit = live('categories').find(c => c.name === 'Kredit' && c.kind === 'expense');
  if (!kredit && items.some(i => i.type === 'loan')) {
    kredit = { id: uid(), name: 'Kredit', kind: 'expense', color: '#8D6E63', budget: null, deleted: false, updatedAt: Date.now(), _dirty: true };
    state.categories.push(kredit);
  }

  let created = 0;
  let transfers = 0;
  for (const it of items) {
    const r = it.r;
    if (it.type === 'fixed') {
      // Fixkosten-Zahlung bestätigt: echter Betrag und Datum werden am Monat gespeichert
      const rec = findRec('recurring', it.rec.id);
      if (rec) {
        rec.actual = { ...(rec.actual || {}), [it.ym]: { cents: Math.abs(r.cents), date: r.date, key: it.key } };
        rec._dirty = true;
        rec.updatedAt = Date.now();
      }
      continue;
    }
    if (it.type === 'linked') {
      // Manuelle Buchung wird mit dem Umsatz verknüpft, damit sie nicht doppelt entsteht
      it.entry.importKey = it.key;
      it.entry._dirty = true;
      it.entry.updatedAt = Date.now();
      continue;
    }
    let kind;
    let categoryId = null;
    let note = (r.partner || r.text).slice(0, 120);
    let ym = null;
    const method = r.text.startsWith('VISA') ? 'card' : 'transfer';

    if (it.type === 'loan') {
      kind = 'expense';
      categoryId = kredit.id;
      ym = it.loan.periodYm;
      note = 'Rate Immobilienkredit';
    } else if (it.type === 'transfer') {
      kind = 'transfer';
    } else {
      const target = it.type === 'auto' ? it.target : groups.get(groupKeyOf(r)).decision;
      if (target === 'transfer') {
        kind = 'transfer';
      } else {
        if (!target || target === 'skip') continue;
        const isRefund = target.startsWith('refund:');
        kind = isRefund ? 'refund' : (r.cents < 0 ? 'expense' : 'income');
        categoryId = isRefund ? target.slice('refund:'.length) : target;
      }
    }
    if (kind === 'transfer') transfers++;

    const entry = {
      id: uid(),
      kind,
      amount: Math.abs(r.cents),
      categoryId,
      date: r.date,
      note,
      method,
      accountId: kind === 'transfer' && r.cents > 0 ? null : account.id,
      toAccountId: kind === 'transfer' && r.cents > 0 ? account.id : null,
      importKey: it.key,
      deleted: false,
      updatedAt: Date.now(),
      _dirty: true,
    };
    if (ym && ym !== r.date.slice(0, 7)) entry.ym = ym;
    state.entries.push(entry);
    created++;
  }

  for (const it of items.filter(i => i.type === 'loan')) {
    const l = it.loan;
    const exists = live('loans').find(x => x.ym === l.periodYm && x.iban === it.r.counterIban);
    if (!exists) {
      state.loans.push({
        id: uid(), ym: l.periodYm, iban: it.r.counterIban,
        saldo: l.saldo, tilg: l.tilg, zins: l.zins, rate: l.tilg + l.zins,
        deleted: false, updatedAt: Date.now(), _dirty: true,
      });
    }
  }

  if (parsed.balance) {
    // Kontostand aus dem Auszug ist der neue Ausgangspunkt, spätere Buchungen werden live verrechnet
    if (!account.anchorDate || parsed.balance.date >= account.anchorDate) {
      account.anchorDate = parsed.balance.date;
      account.anchorCents = parsed.balance.cents;
      account._dirty = true;
      account.updatedAt = Date.now();
    }
  }

  if (remember) {
    for (const g of groups.values()) {
      if (!g.decision || g.decision === 'skip' || g.decision.startsWith('refund:') || g.label.startsWith('Ohne Zweck')) continue;
      const match = g.label.toLowerCase();
      const sign = g.expense ? 'expense' : 'income';
      if (live('rules').some(x => x.match === match && x.sign === sign)) continue;
      state.rules.push({
        id: uid(), match, target: g.decision, sign,
        deleted: false, updatedAt: Date.now(), _dirty: true,
      });
    }
  }

  // Wiederkehrende Kosten: als Fixkosten ab dem Monat nach dem letzten Posten anlegen
  for (const g of groups.values()) {
    if (!g.recurring || !g.decision || g.decision === 'skip' || g.decision === 'transfer' || g.decision.startsWith('refund:')) continue;
    const last = items.filter(i => i.type === 'open' && groupKeyOf(i.r) === g.key)
      .map(i => i.r).sort((x, y) => y.date.localeCompare(x.date))[0];
    if (!last) continue;
    const [yy, mm] = last.date.slice(0, 7).split('-').map(Number);
    const startYm = mm === 12 ? `${yy + 1}-01` : `${yy}-${String(mm + 1).padStart(2, '0')}`;
    state.recurring.push({
      id: uid(), kind: last.cents < 0 ? 'expense' : 'income', amount: Math.abs(last.cents),
      categoryId: g.decision, method: last.text.startsWith('VISA') ? 'card' : 'transfer',
      day: Number(last.date.slice(8, 10)), startYm, endYm: null, note: g.label, accountId: account.id,
      deleted: false, updatedAt: Date.now(), _dirty: true,
    });
  }

  statements.unshift({
    id: uid(), name: fileName, iban: parsed.iban, periodYm: parsed.periodYm,
    count: created, raw, savedAt: Date.now(),
  });
  saveStatements();

  tab = 'accounts';
  persist();
  alert(`${created} Buchungen übernommen, davon ${transfers} Umbuchungen.`);
}

// ---------- Sichern und Wiederherstellen ----------

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = el('a', { href: url, download: filename });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportData() {
  downloadBlob(JSON.stringify(state, null, 2), `ausgaben-${todayIso()}.json`, 'application/json');
}

/** CSV mit Semikolon und deutschem Dezimalkomma, damit Excel es direkt öffnet. */
function exportCsv() {
  const q = v => '"' + String(v).replace(/"/g, '""') + '"';
  const fmt = cents => (cents / 100).toFixed(2).replace('.', ',');
  const catName = id => (catById(id) ? catById(id).name : 'Ohne Kategorie');
  const kindName = k => (k === 'income' ? 'Einnahme' : k === 'transfer' ? 'Umbuchung' : 'Ausgabe');
  const rows = [];

  for (const e of live('entries')) {
    rows.push([e.date, kindName(e.kind), fmt(e.amount), e.kind === 'transfer' ? '' : catName(e.categoryId), e.note || '', 'nein']);
  }
  for (const r of live('recurring')) {
    const last = r.endYm && r.endYm < todayYm() ? r.endYm : todayYm();
    for (const ym of monthsBetween(r.startYm, last)) {
      if (!recurringDue(r, ym)) continue;
      rows.push([dateIn(ym, r.day), kindName(r.kind), fmt(r.amount), catName(r.categoryId), r.note || '', 'ja']);
    }
  }
  rows.sort((a, b) => a[0].localeCompare(b[0]));

  const lines = [['Datum', 'Art', 'Betrag', 'Kategorie', 'Notiz', 'Fixkosten'], ...rows]
    .map(cols => cols.map(q).join(';'));
  downloadBlob('﻿' + lines.join('\r\n'), `ausgaben-${todayIso()}.csv`, 'text/csv;charset=utf-8');
}

async function restoreData(event) {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data.categories) || !Array.isArray(data.entries)) throw new Error('ungültig');
    if (!confirm('Die aktuellen Daten werden durch die Sicherung ersetzt. Fortfahren?')) return;
    state = normalize(data, true);
    persist();
  } catch (e) {
    alert('Die Datei passt nicht zur App.');
  }
}

async function importCsv(event) {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    const raw = await file.text();
    const parsed = parseDkb(raw);
    openImportReview(parsed, file.name, raw);
  } catch (e) {
    alert('Der Kontoauszug konnte nicht gelesen werden: ' + e.message);
  }
}

const restoreInput = el('input', { type: 'file', accept: 'application/json', hidden: true, onchange: restoreData });
const csvInput = el('input', { type: 'file', accept: '.csv,text/csv', hidden: true, onchange: importCsv });

// ---------- Start ----------

// ---------- Zurück-Taste (Android) ----------
// Jede Ebene (Dialog, Unterseite, Tab außer Übersicht) ist ein Eintrag im Verlauf.
// Zurück schließt die oberste Ebene, statt die App zu beenden.
const navStack = [];
let ignorePop = 0;

function pushNav(entry) {
  navStack.push(entry);
  history.pushState({ ausgaben: navStack.length }, '');
}

function popNav(entry) {
  const i = navStack.lastIndexOf(entry);
  if (i === -1) return;
  if (i === navStack.length - 1) {
    navStack.pop();
    ignorePop++;
    history.back();
  } else {
    navStack.splice(i, 1);
  }
}

window.addEventListener('popstate', () => {
  if (ignorePop > 0) { ignorePop--; return; }
  const top = navStack.pop();
  if (top) top.close();
});

/** Öffnet einen Dialog und merkt ihn im Zurück-Verlauf. */
function showDialog(dlg) {
  dlg.showModal();
  const entry = { close: () => { if (dlg.open) dlg.close(); } };
  pushNav(entry);
  dlg.addEventListener('close', () => popNav(entry), { once: true });
}

let tabEntry = null;
let groupEntry = null;

/** Wechsel der Hauptreiter. Ein Tab außer der Übersicht ist eine Zurück-Ebene. */
function setTab(t) {
  if (groupEntry) { const g = groupEntry; groupEntry = null; popNav(g); }
  settingsGroup = null;
  tab = t;
  tipText = '';
  if (t !== 'overview' && !tabEntry) {
    tabEntry = { close: () => { tabEntry = null; tab = 'overview'; render(); } };
    pushNav(tabEntry);
  }
  if (t === 'overview' && tabEntry) { const e = tabEntry; tabEntry = null; popNav(e); }
  render();
  window.scrollTo(0, 0);
}

function openGroup(key) {
  settingsGroup = key;
  if (!groupEntry) {
    groupEntry = { close: () => { groupEntry = null; settingsGroup = null; render(); } };
    pushNav(groupEntry);
  }
  render();
  window.scrollTo(0, 0);
}

function closeGroup() {
  if (groupEntry) { const g = groupEntry; groupEntry = null; popNav(g); }
  settingsGroup = null;
  render();
}

// ---------- Akzentfarbe (pro Gerät, wie in der Familien-App) ----------
const ACCENT_KEY = 'ausgaben-accent';
const ACCENT_PRESETS = [
  ['Standard', ''],
  ['Grün', '#3f9d5b'],
  ['Blau', '#2f7fc1'],
  ['Violett', '#7b5cc4'],
  ['Rot', '#c94a42'],
  ['Bernstein', '#c28a1c'],
  ['Petrol', '#1f8f94'],
  ['Pink', '#c2487f'],
  ['Braun', '#8a6446'],
  ['Anthrazit', '#5a6b75'],
];

function currentAccent() {
  try {
    const a = localStorage.getItem(ACCENT_KEY);
    return a && /^#[0-9a-f]{6}$/i.test(a) ? a : '';
  } catch (e) { return ''; }
}

/** Systemleisten oben und unten: schwarz im Dunkelmodus, weiß im Hellmodus. Nicht einstellbar. */
function syncBarColor() {
  const t = document.documentElement.dataset.theme;
  const dark = t === 'dark' || (t !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', dark ? '#000000' : '#ffffff'));
}

function applyAccent(hex) {
  try {
    if (hex) localStorage.setItem(ACCENT_KEY, hex);
    else localStorage.removeItem(ACCENT_KEY);
  } catch (e) { /* ohne Speicher nur bis zum Neuladen */ }
  if (hex) document.documentElement.style.setProperty('--accent', hex);
  else document.documentElement.style.removeProperty('--accent');
}

function accentSection() {
  const current = currentAccent();
  const custom = el('input', {
    type: 'color',
    class: 'acc-custom',
    value: current || '#4caf50',
    'aria-label': 'Eigene Farbe',
    oninput: e => { applyAccent(e.target.value); render(); },
  });
  return el('div', {},
    el('h3', {}, 'Hauptfarbe'),
    el('p', { class: 'muted small' }, 'Farbe für Knöpfe, Auswahl und Akzente. Gilt für dieses Gerät.'),
    el('div', { class: 'acc-choice', role: 'radiogroup', 'aria-label': 'Hauptfarbe' },
      ACCENT_PRESETS.map(([label, hex]) => el('button', {
        type: 'button',
        class: 'acc-opt' + ((hex || '') === current ? ' on' : ''),
        role: 'radio',
        'aria-label': label,
        title: label,
        style: hex ? { background: hex } : { background: 'linear-gradient(135deg, #4caf50 50%, #66bb6a 50%)' },
        onclick: () => { applyAccent(hex); render(); },
      }))),
    el('label', { class: 'acc-own' }, 'Eigene Farbe ', custom));
}

function init() {
  try { applyTheme(localStorage.getItem(THEME_KEY) || 'auto'); } catch (e) { /* Standard */ }
  applyAccent(currentAccent());
  syncBarColor();
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncBarColor);

  document.querySelectorAll('nav button[data-tab]').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
  document.getElementById('fab').addEventListener('click', () => {
    openEntryDialog(null, tab === 'fixed');
  });
  document.getElementById('navadd').addEventListener('click', () => {
    openEntryDialog(null, tab === 'fixed');
  });
  document.body.append(restoreInput, csvInput);
  render();

  window.addEventListener('online', runSync);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) runSync(); });
  setInterval(() => { if (!document.hidden) runSync(); }, 60000);
  runSync();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* Offline-Betrieb ist optional */ });
  }
}

init();
