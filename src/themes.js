// Wording and collection for Max & Keys. The game has a single look (comic stickers).
import { POOLS, CARDS } from './content.js';

export const THEME = {
  id: 'max',
  mascot: 'Max',
  animal: '小狗',
  tagline: 'PLAY HARD, TYPE SMART',
  heroTitle: '小小键盘，<br>大大的赛场<span>。</span>',
  heroText: '先热身，再上场。<br>每打准一个键，都算一次好球。',
  heroLabel: '你的最佳队友',
  packBrand: 'MAX & KEYS',
  packCaption: 'NEW TEAMMATE',
  finishes: ['球场贴纸', '闪亮贴纸', '金边贴纸'],
  rarities: ['普通', '闪亮', '金边'],
  // Card series painted as a 3 × 4 atlas (twelve square cells, row by row).
  atlases: { 1: './public/art/hoops.webp', 2: './public/art/goal.webp', 3: './public/art/pups.webp' },
  pools: POOLS,
  cards: CARDS,
};
