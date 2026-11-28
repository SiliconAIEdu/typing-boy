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
  { tier: 1, title: 'Hoops', subtitle: '篮球系列', cost: 90, color: 'hoops' },
  { tier: 2, title: 'Goal', subtitle: '足球系列', cost: 90, color: 'goal' },
  { tier: 3, title: 'Pups', subtitle: '小狗系列', cost: 130, color: 'pups' },
];
// [English name, Chinese name, one-line story], twelve per series.
const CARD_DATA = [
  ['Nothing but net', '空心入网', '球没碰到篮筐，只听见“唰”的一声。'],
  ['Dribble master', '运球高手', '眼睛看前方，球自己会回到手里。'],
  ['From downtown', '三分线外', '站得越远，越要投得稳。'],
  ['Fast break', '快攻', '抢到球就跑，一步都不停。'],
  ['The assist', '助攻', '把球传给位置更好的队友。'],
  ['Rebound', '篮板球', '没进不要紧，再抢回来。'],
  ['Free throw', '罚球线', '深呼吸，像练习时一样投。'],
  ['New sneakers', '新球鞋', '系紧鞋带，今天也要全力跑。'],
  ['The whistle', '哨声', '哨声一响，比赛开始。'],
  ['Scoreboard', '记分牌', '一分一分追，总能追上。'],
  ['Captain', '队长袖标', '队长是最先鼓励大家的人。'],
  ['Champions', '冠军奖杯', '每一次训练，都刻在奖杯上。'],
  ['Free kick', '弧线任意球', '绕过人墙，飞进死角。'],
  ['Goalkeeper', '守门员', '最后一道防线，眼里只有球。'],
  ['Kick-off', '开球', '哨声响起，比赛开始了。'],
  ['Corner kick', '角球', '球从角旗飞来，大家一起跳。'],
  ['Header', '头球', '看准落点，用额头顶出去。'],
  ['Dribble', '带球过人', '左一晃，右一晃，就过去了。'],
  ['The cross', '传中', '好球要送到队友脚下。'],
  ['Penalty', '点球', '十二码，只有你和守门员。'],
  ['The goal', '球进了', '球网晃动的那一刻最开心。'],
  ['Training cones', '训练标志桶', '绕桶一百次，脚下才听话。'],
  ['Yellow card', '黄牌', '犯错了就改，下次更干净。'],
  ['Golden ball', '金球', '属于最努力的那个人。'],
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
