import { ENGLISH_COURSE, CHINESE_COURSE } from './curriculum-data.js';
export const BRAND = 'Max & Keys';
const keyboardGroups = [
  ['home', 'A place to begin', 'F、J 与空格', 'fj', false],
  ['home-dk', 'A little duet', '加入 D 和 K', 'dk', false],
  ['home-sl', 'Finding a rhythm', '加入 S 和 L', 'sl', false],
  ['home-a', 'Meet the neighbours', '加入 A 和分号', 'a;', false],
  ['reach-ru', 'A small stretch', '食指向上：R、U', 'ru', false],
  ['reach-ei', 'A little higher', '中指向上：E、I', 'ei', false],
  ['reach-wo', 'Window seats', '无名指向上：W、O', 'wo', false],
  ['reach-qp', 'The outer edges', '小指向上：Q、P', 'qp', false],
  ['reach-ty', 'Across the middle', '食指中央：T、Y', 'ty', false],
  ['lower-vm', 'Soft steps', '向下寻找：V、M', 'vm', false],
  ['lower-cn', 'New paths', '加入 C、N', 'cn', false],
  ['lower-xb', 'Little bridges', '加入 X、B', 'xb', false],
  ['lower-zg', 'Almost home', '加入 Z、G、H', 'zgh', false],
  ['numbers', 'Count the moments', '数字 0–9', '0123456789', false],
  ['punctuation', 'Pause & finish', '句号、逗号与问号', ',.?', false],
  ['capitals', 'A capital idea', 'Shift 与大写字母', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', true],
];
let keys = '';
export const KEY_LESSONS = keyboardGroups.map(([id, title, subtitle, newKeys, caseSensitive], i) => {
  keys += newKeys;
  return {
    id: 'key-' + id,
    title,
    subtitle,
    kind: 'keys',
    index: i,
    keys: keys + ' ',
    newKeys,
    caseSensitive,
    stage: i < 4 ? '起步' : i < 9 ? '向上探索' : i < 13 ? '向下探索' : '自由表达',
    goal: i === 0 ? '用左右食指找到 F 和 J，拇指轻按空格。' : '只学一点新内容，也复习熟悉的键。',
  };
});
// Original theme-based language courses. The learning path is words -> sentences -> articles.
export const ENGLISH_UNITS = ENGLISH_COURSE;
export const CHINESE_UNITS = CHINESE_COURSE;
const modeTitles = { words: '词汇积累', sentences: '短语与句子', story: '文章阅读' };
const modeGoals = {
  words: '认识词语的意思，留意拼写，再把它打出来。',
  sentences: '从实用搭配到完整句子，练习准确表达。',
  story: '读一篇完整文章，观察细节，再想想为什么。',
};
export const ENGLISH_LESSONS = ENGLISH_UNITS.flatMap((u, i) =>
  ['words', 'sentences', 'story'].map(mode => ({
    id: `en-${u.id}-${mode}`,
    kind: 'english',
    mode,
    unit: u.id,
    chapter: i + 1,
    title: u.title,
    subtitle: u.subtitle,
    goal: modeGoals[mode],
    caseSensitive: mode !== 'words',
  })),
);
const pinyinLesson = {
  id: 'zh-pinyin',
  title: 'Little sounds',
  subtitle: '拼音与键盘',
  kind: 'chinese',
  ime: false,
  goal: '先练熟拼音字母，再使用中文输入法。',
  texts: ['mao', 'shu', 'hua', 'yun', 'xiao', 'peng you', 'xue xi', 'kuai le'],
};
function chineseId(id, mode) {
  if (id === 'room' && mode === 'words') return 'zh-words';
  if (id === 'room' && mode === 'sentences') return 'zh-sentence';
  if (id === 'seeds' && mode === 'story') return 'zh-story';
  return `zh-${id}-${mode}`;
}
export const CHINESE_LESSONS = [
  pinyinLesson,
  ...CHINESE_UNITS.flatMap((u, i) =>
    ['words', 'sentences', 'story'].map(mode => ({
      id: chineseId(u.id, mode),
      kind: 'chinese',
      mode,
      unit: u.id,
      chapter: i + 1,
      title: u.title,
      subtitle: u.subtitle,
      goal: modeGoals[mode],
      ime: true,
      story: mode === 'story',
    })),
  ),
];
export const TEST_LESSONS = [
  {
    id: 'test-30',
    kind: 'test',
    title: 'A gentle check-in',
    subtitle: '30 秒 · 基准键',
    seconds: 30,
    keys: 'asdfjkl ',
    goal: '只和自己的同类练习比较，先打准，再打快。',
  },
  {
    id: 'test-60',
    kind: 'test',
    title: 'Finding your flow',
    subtitle: '60 秒 · 常见词',
    seconds: 60,
    goal: '真实键盘输入，不显示下一个键的位置。',
  },
  {
    id: 'test-edit',
    kind: 'edit',
    title: 'Make it right',
    subtitle: '检查与修改',
    goal: '这次错误会保留在文字里。用退格修正，再按 Enter 提交。',
  },
];
export const LESSONS = [...KEY_LESSONS, ...ENGLISH_LESSONS, ...CHINESE_LESSONS, ...TEST_LESSONS];
// Three card series, twelve cards each.
export const POOLS = [
  { tier: 1, title: 'Hoops', subtitle: '篮球球星', cost: 90, color: 'hoops' },
  { tier: 2, title: 'Goal', subtitle: '足球球星', cost: 90, color: 'goal' },
  { tier: 3, title: 'Pups', subtitle: '小狗系列', cost: 130, color: 'pups' },
];
// [English name, Chinese name, one-line story], twelve per series.
// Star cards carry real players' names; their art shows back-view toy figures with a number only,
// never a face, team crest or sponsor.
const CARD_DATA = [
  ['Michael Jordan', '迈克尔·乔丹', '“飞人”，六次总冠军。'],
  ['Kobe Bryant', '科比·布莱恩特', '五次总冠军，后仰跳投是招牌。'],
  ['LeBron James', '勒布朗·詹姆斯', 'NBA 历史总得分第一。'],
  ['Stephen Curry', '斯蒂芬·库里', '历史三分球命中数第一。'],
  ['Yao Ming', '姚明', '2002 年状元，入选名人堂。'],
  ['Kevin Durant', '凯文·杜兰特', '身高臂长，四届得分王。'],
  ['Giannis Antetokounmpo', '扬尼斯·阿德托昆博', '“字母哥”，2021 年总冠军。'],
  ['Nikola Jokić', '尼古拉·约基奇', '会传球的中锋，三届 MVP。'],
  ['Luka Dončić', '卢卡·东契奇', '来自斯洛文尼亚，擅长后撤步。'],
  ["Shaquille O'Neal", '沙奎尔·奥尼尔', '“大鲨鱼”，四次总冠军。'],
  ['Allen Iverson', '阿伦·艾弗森', '“答案”，变向运球快如闪电。'],
  ['Victor Wembanyama', '维克托·文班亚马', '法国新星，2023 年状元。'],
  ['Lionel Messi', '梅西', '2022 年世界杯冠军，八座金球。'],
  ['Cristiano Ronaldo', 'C 罗', '五座金球奖，头球又高又准。'],
  ['Kylian Mbappé', '姆巴佩', '19 岁就拿到世界杯冠军。'],
  ['Erling Haaland', '哈兰德', '来自挪威，进球像机器一样准。'],
  ['Neymar', '内马尔', '巴西队历史射手王，花式过人。'],
  ['Pelé', '贝利', '“球王”，三次世界杯冠军。'],
  ['Diego Maradona', '马拉多纳', '1986 年带阿根廷拿下世界杯。'],
  ['Zinedine Zidane', '齐达内', '1998 年世界杯冠军，转身优雅。'],
  ['David Beckham', '贝克汉姆', '任意球划出“圆月弯刀”。'],
  ['Luka Modrić', '莫德里奇', '克罗地亚中场，2018 年金球奖。'],
  ['Son Heung-min', '孙兴慜', '英超金靴，亚洲第一人。'],
  ['Wu Lei', '武磊', '中国前锋，曾在西甲进球。'],
  ['Frisbee Max', '接飞盘的 Max', '飞盘还没落地，Max 已经起跳。'],
  ['Shiba keeper', '柴犬小守门', '什么球都别想从它身边过去。'],
  ['Corgi dash', '柯基短腿跑', '腿短没关系，频率够快。'],
  ['Golden captain', '金毛队长', '永远第一个摇尾巴欢迎队友。'],
  ['Husky break', '哈士奇快攻', '一上场就停不下来。'],
  ['Spotty referee', '斑点裁判', '叼着哨子，公平第一。'],
  ['Poodle cheer', '泰迪啦啦队', '个子最小，声音最大。'],
  ['Collie coach', '边牧教练', '战术板上画满了路线。'],
  ['Nap time', '午睡时间', '训练完，抱着球睡着了。'],
  ['Bone treat', '骨头奖励', '认真训练的奖励最香。'],
  ['Rainy practice', '雨天训练', '下雨也不缺席。'],
  ['Champion Max', '冠军 Max', '集齐所有伙伴，Max 戴上金牌。'],
];
export const CARDS = CARD_DATA.map(([name, zh, story], n) => ({
  id: `max-${Math.floor(n / 12) + 1}-${n % 12}`,
  tier: Math.floor(n / 12) + 1,
  index: n % 12,
  name,
  zh,
  story,
  number: String(n + 1).padStart(2, '0'),
}));
