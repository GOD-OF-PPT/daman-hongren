import type { EditionId, Locale } from '../config/site';

export interface EditionSpec {
  id: EditionId;
  numeralZh: string;
  numeralEn: string;
  name: Record<Locale, string>;
  shortName: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  themeColor: string;
  colorScheme: 'light' | 'dark';
  palette: {
    name: Record<Locale, string>;
    hex: string;
  }[];
  typography: Record<Locale, string>;
  gridStructure: Record<Locale, string>;
  readingRhythm: Record<Locale, string>;
  designRationale: Record<Locale, string>;
  bestFor: Record<Locale, string>;
  wireframeType: 'scroll' | 'stele' | 'mist' | 'sutra' | 'swiss';
}

export const EDITIONS: Record<EditionId, EditionSpec> = {
  dongshan: {
    id: 'dongshan',
    numeralZh: '壹',
    numeralEn: '01',
    name: {
      zh: '东山卷轴 · 当代博物志版',
      en: 'East Mountain Scroll · Museum Monograph',
    },
    shortName: {
      zh: '东山卷轴',
      en: 'Scroll',
    },
    subtitle: {
      zh: '宣纸留白 × 竖排法语 × 宋版眉批双栏',
      en: 'Xuan Rice Paper × Vertical Calligraphy × Song Marginalia Grid',
    },
    themeColor: '#F5F1E8',
    colorScheme: 'light',
    palette: [
      { name: { zh: '古宣纸白', en: 'Aged Xuan' }, hex: '#F5F1E8' },
      { name: { zh: '松烟墨黑', en: 'Pine Ink' }, hex: '#1A1917' },
      { name: { zh: '黄梅烟灰', en: 'Mist Ash' }, hex: '#666157' },
      { name: { zh: '朱砂印泥', en: 'Cinnabar' }, hex: '#B83B2B' },
    ],
    typography: {
      zh: '宋体衬线主文 + 竖排直书核心偈句 + 无衬线极细索引眉标',
      en: 'Classical serif prose paired with vertical Chinese calligraphy spine & micro sans metadata',
    },
    gridStructure: {
      zh: '非对称 12 栏博物画册网格（3 栏固定卷次导航 + 9 栏阅读主脊与边栏眉批）',
      en: 'Asymmetric 12-column exhibition grid (3-col sticky chapter rail + 9-col reading spine & marginalia)',
    },
    readingRhythm: {
      zh: '温润克制、起承转合如展卷品茗，兼顾东方典籍仪轨与现代网页可读性',
      en: 'Measured, tactile museum cadence balancing Song-dynasty book poise with modern legibility',
    },
    designRationale: {
      zh: '以「留白即自性」为构图母题：首屏将三十字法语以传统竖排直书悬置右侧，配朱砂「东山法门」印章，与左侧现代横排导读构成古今对话。正文章节以卷壹至卷陆展开，保留古籍「眉批」侧栏，让深度释义与现实镜鉴自然错落，是最具普适收藏感的默认旗舰版式。',
      en: 'Built around negative space as visual stillness: the 30-character admonition hangs vertically beside an authentic cinnabar seal while modern horizontal commentary opens opposite it. Chapter folios and margin annotations unify scholarly depth with effortless readability—making it our flagship default.',
    },
    bestFor: {
      zh: '品牌主站默认发布、文化专题深度阅读、桌面与移动全端均衡传播',
      en: 'Canonical flagship homepage, cultural monograph readership, and balanced desktop/mobile sharing',
    },
    wireframeType: 'scroll',
  },
  stele: {
    id: 'stele',
    numeralZh: '贰',
    numeralEn: '02',
    name: {
      zh: '摩崖碑刻 · 拓片金石版',
      en: 'Tang Stone Stele · Ink Rubbing & Gold Leaf',
    },
    shortName: {
      zh: '摩崖碑刻',
      en: 'Stele',
    },
    subtitle: {
      zh: '墨石拓片黑底 × 三十字碑格矩阵 × 鎏金细线',
      en: 'Basalt Ink Rubbing × Carved Character Matrix × Bronze-Gold Hairlines',
    },
    themeColor: '#111210',
    colorScheme: 'dark',
    palette: [
      { name: { zh: '玄石拓黑', en: 'Basalt Ink' }, hex: '#111210' },
      { name: { zh: '碑室深岩', en: 'Chamber Slate' }, hex: '#181916' },
      { name: { zh: '碑文粉白', en: 'Chalk Stone' }, hex: '#ECE8DF' },
      { name: { zh: '古铜鎏金', en: 'Gilded Bronze' }, hex: '#C8A464' },
    ],
    typography: {
      zh: '高对比碑刻宋体阵列 + 巨幅等宽序数（01–06）+ 零圆角直角线框',
      en: 'High-contrast monumental serif in stone matrix grids + oversized tabular numerals + zero-radius borders',
    },
    gridStructure: {
      zh: '建筑石室切分网格（0px 圆角、1px 外露石线、碑格矩阵首屏 + 双栏对比石龛）',
      en: 'Architectural stone-chamber grid (0px radius, exposed 1px mortar rules, inscribed matrix hero)',
    },
    readingRhythm: {
      zh: '肃穆、深沉、如夜登黄梅古刹观摩唐碑，强化「生死事大」的警醒重量',
      en: 'Solemn and weighty—like reading a Tang-dynasty stone inscription by lamplight, underscoring existential urgency',
    },
    designRationale: {
      zh: '取材唐代石刻拓片与金缮美学：以深玄石色收拢外界喧嚣，将弘忍大师三十字法语逐字镌刻入 1px 碑格矩阵中，配建筑裁切十字准星与古铜鎏金高光。摒弃一切廉价发光渐变，仅凭明度对比、石刻秩序与大字序数营造庄严感，适合夜间深度沉思。',
      en: 'Inspired by Tang stone rubbings and kintsugi restraint: deep basalt absorbs distraction while every character of the gatha sits inside an engraved hairline stone grid framed by architectural crop-marks. Free of flashy gradients, its gravity comes purely from contrast, proportion, and gold-leaf accents.',
    },
    bestFor: {
      zh: '偏爱深色沉浸阅读的访客、夜间思辨体验、艺术与建筑向审美群体',
      en: 'Dark-mode contemplative readers, architectural minimalism enthusiasts, and late-night deep reflection',
    },
    wireframeType: 'stele',
  },
  mist: {
    id: 'mist',
    numeralZh: '叁',
    numeralEn: '03',
    name: {
      zh: '山门晨雾 · 留白散文志版',
      en: 'Mountain Morning Mist · Contemplative Zine',
    },
    shortName: {
      zh: '山门晨雾',
      en: 'Mist Zine',
    },
    subtitle: {
      zh: '霜白青苔 × 单轴经行慢读 × 水墨山影分隔',
      en: 'Alabaster & Moss × Centered Walking-Meditation Spine × Ink-Wash Horizons',
    },
    themeColor: '#FAF9F5',
    colorScheme: 'light',
    palette: [
      { name: { zh: '晨雾霜白', en: 'Morning Mist' }, hex: '#FAF9F5' },
      { name: { zh: '山门青苔', en: 'Pine Moss' }, hex: '#36493B' },
      { name: { zh: '远岫淡青', en: 'Celadon Wash' }, hex: '#E8EEE8' },
      { name: { zh: '暖炭深灰', en: 'Warm Charcoal' }, hex: '#232623' },
    ],
    typography: {
      zh: '舒朗行距（1.95）中轴宋体 + 诗意题记 + 极轻字重标题',
      en: 'Generous 1.95 line-height centered serif essay column + poetic epigraphs + whisper-light display titles',
    },
    gridStructure: {
      zh: '单轴呼吸式长文脊柱（68ch 黄金阅读宽度 + 宽幅 1040px 浮出沉思卡 + 山岚水墨 SVG 分章）',
      en: 'Centered single-spine slow-reading layout (68ch prose measure + wide breakout reflection bands + ink-wash mountain dividers)',
    },
    readingRhythm: {
      zh: '轻盈、松弛、如经行松林雾气之中，用极大段间留白放慢数字阅读的焦躁心率',
      en: 'Airy and unhurried—like walking meditation through Huangmei pines, intentionally slowing digital scroll velocity',
    },
    designRationale: {
      zh: '受当代独立人文期刊（Kinfolk / 东京禅意画册）启发，以大尺度垂直留白作为「心理缓冲带」。章节之间以定制双峰山雾水墨矢量剪影过渡，正文始终锚定在舒适的中轴阅读通道内，只在「四句精解」与「个人进阶四阶」处适度向外舒展，消除信息压迫感。',
      en: 'Drawing from slow-press literary journals, generous vertical breathing intervals act as psychological space between insights. Custom ink-wash silhouettes of Huangmei’s Twin Peaks divide chapters while keeping body copy anchored in a calm central measure.',
    },
    bestFor: {
      zh: '长文深度共鸣、心灵成长与禅修社群、移动端顺滑沉浸阅读',
      en: 'Long-form contemplative essay readers, mindfulness communities, and serene mobile reading',
    },
    wireframeType: 'mist',
  },
  sutra: {
    id: 'sutra',
    numeralZh: '肆',
    numeralEn: '04',
    name: {
      zh: '经折对读 · 雕版注疏版',
      en: 'Concertina Sutra · Dual-Pane Commentary',
    },
    shortName: {
      zh: '经折对读',
      en: 'Sutra Desk',
    },
    subtitle: {
      zh: '檀香纸色 × 四周双栏鱼尾 × 左经右注并行书案',
      en: 'Sandalwood Parchment × Woodblock Double Borders × Pinned Sutra / Scrolling Exegesis',
    },
    themeColor: '#EFE5D2',
    colorScheme: 'light',
    palette: [
      { name: { zh: '檀香经纸', en: 'Sandalwood' }, hex: '#EFE5D2' },
      { name: { zh: '象牙内页', en: 'Folio Ivory' }, hex: '#F9F4E9' },
      { name: { zh: '胡桃古墨', en: 'Walnut Ink' }, hex: '#241A13' },
      { name: { zh: '雕版赭框', en: 'Ochre Frame' }, hex: '#966233' },
    ],
    typography: {
      zh: '古籍雕版书框 + 经典「鱼尾」中缝饰纹 + 经文与疏注双层级排版',
      en: 'Woodblock double-rule frame + classical fish-tail folio mark + primary-text vs. gloss hierarchy',
    },
    gridStructure: {
      zh: '左右并行研读桌面（左侧吸顶锁定四句经文原典，右侧滚动展开溯源、疏解、传记与现代启示）',
      en: 'Dual-pane scholar desk (sticky left sutra folio holding the 4 clauses while right commentary scrolls alongside)',
    },
    readingRhythm: {
      zh: '严谨、沉浸、对照感极强，无论读到哪一段现实分析都能一眼回望原典法语',
      en: 'Scholarly and anchored—readers always keep Hongren’s original four clauses in view while studying modern applications',
    },
    designRationale: {
      zh: '致敬唐宋雕版经折装与经典注疏传统（经在左、注在右）：外框采用古籍「四周双边」线条与版心「鱼尾」标记，桌面端左侧常驻经文四句对照卡，右侧如经折逐页展开义理、东山史略与个人修行框架，兼具仪式感与研究工具属性。',
      en: 'Paying homage to Tang-Song woodblock concertina sutras and classical commentary layouts, double-bordered folios house a sticky primary-text pane on the left while exegesis, biography, and personal development commentary unfold on the right.',
    },
    bestFor: {
      zh: '佛学/哲学研读者、对照精读与教学讲解、偏爱古籍书卷质感的用户',
      en: 'Philosophical study, teaching and side-by-side textual comparison, and lovers of classical bookcraft',
    },
    wireframeType: 'sutra',
  },
  swiss: {
    id: 'swiss',
    numeralZh: '伍',
    numeralEn: '05',
    name: {
      zh: '破迷显性 · 先锋网格海报版',
      en: 'Awakening Manifesto · Swiss Exhibition Grid',
    },
    shortName: {
      zh: '先锋海报',
      en: 'Swiss Grid',
    },
    subtitle: {
      zh: '纯白炭黑极简冲突 × 外露模数网格 × 信号朱红焦点',
      en: 'Gallery White vs. Carbon Black × Exposed Structural Grid × Signal Vermilion',
    },
    themeColor: '#FFFFFF',
    colorScheme: 'light',
    palette: [
      { name: { zh: '美术馆白', en: 'Gallery White' }, hex: '#FFFFFF' },
      { name: { zh: '纯炭墨黑', en: 'Carbon Black' }, hex: '#0A0A0A' },
      { name: { zh: '信号朱红', en: 'Signal Red' }, hex: '#D92B1E' },
      { name: { zh: '冷灰格线', en: 'Grid Gray' }, hex: '#E2E2DF' },
    ],
    typography: {
      zh: '超大紧行距展览海报标题 × 极细等宽索引标签 × 强烈黑白反转对照块',
      en: 'Oversized tight-leading exhibition poster typography × crisp mono index tags × stark inverted contrast blocks',
    },
    gridStructure: {
      zh: '瑞士国际主义可见 1px 模数网格 + 全宽四句横向条带 + 黑白对立分屏（求福田 vs 明自性）',
      en: 'Exposed 1px Swiss modular grid + full-bleed 4-clause index strip + inverted black/white split contrasting Merit vs. Self-Nature',
    },
    readingRhythm: {
      zh: '锐利、破执、直截了当，以当代美术馆海报的视觉张力呼应禅宗「直指人心」的当头棒喝',
      en: 'Incisive, unsentimental, and bold—translating Chan’s direct thunderclap into contemporary exhibition graphics',
    },
    designRationale: {
      zh: '打破「传统文化网站必仿古做旧」的刻板印象！借鉴瑞士平面设计与当代东京/台北美术馆特展海报，以纯白、纯黑与高饱和朱红建构锋利视觉秩序，尤其将「求福田（白底）」与「明自性（纯黑反白）」并置切分，直观呈现弘忍大师打破执念的思想锋芒。',
      en: 'Rejecting the cliché that Eastern philosophy must look antique, this edition translates Chan’s fearless directness into Swiss modernist typography—splitting “Conditioned Merit” (pure white) directly against “Awakened Self-Nature” (pure carbon black) with vermilion precision.',
    },
    bestFor: {
      zh: '设计师/创作者/科技从业者受众、青年破圈传播、当代哲思展演风格',
      en: 'Designers, technologists, contemporary cultural audiences, and bold editorial storytelling',
    },
    wireframeType: 'swiss',
  },
};
