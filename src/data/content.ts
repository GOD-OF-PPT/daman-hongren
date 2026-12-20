import type { Locale } from '../config/site';

export interface ClauseItem {
  id: string;
  index: string;
  originalZh: string;
  clauseText: string;
  pinyinOrGloss: string;
  conceptTag: string;
  headline: string;
  summary: string;
  commentary: string;
  keyTerm: string;
  keyTermMeaning: string;
}

export interface ComparisonRow {
  dimension: string;
  meritSeeking: string;
  selfNature: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  detail: string;
}

export interface InnovationPillar {
  code: string;
  title: string;
  classicalRef: string;
  description: string;
}

export interface ModernDiagnosis {
  id: string;
  numeral: string;
  tag: string;
  title: string;
  illusion: string;
  diagnosis: string;
  awakeningShift: string;
}

export interface GrowthStage {
  step: string;
  chineseSeal: string;
  title: string;
  subtitle: string;
  hongrenPrinciple: string;
  narrative: string;
  practiceCue: string;
}

export interface ContemplativeMirror {
  id: string;
  label: string;
  question: string;
  deludedReflexTitle: string;
  deludedReflex: string;
  awakenedTurnTitle: string;
  awakenedTurn: string;
  dailyPracticeTitle: string;
  dailyPractice: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DharmaContent {
  locale: Locale;
  ui: {
    skipToContent: string;
    siteTitleShort: string;
    navOrigin: string;
    navExegesis: string;
    navMaster: string;
    navModern: string;
    navGrowth: string;
    navFaq: string;
    navEditions: string;
    navDeployment: string;
    switchLangLabel: string;
    switchLangShort: string;
    editionLabel: string;
    copyQuoteBtn: string;
    copyQuoteDone: string;
    scrollPrompt: string;
    folioWord: string;
    meritColumnLabel: string;
    natureColumnLabel: string;
    dimensionLabel: string;
    illusionLabel: string;
    awakeningLabel: string;
    practiceLabel: string;
    allEditionsCta: string;
    deploymentCta: string;
    colophonNote: string;
  };
  hero: {
    eyebrow: string;
    sourceCitation: string;
    headline: string;
    fullQuote: string;
    verticalLines: string[];
    scripturalContinuation: string;
    translationNoteLabel: string;
    translationNote: string;
    lead: string;
    sealPrimary: [string, string, string, string];
    sealSecondary: [string, string, string, string];
  };
  origin: {
    chapterIndex: string;
    chapterLabel: string;
    title: string;
    epigraph: string;
    marginaliaTitle: string;
    marginaliaBody: string;
    paragraphs: string[];
    dialogueBox: {
      heading: string;
      context: string;
      shenxiuLabel: string;
      shenxiuVerse: string;
      huinengLabel: string;
      huinengVerse: string;
      takeaway: string;
    };
  };
  exegesis: {
    chapterIndex: string;
    chapterLabel: string;
    title: string;
    intro: string;
    clauses: ClauseItem[];
    matrixTitle: string;
    matrixSubtitle: string;
    comparisonRows: ComparisonRow[];
  };
  master: {
    chapterIndex: string;
    chapterLabel: string;
    title: string;
    lifespan: string;
    epithet: string;
    portraitCaption: string;
    intro: string;
    timeline: TimelineEvent[];
    treatiseTitle: string;
    treatiseQuote: string;
    treatiseCommentary: string;
    innovations: InnovationPillar[];
  };
  modern: {
    chapterIndex: string;
    chapterLabel: string;
    title: string;
    intro: string;
    diagnoses: ModernDiagnosis[];
  };
  growth: {
    chapterIndex: string;
    chapterLabel: string;
    title: string;
    intro: string;
    orderingPrinciple: {
      badge: string;
      title: string;
      formula: string;
      paragraphs: string[];
    };
    stagesTitle: string;
    stages: GrowthStage[];
    mirrorsTitle: string;
    mirrorsIntro: string;
    mirrors: ContemplativeMirror[];
  };
  faq: {
    chapterIndex: string;
    chapterLabel: string;
    title: string;
    items: FaqItem[];
  };
}

export const SITE_CONTENT: Record<Locale, DharmaContent> = {
  zh: {
    locale: 'zh',
    ui: {
      skipToContent: '跳至正文内容',
      siteTitleShort: '大满弘忍 · 东山法门',
      navOrigin: '偈句溯源',
      navExegesis: '逐句精解',
      navMaster: '五祖弘忍',
      navModern: '现实意义',
      navGrowth: '个人发展与悟解',
      navFaq: '义理问答',
      navEditions: '五式排版备选',
      navDeployment: '域名与部署方案',
      switchLangLabel: '切换至英文版',
      switchLangShort: 'EN',
      editionLabel: '版式切换',
      copyQuoteBtn: '复制原典法语',
      copyQuoteDone: '已复制弘忍大师原典法语与出处',
      scrollPrompt: '展卷深读',
      folioWord: '卷',
      meritColumnLabel: '只求福田（外求有漏）',
      natureColumnLabel: '明见自性（内明无漏）',
      dimensionLabel: '对照维度',
      illusionLabel: '当代外求幻象',
      awakeningLabel: '破迷转向',
      practiceLabel: '日常践履锚点',
      allEditionsCta: '对比全部五份排版设计方案',
      deploymentCta: '查看 Google Workspace 域名与 Cloudflare 部署指南',
      colophonNote:
        '典据《六祖坛经·行由品第一》及《最上乘论》。本网站专注东方禅宗哲学与当代个人心智觉醒的文化研究，默认中文阅读，支持双语切换与五式排版品鉴。',
    },
    hero: {
      eyebrow: '禅宗五祖 · 大满弘忍大师 · 唐·黄梅东山法门',
      sourceCitation: '录自《六祖大师法宝坛经·行由品第一》',
      headline: '自性若迷，福何可救？',
      fullQuote:
        '吾向汝说，世人生死事大，汝等终日只求福田，不求出离生死苦海；自性若迷，福何可救？',
      verticalLines: [
        '吾向汝说，世人生死事大，',
        '汝等终日只求福田，',
        '不求出离生死苦海；',
        '自性若迷，福何可救？',
      ],
      scripturalContinuation:
        '「汝等各去，自看智慧，取自本心般若之性，各作一偈，来呈吾看。若悟大意，付汝衣法，为第六代祖。」',
      translationNoteLabel: '英文典译参照',
      translationNote:
        '“For people of this world, the matter of birth and death is momentous. Yet all day long you seek only fields of merit, never striving to emerge from the bitter sea of birth and death. If your own true nature remains deluded, how could mere blessings ever save you?”',
      lead: '一千三百余年前，唐代黄梅东山寺内，五祖弘忍向千余名学人掷出这记惊雷。它既非否定行善与建功立业，而是直刺人类最隐秘的生存错觉：当我们终日积攒财富、头衔、人脉与外在安全感，却对「我是谁、心为何所动」一无所知时，再丰厚的「福田」，也无法救赎一颗迷失的心。',
      sealPrimary: ['东', '山', '法', '门'],
      sealSecondary: ['大', '满', '弘', '忍'],
    },
    origin: {
      chapterIndex: '01',
      chapterLabel: '卷壹 · 溯源',
      title: '黄梅东山的一声棒喝：这句法语从何而来？',
      epigraph: '「一言惊破千僧梦，直启南能北秀宗。」',
      marginaliaTitle: '典籍版本注记',
      marginaliaBody:
        '此段开示见载于《六祖坛经》敦煌本、惠昕本与宗宝本之首品（〈行由品〉），是五祖弘忍晚年择选传法衣钵、开启中国禅宗「直指人心，见性成佛」黄金时代的总序幕。',
      paragraphs: [
        '唐高宗咸亨年间（约公元 661—672 年），湖北黄梅冯茂山（又称东山）聚集了来自大江南北的千余名僧俗求道者。在五祖弘忍大师（601—674）数十年的耕耘下，东山寺不再是深山隐修的孤庵，而是天下闻名的禅法重镇。然而，道场日盛之时，弘忍却敏锐地察觉到一个危险的倾斜：许多学人日复一日忙于诵经仪轨、布施修造、博取名望与来世福报，却渐渐遗忘了学禅最根本的命脉——彻见本心、勘破生死烦恼。',
        '于是，自知法缘将尽、亟需付嘱衣钵的弘忍大师召集全山门人，没有铺陈繁复的经院注疏，而是用近乎白描的口语直呼其前：「吾向汝说，世人生死事大，汝等终日只求福田，不求出离生死苦海；自性若迷，福何可救？」短短三十余字，如明镜照骨，把「向外求福」与「向内见性」之间的分水岭彻底划开。',
        '紧接着，五祖下达了一道彻底改变东亚思想史的考题：让众人各自观照内心本具的般若智慧，作一首呈心偈。正是这道由「自性若迷，福何可救」引发的叩问，催生了神秀「时时勤拂拭」与惠能「本来无一物」的千古对偈，最终促成三更密授《金刚经》与六祖南传，使禅宗成为真正扎根中华大地的精神脊梁。',
      ],
      dialogueBox: {
        heading: '由此语激荡出的东山双偈公案',
        context:
          '五祖抛下「自性若迷，福何可救」的雷霆之问后，东山门下两位最具代表性的修行者交出了截然不同却彼此映照的答卷：',
        shenxiuLabel: '上座神秀 · 渐修观照偈',
        shenxiuVerse: '身是菩提树，心如明镜台。时时勤拂拭，勿使惹尘埃。',
        huinengLabel: '行者惠能 · 顿悟自性偈',
        huinengVerse: '菩提本无树，明镜亦非台。本来无一物，何处惹尘埃？',
        takeaway:
          '神秀重「功夫与警觉」，惠能直指「本体与空明」；而开启这场千年对话的真正钥匙，正是弘忍大师先破除「只求福田」的外求惯性，将目光从身外拉回「自性本心」。',
      },
    },
    exegesis: {
      chapterIndex: '02',
      chapterLabel: '卷贰 · 精解',
      title: '三十字逐句拆解：从「生死事大」到「福何可救」',
      intro:
        '弘忍大师的这句开示并非松散的劝世格言，而是一条层层递进、毫无退路的思想链条：先点明人生的终极紧迫性，再诊断众生的日常盲区，进而揭示困境的实质，最后给出颠覆性的根源反问。',
      clauses: [
        {
          id: 'clause-1',
          index: '第一句',
          originalZh: '吾向汝说，世人生死事大',
          clauseText: '吾向汝说，世人生死事大',
          pinyinOrGloss: 'wú xiàng rǔ shuō，shì rén shēng sǐ shì dà',
          conceptTag: '终极紧迫感 · 破除麻木',
          headline: '以师者直语唤醒沉睡，直面生命的有限与无常',
          summary: '「吾向汝说」是当面截断一切客套的郑重托付；「生死事大」是整个禅宗修行的总前提。',
          commentary:
            '在佛法与东方哲思中，「生死」包含双重维度：一期生命的有限无常（终将谢幕的肉身与时间），以及念念迁流、贪嗔痴交替起伏的「心理生死」。世人往往将琐碎得失视为天大的事，却对「生命有限、心念常迷」这一真正的大事视而不见。弘忍起笔便立下最高优先级，逼迫听者从日常惯性中骤然惊醒。',
          keyTerm: '生死事大',
          keyTermMeaning:
            '既是生命终极归宿的根本叩问，也是当下每一念在执著与焦虑中生灭轮转的现实处境。',
        },
        {
          id: 'clause-2',
          index: '第二句',
          originalZh: '汝等终日只求福田',
          clauseText: '汝等终日只求福田',
          pinyinOrGloss: 'rǔ děng zhōng rì zhǐ qiú fú tián',
          conceptTag: '外求惯性 · 有漏福业',
          headline: '揭露「终日」忙于向外囤积筹码的隐蔽陷阱',
          summary: '关键字在「终日」与「只求」——并非不许修福，而是批判把全部心力都抵押在身外报偿上。',
          commentary:
            '「福田」（梵文 Puṇyakṣetra）原指如农田播种般能生福报的善业对象（敬田、恩田、悲田）。布施、积善、建立功业本属好事，但若心怀交易盘算，终日只求顺遂、庇佑、名利与人天福报，这类善果属于「有漏福业」——如同往漏水的容器里不停注水，福报享用之时便是消耗殆尽之始，永远无法带来彻底的安稳。',
          keyTerm: '福田（有漏福报）',
          keyTermMeaning:
            '依赖外在条件与回报机制换取的顺境、财富、赞誉与庇佑；有生必有灭，不能从根本止息痛苦。',
        },
        {
          id: 'clause-3',
          index: '第三句',
          originalZh: '不求出离生死苦海',
          clauseText: '不求出离生死苦海',
          pinyinOrGloss: 'bù qiú chū lí shēng sǐ kǔ hǎi',
          conceptTag: '错把牢笼作园林 · 止痛非治本',
          headline: '忙着装潢牢笼的墙壁，却忘记寻找走出去的门',
          summary: '当人只追求「在焦虑里活得更体面」，却从未想过超越焦虑本身的制造机制，便深陷苦海。',
          commentary:
            '苦海之所以成海，并非因为外部风暴永不停歇，而是内心「渴求抓取—恐惧失去—再度抓取」的循环没有尽头。只求福田的人，本质上是在苦海里拼命把自己的小船镀金：顺风时傲慢膨胀，逆浪时惊惶失措。弘忍点破这一盲区——真正的自由不是把痛苦包装得豪华，而是看穿痛苦生起的根源并从中抽身。',
          keyTerm: '出离苦海',
          keyTermMeaning:
            '不是消极逃避现实世界，而是从「被情绪、执念与外物牵着鼻子走」的被动轮回中夺回心智主权。',
        },
        {
          id: 'clause-4',
          index: '第四句',
          originalZh: '自性若迷，福何可救？',
          clauseText: '自性若迷，福何可救？',
          pinyinOrGloss: 'zì xìng ruò mí，fú hé kě jiù',
          conceptTag: '千古雷音 · 归本明心',
          headline: '若主体本身陷入糊涂，一切外在丰饶反而可能成为枷锁',
          summary: '全偈的灵魂反问：外在的「福」只是被使用的工具与资源，无法替迷失的「心」作出清醒选择。',
          commentary:
            '「自性」（本心、佛性、本来面目）是人内在原本清净、具备觉知与洞察力的心智本源。若这面明镜蒙尘昏昧，看不清欲望、傲慢与偏见，那么更多的财富只会放大焦虑，更高的地位只会招致更深的猜忌，再大的顺境在无常来临时也顷刻倾覆。福报可以改善外境，却救不了迷失的主体；唯独「自性觉醒」，方能让一切顺逆境都成为成长的资粮。',
          keyTerm: '自性',
          keyTermMeaning:
            '不被外部标签定义、不随顺逆境生灭的本觉清明；认识它、守住它，即是禅宗所说的「见性」。',
        },
      ],
      matrixTitle: '义理对照：只求福田 vs 明见自性',
      matrixSubtitle: '五祖弘忍并非在「福」与「慧」之间制造二元对立，而是厘清何者为本、何者为末。',
      comparisonRows: [
        {
          dimension: '心力指向',
          meritSeeking: '向外索取：期待环境、贵人、神明、头衔或财富赐予安全感',
          selfNature: '向内觉察（回光返照）：看清念头起落与欲望结构，向本心要定力',
        },
        {
          dimension: '底层驱动',
          meritSeeking: '匮乏感与交易心理：「我付出了善行或努力，世界理应回报我顺遂」',
          selfNature: '清明与担当：如实看见因缘规律，做事本身即是价值与修行',
        },
        {
          dimension: '面对无常与逆境',
          meritSeeking: '极度脆弱：一旦福报减损、行业震荡或失去掌声，便陷入崩塌与怨怼',
          selfNature: '内在稳固：外境如浮云聚散，而觉知如明月长照，逆境反成磨刀石',
        },
        {
          dimension: '与财富事功的关系',
          meritSeeking: '被福报反噬：拥有越多，越害怕失去，沦为资产与名声的看守者',
          selfNature: '以慧摄福：资源与成就成为利己利人的澄明工具，得之不狂、失之不乱',
        },
        {
          dimension: '最终归宿',
          meritSeeking: '有漏循环：短暂满足后立刻生出更高等级的焦虑与比较',
          selfNature: '自在解脱：于烟火日常中得大安心，真正步出心理的生死苦海',
        },
      ],
    },
    master: {
      chapterIndex: '03',
      chapterLabel: '卷叁 · 祖师',
      title: '大满弘忍大师（601—674）：缔造「东山法门」的禅宗五祖',
      lifespan: '公元 601 年（隋仁寿元年）— 公元 674 年（唐上元元年）',
      epithet: '唐代宗敕谥「大满禅师」，世称五祖弘忍、黄梅大师',
      portraitCaption: '湖北黄梅冯茂山 · 东山五祖寺法脉源头',
      intro:
        '在禅宗从印度东来走向中国本土成熟的历史坐标上，五祖弘忍是一座承前启后的巍峨桥梁。在他之前，禅者多沿袭头陀行脚、深山独居；在他之后，禅法彻底融入人间农作、日常劳作与士庶众生之心，最终绽放出「一花开五叶」的盛唐气象。',
      timeline: [
        {
          year: '601 年',
          title: '生于黄梅，沉静慈悯',
          detail:
            '生于蕲州黄梅（今湖北黄梅）周氏之家。史传其幼年即气度沉稳、少言寡欲，见众生苦厄常怀悲悯，乡里呼为奇童。',
        },
        {
          year: '约 607 年',
          title: '七岁投四祖道信，四十余年昼劳夜禅',
          detail:
            '遇四祖大医道信大师（580—651）于黄梅双峰山，蒙其印可收为弟子。此后四十余载，弘忍「昼则混迹驱给，夜便坐摄至晓」——白天与杂役僧众一同耕作负重、毫无矜骄，夜晚则端坐澄心直至天明。',
        },
        {
          year: '651 年',
          title: '承继衣钵，开创「东山法门」',
          detail:
            '四祖道信圆寂后，弘忍继承禅宗第五代祖位。因求法者云集双峰山已难容纳，遂移锡东面冯茂山（东山），创立影响深远的「东山法门」，四海学人归之如市，号称「东山法门，法宝渊源」。',
        },
        {
          year: '651—674 年',
          title: '固辞帝诏，传法十方，著《最上乘论》',
          detail:
            '唐高宗慕其道风，屡诏入京供养，弘忍以山林适性为由固辞不往，保持了禅宗独立于皇权之外的精神风骨。门下英才辈出，既有学识渊博的神秀，亦有目不识丁却直彻本源的惠能，以及法如、慧安、玄赜等「十大弟子」。',
        },
        {
          year: '674 年',
          title: '安详坐化，敕谥「大满禅师」',
          detail:
            '唐上元元年（674）二月，预知时至，安坐而逝，世寿七十四。后唐代宗感念其法化功德，敕谥「大满禅师」，塔名「法雨」。',
        },
      ],
      treatiseTitle: '五祖核心心法：《最上乘论》（又称《修心要论》）',
      treatiseQuote:
        '「夫修道之本体，须识当身心本来清净，不生不灭，无有分别。自性圆满清净之心，此是本师，乃胜念十方诸佛。……譬如日光，本来常明，只为云雾所覆，不得显现；若能了然守本真心，妄念云尽，慧日即现。」',
      treatiseCommentary:
        '如果说《六祖坛经》里的「自性若迷，福何可救」是破除迷执的利剑，那么弘忍亲述的《最上乘论》便是立本修心的明灯。他提出极简却极其深邃的「守本真心」法门：真正的觉醒不是向外拼凑一个不存在的完美自我，而是像拨开遮蔽太阳的浮云一样，持续觉察、看守并信任那颗原本清澈、不被情绪劫持的真心。',
      innovations: [
        {
          code: '01 · 思想革新',
          title: '从《楞伽经》转向《金刚经》，直指「守本真心」',
          classicalRef: '《最上乘论》',
          description:
            '承接四祖道信，正式以《金刚经》的「无住生心」与「守本真心」化繁为简，摆脱繁琐的经院名相，让普通人也能直探心源。',
        },
        {
          code: '02 · 生活禅风',
          title: '奠基「农禅并重」，打通修行与世间劳作',
          classicalRef: '《楞伽师资记》',
          description:
            '带领千余僧众自耕自食，将砍柴、舂米、耕田与观心融为一体——这正是他批评「只求福田」却绝不提倡逃避劳动的根本原因：工作本身就是炼心道场。',
        },
        {
          code: '03 · 破除门第',
          title: '不问出身贵贱，唯以「见性」为唯一准绳',
          classicalRef: '《六祖坛经》',
          description:
            '面对来自岭南、不识文字的舂米行者惠能，弘忍顶住山门众望，力排资历与学历偏见，传付衣钵，树立了中国文化史上「唯真唯悟、不唯名位」的典范。',
        },
      ],
    },
    modern: {
      chapterIndex: '04',
      chapterLabel: '卷肆 · 现实',
      title: '千年回响：为什么当代人比古人更需要听懂这句话？',
      intro:
        '把目光从唐代黄梅拉回 21 世纪的都市屏幕前。今天很少有人再把「求福田」挂在嘴边，但我们每天都在用更精密的算法、更昂贵的消费、更疯狂的日程表，重复着完全相同的心理剧本。',
      diagnoses: [
        {
          id: 'modern-1',
          numeral: '现 象 壹',
          tag: '绩优主义与数字福田',
          title: '把存款、KPI、粉丝数与履历标签，当成对抗焦虑的「电子福田」',
          illusion:
            '我们潜意识里相信：只要攒够某个数字、升到某个职级、拿到某个名校或头部大厂背书，人生就会自动进入「绝对安全区」。',
          diagnosis:
            '这正是当代最隐蔽的「终日只求福田」。然而现实无数次证明，当内在自我认同完全外包给资产负债表与社会掌声时，阈值只会水涨船高——拥有一百万时怕跌回五十万，拿到高位后怕被更年轻的人替代。数字在涨，心却更慌。',
          awakeningShift:
            '财富与专业成就是值得尊重的世间果实，但绝不是心灵的锚点。先建立不依赖头衔的内在稳态，数字才能真正为你所用，而非反过来奴役你。',
        },
        {
          id: 'modern-2',
          numeral: '现 象 贰',
          tag: '功利化祈福与疗愈消费',
          title: '用「交易思维」对待心灵成长：求捷径、求好运、不求照见自己',
          illusion:
            '转发锦鲤、打卡寺庙求偏财、囤积上百门未曾践行的知识付费课程，把精神追求也当成「投入产出比」的祈福交易。',
          diagnosis:
            '弘忍早就一针见血地指出这种交易心态的脆弱性：凡是建立在「请外界替我改命」之上的安慰剂，一旦遭遇裁员、疾病、关系破裂或市场周期下行，就会瞬间失效，甚至让人陷入更深的无力与犬儒。',
          awakeningShift:
            '真正的精神成长从不需要神化外物，而是敢于诚实凝视自己的恐惧、执念、虚荣与短板——看见病根的那一刻，疗愈才真正开始。',
        },
        {
          id: 'modern-3',
          numeral: '现 象 叁',
          tag: '「终日」奔忙作为存在逃避',
          title: '用高密度忙碌与信息投喂，麻醉对「生死事大」的根本追问',
          illusion:
            '排满每一小时的日程、用短视频填满每一秒空隙，以为只要跑得足够快，空虚与迷茫就追不上自己。',
          diagnosis:
            '留意五祖用的那个词——「终日」。现代人最擅长的不是懒惰，而是「用战术上的极度勤奋掩盖战略与存在上的彻底失焦」。我们在无休止的待办清单里消耗掉最宝贵的十年，却从未停下来问过：这究竟是我想要的人生，还是被环境推着走的惯性剧本？',
          awakeningShift:
            '每天留出哪怕十五分钟不被算法与日程占据的静默时间，直面真正重要却不紧急的人生大问题，比盲目加速十倍更有力量。',
        },
        {
          id: 'modern-4',
          numeral: '现 象 肆',
          tag: 'AI 时代的算力杠杆与心智主权',
          title: '工具与 AI 可以无限放大「外在福田」，却无法替你守护「自性清明」',
          illusion:
            '技术革命带来前所未有的生产力杠杆，仿佛只要掌握最新工具与效率外挂，一切人生难题都会迎刃而解。',
          diagnosis:
            '技术是中性放大器。如果驾驶者的内心是迷乱、短视、充满匮乏感与盲从的（「自性若迷」），那么 AI 和资本杠杆只会让人以十倍速制造噪音、追逐伪需求、在信息洪流里丧失独立判断。外在能力越强大，内在觉察的缺位就越危险。',
          awakeningShift:
            '在人人都能调用顶级算力的时代，最稀缺的竞争力恰恰回到东方禅宗最古老的命题：清醒的自我认知、独立的价值定力，以及不被情绪与热潮卷走的深度专注。',
        },
      ],
    },
    growth: {
      chapterIndex: '05',
      chapterLabel: '卷伍 · 悟解',
      title: '个人发展与悟解之道：在烟火尘劳中「以慧摄福」',
      intro:
        '很多人初读「汝等终日只求福田……自性若迷，福何可救」，容易滑向一种误解：是不是应该躺平避世、放弃事业与个人成长？恰恰相反——五祖弘忍本人「昼劳夜禅」四十余年、兴建东山道场、泽被千年，他最反对的正是空谈虚玄的逃避。这一句法语给现代个人发展最珍贵的启示，是重新确立「成长的底层秩序」。',
      orderingPrinciple: {
        badge: '底层秩序 · 福慧之序',
        title: '自性清明是「1」，外在福田与事功是后面的「0」',
        formula: '自性觉悟（1） × 专业精进与世间福田（000…） = 真正稳固且自由的人生复利',
        paragraphs: [
          '个人发展从来包含两条轨道：外轨道是技能升级、财富积累、关系协作与社会贡献（即现代意义上的「修福田」）；内轨道是认知破局、情绪主权、价值澄清与存在觉醒（即弘忍所说的「明自性」）。',
          '大多数人的痛苦在于颠倒了次序：在「1」尚未立稳之前，拼命堆砌后面的「0」。于是升职加薪后依然惶恐，创业成功后反而迷失方向，关系亲密时却充满控制欲——因为主体本身还在「迷」中。反过来，当你把「自性清明」确立为人生的第一个「1」，事业打拼不再是为了证明自己值得被爱，财富增长不再伴随病态焦虑；你既能在世间全力以赴、精进成事，又能在成败起伏中保持如镜般的澄澈与自由。这就是禅宗「福慧双修，以慧摄福」的真正含义。',
        ],
      },
      stagesTitle: '面向个人发展与悟解的四重进阶路径',
      stages: [
        {
          step: '第一阶 · 破「终日」之盲',
          chineseSeal: '察迷',
          title: '觉察外求惯性：区分「防御性囤积」与「本心创造」',
          subtitle: '看清自己每天的精力，究竟在喂养恐惧，还是在滋养成长。',
          hongrenPrinciple: '对应法语：「汝等终日只求福田」',
          narrative:
            '个人悟解的第一步不是立刻高谈开悟，而是做一次诚实的行为审计。检视你最近三个月最消耗精力的五件事：有多少是出于「怕落后、怕被否定、怕失控」的防御性囤积，又有多少源于真实的好奇、热爱与价值创造？当你能够如实说出「此刻我又在向外抓取安全感了」，惯性的锁链便已经松动一半。',
          practiceCue:
            '每周日晚用 10 分钟复盘：写下本周最让你焦虑的三件事，追问每一件背后是否在「把自我价值捆绑在某个外部结果上」。',
        },
        {
          step: '第二阶 · 习「守本真心」',
          chineseSeal: '守心',
          title: '建立内在定盘星：训练不被情绪与杂念劫持的元认知',
          subtitle: '借镜五祖《最上乘论》之「慧日与浮云」心法，练就高承压下的清醒。',
          hongrenPrinciple: '对应心法：《最上乘论》「了然守本真心，妄念云尽，慧日即现」',
          narrative:
            '在职场博弈、重大决策与亲密冲突中，决定个人天花板的往往不是智商，而是「情绪涌起时是否立刻被它吞没」。弘忍教导「守本真心」，翻译为现代心智语言，就是培养稳定、非评判的元认知觉察力：允许愤怒、挫败、贪念如浮云飘过天空，但清楚地知道「我是承载浮云的晴空，而非浮云本身」。有了这份定力，人在关键节点才能做出长远、理性而不变形的判断。',
          practiceCue:
            '在情绪剧烈波动或准备冲动回复消息前，刻意停顿 3 次深呼吸，在心里默念「念头来了，我在看着它」，再决定下一步行动。',
        },
        {
          step: '第三阶 · 行「农禅合一」',
          chineseSeal: '炼事',
          title: '事上磨练：把日常专业与工作打造成悟解的道场',
          subtitle: '不在深山躲清净，而在具体的问题、代码、文档、合作与服务中照见本心。',
          hongrenPrinciple: '对应家风：东山「昼则混迹驱给，夜便坐摄至晓」',
          narrative:
            '真正的悟解一定经得起现实生活的检验。五祖门下「农禅并重」的精神告诉我们：写好一份作品、真诚协作一个项目、耐心倾听一位伙伴、在利益诱惑前守住底线，全都是磨亮自性的砂纸。当你不再把工作当成换取外在福报的苦役，而是将其视为观察贪嗔痴、锤炼专注力与创造真实价值的修证现场，个人专业能力与内在境界便会进入正向共振。',
          practiceCue:
            '每天选定一项核心任务，以「全神贯注、不杂攀比」的心态单线程完成 60 分钟，体会「即事即禅」的澄明心流。',
        },
        {
          step: '第四阶 · 应「生死事大」',
          chineseSeal: '向明',
          title: '以有限校准方向：借无常之力删繁就简、活出本真',
          subtitle: '直面生命有限并非悲观，而是最锋利的人生战略过滤器。',
          hongrenPrinciple: '对应法语：「世人生死事大，不求出离生死苦海」',
          narrative:
            '人生大多数内耗，源于误以为自己有无限时间可以浪费在讨好无关之人、维系早已枯萎的沉没成本、参与别人设定的攀比游戏中。弘忍提醒「生死事大」，恰如站在山巅俯瞰全局：当一个人真正承认时间不可逆流，所有虚荣的泡沫便自动剥落，真正值得倾注一生的志业、值得深爱的人与值得探求的真理就会清晰浮现——此时，行善成事皆出本心，福田不求而自至，心亦不再受福祸摆布。',
          practiceCue:
            '每年做一次「减法清单」：主动放弃一件只为了面子或惯性而维持的消耗性事务，把生命时间归还给最贴近本心的长期方向。',
        },
      ],
      mirrorsTitle: '自性三问 · 交互式内观之镜',
      mirrorsIntro:
        '读懂偈句只是文字相，向自己发问才是入道门。点击下方三面观照之镜，在具体的人生情境中对照「迷境惯性」与「自性转向」。',
      mirrors: [
        {
          id: 'mirror-time',
          label: '壹 · 终日之镜（时间去向）',
          question: '如果把你过去一周的「终日奔忙」摊开，其中有多少时间在安抚焦虑，多少时间在走向清醒？',
          deludedReflexTitle: '迷境惯性（终日外驰）',
          deludedReflex:
            '被待办事项、消息红点与同辈压力推着狂奔；一旦闲下来就感到心慌，不得不立刻刷手机或找新任务来证明自己「没有掉队」。',
          awakenedTurnTitle: '回光返照（觉察转向）',
          awakenedTurn:
            '辨认出「忙碌」有时只是逃避深层思考的止痛剂。停下不是懈怠，而是确认航向——方向不对时，越努力只会离本心越远。',
          dailyPracticeTitle: '今日一念践履',
          dailyPractice:
            '今天主动取消或推迟一件纯粹为了「显得很忙」的低价值动作，把省出的 30 分钟留给深度思考或彻底安静。',
        },
        {
          id: 'mirror-merit',
          label: '贰 · 福田之镜（动机审视）',
          question: '当你努力工作、结交人脉或行善助人时，剥掉所有漂亮说辞，你真正想换回什么？',
          deludedReflexTitle: '迷境惯性（只求福田）',
          deludedReflex:
            '暗中记账：「我这么努力/善良，理应得到回报、认可或顺遂。」一旦结果不如预期或未被看见，便瞬间生出委屈、愤懑与自我怀疑。',
          awakenedTurnTitle: '回光返照（觉察转向）',
          awakenedTurn:
            '把「求回报的交易」转为「本心的自然流露」。做事尽全力，但不把尊严和内心平静抵押在不可控的外在评价上。',
          dailyPracticeTitle: '今日一念践履',
          dailyPractice:
            '做一件对他人或项目真正有益的小事，且刻意不张扬、不求表扬，观察自己内心在「无所求」时的松弛与清亮。',
        },
        {
          id: 'mirror-crisis',
          label: '叁 · 苦海之镜（逆境承压）',
          question: '假如明天你最引以为傲的外部标签或资源突然失效，剩下来的那个「你」，还能站得稳吗？',
          deludedReflexTitle: '迷境惯性（自性若迷）',
          deludedReflex:
            '把头衔、资产或他人的依恋等同于「我本身」。一旦遭遇周期波动或失意，立刻觉得整个人生崩盘，仿佛跌入无边苦海。',
          awakenedTurnTitle: '回光返照（觉察转向）',
          awakenedTurn:
            '看清外在顺逆皆如衣冠与风云，来去有期；唯有能观照这一切起落、具备学习与慈悲能力的「自性本心」，从未因得失而少过一分。',
          dailyPracticeTitle: '今日一念践履',
          dailyPractice:
            '写下一句不含任何职业头衔、收入数字与社会角色的自我定义——那是风浪中最先托住你的内在根基。',
        },
      ],
    },
    faq: {
      chapterIndex: '06',
      chapterLabel: '卷陆 · 问答',
      title: '关于弘忍大师与这句法语的六个核心疑问',
      items: [
        {
          question: '五祖弘忍说「汝等终日只求福田」，是在反对行善积德或努力赚钱吗？',
          answer:
            '绝对不是。禅宗从不否定布施、行善与世间正业——弘忍大师本人就倡导「农禅并重」，亲自劳作四十余年。他反对的是「只求」二字：把外在福报当成人生的终极救赎，却完全忽视内在心智的觉醒。先明自性，再行善成事，方能「福慧双修」。',
        },
        {
          question: '这句法语出自哪部典籍？在禅宗史上处于什么位置？',
          answer:
            '出自《六祖大师法宝坛经·行由品第一》。这是五祖弘忍在黄梅东山寺准备传付衣钵时对全体门人发表的开示，直接引出了神秀与惠能的呈心偈对决，堪称中国禅宗由北向南、由渐入顿的历史转折宣言。',
        },
        {
          question: '「自性」听起来很抽象，在现代心理学或个人发展语境里该如何理解？',
          answer:
            '不必将「自性」神秘化。在日常经验中，它最接近我们内在未被焦虑、偏见、虚荣和条件反射遮蔽的「清明觉知力」与「本真主体性」。正如弘忍《最上乘论》所喻：情绪和念头是过境浮云，而能清晰觉察它们的晴空与日光，就是自性的显露。',
        },
        {
          question: '为什么说「自性若迷，福何可救」？有钱有势不是能解决大多数烦恼吗？',
          answer:
            '外在资源确实能解决物质匮乏层面的具体问题，但无法解决「心智迷失」带来的根本痛苦——例如无止境的比较、对失去的深度恐惧、关系的异化，以及面对生老病死时的虚无感。若内心没有定力与清明，丰厚的外境有时反而会放大欲望与内耗。',
        },
        {
          question: '普通职场人或创业者，如何在日常繁忙中践行弘忍大师的「守本真心」？',
          answer:
            '无需辞职入山，可在三个切口入手：一是每天留出 10–15 分钟无屏静坐或步行觉察；二是在情绪即将爆发或做重要决策前，练习「先观察念头、再回应事实」的 3 秒间隔；三是把专注做好手头每一件具体工作视为「农禅合一」的炼心过程。',
        },
        {
          question: '五祖弘忍除了这句法语，还有哪些最值得阅读的传世著作？',
          answer:
            '最核心的代表作是《最上乘论》（又名《修心要论》），全篇不足两千字，以问答体精辟阐发了「守本真心」的修行原理与日光破云的譬喻，语言朴素直白，非常适合现代人反复细读。',
        },
      ],
    },
  },
  en: {
    locale: 'en',
    ui: {
      skipToContent: 'Skip to main content',
      siteTitleShort: 'Daman Hongren · East Mountain',
      navOrigin: 'Origin',
      navExegesis: 'Exegesis',
      navMaster: 'Master Hongren',
      navModern: 'Modern Lens',
      navGrowth: 'Personal Awakening',
      navFaq: 'Q&A',
      navEditions: '5 Design Editions',
      navDeployment: 'Deployment Guide',
      switchLangLabel: 'Switch to Chinese version',
      switchLangShort: '中文',
      editionLabel: 'Edition',
      copyQuoteBtn: 'Copy Bilingual Admonition',
      copyQuoteDone: 'Copied Master Hongren’s admonition and citation',
      scrollPrompt: 'Begin Reading',
      folioWord: 'Folio',
      meritColumnLabel: 'Seeking Fields of Merit (External & Conditioned)',
      natureColumnLabel: 'Awakening Self-Nature (Inward & Unconditioned)',
      dimensionLabel: 'Dimension',
      illusionLabel: 'Modern Illusion',
      awakeningLabel: 'Awakened Reframe',
      practiceLabel: 'Daily Practice Anchor',
      allEditionsCta: 'Compare All Five Typographic Design Editions',
      deploymentCta: 'Read Google Workspace Domain → Cloudflare Deployment Guide',
      colophonNote:
        'Grounded in Chapter 1 of the Platform Sutra of the Sixth Patriarch and Master Hongren’s Treatise on the Essentials of Cultivating the Mind. Published in bilingual Chinese/English with five distinct architectural editions.',
    },
    hero: {
      eyebrow: 'Fifth Chan Patriarch · Master Daman Hongren · East Mountain, Tang China',
      sourceCitation: 'From Chapter 1 (Autobiography) of The Platform Sutra of the Sixth Patriarch',
      headline: 'If Self-Nature Is Deluded, How Can Blessings Save You?',
      fullQuote:
        'I say to you: For people of this world, the matter of birth and death is momentous. Yet all day long you seek only fields of merit, never striving to emerge from the bitter sea of birth and death. If your own true nature remains deluded, how could mere blessings ever save you?',
      verticalLines: [
        '吾向汝说，世人生死事大，',
        '汝等终日只求福田，',
        '不求出离生死苦海；',
        '自性若迷，福何可救？',
      ],
      scripturalContinuation:
        '“Each of you go now, look into your own wisdom, draw upon the prajna-nature of your original mind, compose a verse, and bring it for me to see. Whoever has awakened to the great meaning shall receive the robe and Dharma as the Sixth Patriarch.”',
      translationNoteLabel: 'Original Classical Chinese (《六祖坛经·行由品》)',
      translationNote:
        '「吾向汝说，世人生死事大，汝等终日只求福田，不求出离生死苦海；自性若迷，福何可救？」 — Cross-referenced with scholarly renderings by Philip Yampolsky & Red Pine.',
      lead: 'More than thirteen centuries ago on East Mountain in Huangmei, Fifth Patriarch Daman Hongren struck his assembly of over a thousand students with thirty spare characters. He was not condemning generosity or worldly craft; he was exposing humanity’s deepest blind spot—hoarding external security, status, and karmic insurance while leaving the mind that lives through it all unexamined.',
      sealPrimary: ['东', '山', '法', '门'],
      sealSecondary: ['大', '满', '弘', '忍'],
    },
    origin: {
      chapterIndex: '01',
      chapterLabel: 'Folio I · Origin',
      title: 'The Thunderclap on East Mountain: Historical Context of the Admonition',
      epigraph: '“One question shattered a thousand complacent dreams and birthed the golden age of Chan.”',
      marginaliaTitle: 'Textual Provenance',
      marginaliaBody:
        'Preserved across the Dunhuang, Huixin, and Zongbao recensions of the Platform Sutra (Chapter 1), this address marks the hinge between early Indian-transmitted Chan and mature Chinese Zen.',
      paragraphs: [
        'During the mid-Tang era (c. 661–672 CE), more than a thousand monastics and lay seekers gathered at Fengmao Mountain—known to history as East Mountain (Dongshan) in Huangmei, Hubei—around Fifth Patriarch Daman Hongren (601–674). Under his decades of steady leadership, East Mountain had grown from a quiet hillside hermitage into the most vibrant center of Chan practice in China. Yet success carried a subtle hazard: many practitioners grew absorbed in ritual chanting, temple donations, monastic prestige, and future karmic dividends while quietly drifting away from Chan’s existential core.',
        'Sensing that the moment to pass on the Dharma lineage had arrived, Hongren summoned the entire community. Skipping scholastic preamble, he spoke directly to their lived condition: “I say to you: For people of this world, the matter of birth and death is momentous. Yet all day long you seek only fields of merit, never striving to emerge from the bitter sea of birth and death. If your own true nature remains deluded, how could mere blessings ever save you?”',
        'He immediately issued the test that reshaped East Asian philosophy: every disciple was to look directly into their innate wisdom and compose a single verse manifesting their realization. That challenge sparked the immortal counterpoint between Head Monk Shenxiu’s verse of diligent polishing and the illiterate firewood-cutter Huineng’s breakthrough of luminous emptiness—culminating in the midnight transmission of the Diamond Sutra and the flowering of the Southern Chan School.',
      ],
      dialogueBox: {
        heading: 'The Twin Verses Catalyzed by Hongren’s Question',
        context:
          'Prompted directly by Hongren’s challenge to look beyond external merit into innate wisdom, two disciples inscribed verses that defined Zen for a millennium:',
        shenxiuLabel: 'Head Monk Shenxiu · Gradual Vigilance',
        shenxiuVerse:
          'The body is the Bodhi tree; the mind is like a bright mirror stand. At all times diligently polish it, and let no dust alight.',
        huinengLabel: 'Lay Worker Huineng · Sudden Realization',
        huinengVerse:
          'Bodhi originally has no tree; the bright mirror also has no stand. Fundamentally there is not a single thing—where could any dust alight?',
        takeaway:
          'Shenxiu spoke to disciplined cultivation; Huineng revealed unconditioned ground. Yet the spark that forced both visions into the open was Hongren’s refusal to let spiritual life degenerate into external merit-hunting.',
      },
    },
    exegesis: {
      chapterIndex: '02',
      chapterLabel: 'Folio II · Exegesis',
      title: 'Clause-by-Clause Exegesis: Four Strikes to the Root',
      intro:
        'Hongren’s thirty-character admonition is not a loose aphorism. It is a tightly engineered four-step dialectic: awakening existential urgency, diagnosing habitual externality, exposing the trap of decorative coping, and landing an unanswerable inward question.',
      clauses: [
        {
          id: 'clause-1',
          index: 'Clause I',
          originalZh: '吾向汝说，世人生死事大',
          clauseText: '“I say to you: For people of this world, the matter of birth and death is momentous.”',
          pinyinOrGloss: 'shēng sǐ shì dà — The Great Matter of Birth & Death',
          conceptTag: 'Existential Urgency',
          headline: 'Cutting through routine numbness with the reality of finitude',
          summary: '“I say to you” strips away ceremony; “birth and death” sets the highest possible stakes for conscious life.',
          commentary:
            'In Chan philosophy, “birth and death” operates on two simultaneous planes: the biological certainty that our finite years are slipping past irreversibly, and the psychological cycle in which thoughts of craving, fear, and ego-defense are born and die every single minute. Most human beings treat trivial grievances as emergencies while postponing the single question that governs every hour.',
          keyTerm: 'Birth & Death (生死事大)',
          keyTermMeaning:
            'Both the finite arc of mortality and the moment-to-moment turbulence of reactive consciousness.',
        },
        {
          id: 'clause-2',
          index: 'Clause II',
          originalZh: '汝等终日只求福田',
          clauseText: '“Yet all day long you seek only fields of merit,”',
          pinyinOrGloss: 'zhōng rì zhǐ qiú fú tián — Conditioned Fields of Blessings',
          conceptTag: 'Habitual Externality',
          headline: 'Diagnosing the compulsion to hoard conditioned insurance “all day long”',
          summary: 'The target is not goodness itself, but the two words “all day” and “only”—outsourcing peace to external ledger-keeping.',
          commentary:
            'A “field of merit” (Sanskrit: puṇyakṣetra) refers to wholesome deeds, offerings, and social virtue that yield favorable karmic harvests. Charity and competence are noble—yet when pursued with a transactional ledger (“If I accumulate enough credits, fortune owes me safety”), they produce only conditioned blessings (有漏福业). Like water poured into a cracked vessel, conditioned rewards begin depleting the instant they arrive.',
          keyTerm: 'Fields of Merit (福田)',
          keyTermMeaning:
            'External rewards—wealth, prestige, favorable karma, social approval—whose durability is bounded by shifting conditions.',
        },
        {
          id: 'clause-3',
          index: 'Clause III',
          originalZh: '不求出离生死苦海',
          clauseText: '“never striving to emerge from the bitter sea of birth and death.”',
          pinyinOrGloss: 'chū lí shēng sǐ kǔ hǎi — Emerging from Samsara’s Sea',
          conceptTag: 'Symptom Relief vs. Liberation',
          headline: 'Gilding the walls of the cage while forgetting to unlock the door',
          summary: 'Upgrading one’s comfort inside anxiety is not the same as stepping free of the machinery that manufactures anxiety.',
          commentary:
            'The “bitter sea” is not merely external misfortune; it is the restless churn of grasping what we lack and dreading the loss of what we hold. Someone who only chases merit tries to plate their skiff in gold while remaining tossed by every wave—inflated in calm weather, terrified in a squall. True emergence means seeing through the mechanism of compulsion rather than decorating it.',
          keyTerm: 'Emergence (出离)',
          keyTermMeaning:
            'Not fleeing society, but reclaiming cognitive and emotional sovereignty from reactive compulsion.',
        },
        {
          id: 'clause-4',
          index: 'Clause IV',
          originalZh: '自性若迷，福何可救？',
          clauseText: '“If your own true nature remains deluded, how could mere blessings ever save you?”',
          pinyinOrGloss: 'zì xìng ruò mí，fú hé kě jiù — The Primacy of Awakened Nature',
          conceptTag: 'The Decisive Question',
          headline: 'When the subject is confused, abundant resources amplify rather than cure confusion',
          summary: 'Blessings are tools; they cannot see clearly on behalf of a mind still caught in delusion.',
          commentary:
            '“Self-nature” (自性, svabhāva / original mind) points to our innate capacity for lucid, unclouded awareness prior to conditioned labels and fear. If that awareness stays foggy, greater wealth fuels sharper paranoia, higher status invites deeper insecurity, and sudden loss shatters identity overnight. Blessings can rearrange the scenery, yet only awakening transforms the experiencer.',
          keyTerm: 'Self-Nature (自性)',
          keyTermMeaning:
            'The lucid, unfabricated awareness inherent in every person—neither created by success nor destroyed by adversity.',
        },
      ],
      matrixTitle: 'Structural Contrast: Seeking Merit vs. Awakening Self-Nature',
      matrixSubtitle: 'Hongren does not pit ethics against wisdom; he restores the hierarchy between root and branch.',
      comparisonRows: [
        {
          dimension: 'Direction of Energy',
          meritSeeking: 'Outward extraction: waiting for markets, mentors, titles, or fortune to grant safety',
          selfNature: 'Inward illumination: examining impulses, fears, and perception at their source',
        },
        {
          dimension: 'Underlying Motive',
          meritSeeking: 'Scarcity & bargain: “I did good / worked hard, so life owes me smooth sailing”',
          selfNature: 'Clarity & agency: engaging reality truthfully; the integrity of action is its own ground',
        },
        {
          dimension: 'Under Crisis & Change',
          meritSeeking: 'Fragile: collapses into resentment or panic whenever fortune or applause recedes',
          selfNature: 'Antifragile: circumstances drift like clouds while lucid awareness stays steady',
        },
        {
          dimension: 'Relation to Wealth & Success',
          meritSeeking: 'Possessed by possessions: the more one accumulates, the harder one fears losing it',
          selfNature: 'Wisdom guiding merit: resources serve clarity and contribution without enslaving the owner',
        },
        {
          dimension: 'Long-Term Trajectory',
          meritSeeking: 'Hedonic treadmill: each milestone briefly soothes before triggering a larger comparison',
          selfNature: 'Durable freedom: calm effectiveness in the marketplace without being tossed by its tides',
        },
      ],
    },
    master: {
      chapterIndex: '03',
      chapterLabel: 'Folio III · The Patriarch',
      title: 'Master Daman Hongren (601–674): Architect of the East Mountain Teaching',
      lifespan: '601 CE (Sui Renshou 1) — 674 CE (Tang Shangyuan 1)',
      epithet: 'Posthumously honored by Emperor Daizong as Chanshi Daman (“Master of Great Fullness”)',
      portraitCaption: 'Fengmao Mountain, Huangmei · Cradle of the East Mountain Lineage',
      intro:
        'In the transformation of Buddhism from an imported contemplative discipline into the vital pulse of East Asian culture, Fifth Patriarch Daman Hongren stands as the decisive bridge. Before him, Chan masters were mostly solitary mountain ascetics; through his East Mountain Teaching, awakening became inseparable from daily labor, plain speech, and ordinary human life.',
      timeline: [
        {
          year: '601 CE',
          title: 'Born in Huangmei, Hubei',
          detail:
            'Born into the Zhou family of Qizhou Huangmei. Early chronicles recall a remarkably calm, compassionate youth unaffected by petty quarrels.',
        },
        {
          year: 'c. 607 CE',
          title: 'Meets Fourth Patriarch Daoxin — Forty Years of Labor & Night Meditation',
          detail:
            'At age seven he encountered Fourth Patriarch Dayi Daoxin (580–651) at Twin Peaks. For over four decades Hongren lived the motto recorded in history: “Mingling in humble physical labor by day, sitting in luminous concentration until dawn.”',
        },
        {
          year: '651 CE',
          title: 'Inherits the Lineage & Establishes East Mountain (Dongshan)',
          detail:
            'Following Daoxin’s passing, Hongren moved east to Fengmao Mountain to accommodate a swelling community of over a thousand seekers, founding the famed East Mountain Teaching (东山法门).',
        },
        {
          year: '651–674 CE',
          title: 'Declines Imperial Summons & Trains the Ten Great Disciples',
          detail:
            'Repeatedly invited to the imperial capital by Emperor Gaozong of Tang, Hongren firmly declined, safeguarding Chan’s spiritual independence. His disciples spanned erudite northern scholars like Shenxiu and the unlettered southern woodcutter Huineng.',
        },
        {
          year: '674 CE',
          title: 'Serene Passing & Imperial Title “Great Fullness”',
          detail:
            'In the second month of 674 CE, knowing his work complete, Hongren passed away seated upright at age seventy-four. Emperor Daizong later bestowed the posthumous honorific Chanshi Daman (大满禅师).',
        },
      ],
      treatiseTitle: 'Core Manifesto: Treatise on the Essentials of Cultivating the Mind (《最上乘论》)',
      treatiseQuote:
        '“The true foundation of cultivation is recognizing that your own mind is originally pure, unborn and undying, free of fabricated division. This complete, lucid original mind is your true teacher—surpassing even the worship of ten thousand external Buddhas… Like the sun that never ceases shining though veiled by passing clouds, guard your original true mind clearly: when deluded thoughts disperse, the sun of wisdom shines forth of itself.”',
      treatiseCommentary:
        'If Hongren’s Platform Sutra admonition is the scalpel that cuts away external illusion, his Treatise on the Essentials of Cultivating the Mind is the compass for daily cultivation. His signature method—Guarding the Original True Mind (守本真心)—teaches that awakening is not building a shiny new ego from scratch, but clearing the fog so innate clarity can operate unhindered.',
      innovations: [
        {
          code: '01 · Doctrinal Shift',
          title: 'Pioneering the Diamond Sutra & “Guarding the Original Mind”',
          classicalRef: 'Zuishangcheng Lun',
          description:
            'Streamlined dense Indian scholastic frameworks into direct experiential inquiry centered on the Diamond Sutra and immediate mind-awareness.',
        },
        {
          code: '02 · Agricultural Zen',
          title: 'Unifying Work and Contemplation (Nongchan · 农禅并重)',
          classicalRef: 'Chronicle of the Lankavatara Masters',
          description:
            'By farming and pounding rice alongside his students, Hongren proved that livelihood is not a distraction from awakening—it is the proving ground of clarity.',
        },
        {
          code: '03 · Radical Meritocracy of Insight',
          title: 'Choosing Direct Realization Over Pedigree and Status',
          classicalRef: 'The Platform Sutra',
          description:
            'Transmitting the Dharma robe to Huineng—an unlettered rice-pounder from the far south—set an enduring cultural benchmark: insight outranks credentials.',
        },
      ],
    },
    modern: {
      chapterIndex: '04',
      chapterLabel: 'Folio IV · Modern Resonance',
      title: 'Contemporary Echoes: What Are Our Hidden “Fields of Merit” Today?',
      intro:
        'Few modern professionals speak of “fields of merit” in Buddhist terminology—yet across glowing dashboards, curated careers, and productivity feeds, we enact the exact psychological script Hongren dismantled in seventh-century China.',
      diagnoses: [
        {
          id: 'modern-1',
          numeral: 'DIAGNOSIS 01',
          tag: 'Algorithmic & Metric Merit',
          title: 'Treating Net Worth, KPIs, Followers, and Credentials as Existential Insurance',
          illusion:
            'The quiet belief that one more promotion, one more zero in the account, or one more prestigious badge will finally unlock permanent peace of mind.',
          diagnosis:
            'These are the invisible fields of merit of the digital economy. When inner worth is outsourced to scoreboards, the goalposts silently move after every win—producing wealthier, better-credentialed anxiety rather than genuine ease.',
          awakeningShift:
            'Respect craft and financial stewardship, yet refuse to mistake a scoreboard for self-knowledge. Establish an inner center that survives market cycles.',
        },
        {
          id: 'modern-2',
          numeral: 'DIAGNOSIS 02',
          tag: 'Transactional Wellness',
          title: 'Turning Mindfulness, Networking, and Self-Help into Bargaining Chips with Fate',
          illusion:
            'Collecting courses, rituals, and hacks with an unspoken contract: “If I optimize hard enough, uncertainty will spare me.”',
          diagnosis:
            'Hongren exposed how fragile bargaining spirituality truly is. The moment illness, layoffs, grief, or market disruption strikes, transactional optimism shatters into cynicism because the mind never learned to meet reality without demanding guarantees.',
          awakeningShift:
            'Stop bargaining for immunity from impermanence. Cultivate the lucidity to face both windfalls and storms without losing integrity.',
        },
        {
          id: 'modern-3',
          numeral: 'DIAGNOSIS 03',
          tag: 'Compulsive Busyness (“All Day Long”)',
          title: 'Using Hyper-Productivity and Endless Feeds to Avoid Asking What Actually Matters',
          illusion:
            'Filling every calendar slot and every quiet gap with notifications, assuming sheer motion proves a well-lived life.',
          diagnosis:
            'Notice Hongren’s razor-sharp qualifier: “all day long” (终日). Modern distraction is rarely laziness—it is frantic tactical efficiency deployed to numb existential vertigo. Years vanish executing borrowed checklists while the core question of finite life stays muted.',
          awakeningShift:
            'Reclaim unscheduled daily silence—even fifteen screen-free minutes—to test whether your current velocity is moving toward your own truth or someone else’s script.',
        },
        {
          id: 'modern-4',
          numeral: 'DIAGNOSIS 04',
          tag: 'Cognitive Sovereignty in the AI Era',
          title: 'Infinite Tools Amplify External Leverage, Never Unexamined Wisdom',
          illusion:
            'Assuming that superior AI models, automation, and capital leverage automatically translate into better judgment and deeper fulfillment.',
          diagnosis:
            'Leverage is direction-blind. When the operator’s mind is reactive, envious, or ungrounded (“self-nature deluded”), powerful tools merely accelerate noise, shallow mimicry, and burnout at unprecedented scale.',
          awakeningShift:
            'In an era of abundant machine output, the rarest human edge returns to Hongren’s ancient core: unclouded discernment, emotional steadiness, and sovereign attention.',
        },
      ],
    },
    growth: {
      chapterIndex: '05',
      chapterLabel: 'Folio V · Personal Evolution & Awakening',
      title: 'Personal Development & The Architecture of Awakening: Wisdom Ordering Merit',
      intro:
        'A common misreading of “If self-nature is deluded, how can blessings save you?” treats it as a plea to abandon ambition, career craft, or worldly responsibility. Remember who spoke it: Hongren worked in the fields for forty years and built East Mountain into a thriving community. His message for personal growth is not withdrawal—it is restoring the true order between inner awakening and outer achievement.',
      orderingPrinciple: {
        badge: 'The Ordering Principle · Wisdom Before Merit',
        title: 'Awakened Self-Nature Is the Leading “1”; Worldly Blessings Are the “0”s Behind It',
        formula: 'Inner Clarity (1) × Craft, Wealth & Contribution (000…) = Enduring Compounding Freedom',
        paragraphs: [
          'Human development runs on two parallel tracks: the outer track of capability, career impact, financial health, and contribution (“cultivating fields of merit”), and the inner track of cognitive clarity, emotional sovereignty, and existential insight (“awakening self-nature”).',
          'Burnout and midlife disorientation occur when we reverse the order—stacking zeros furiously while leaving the leading “1” empty. Without an examined mind, promotions amplify impostor anxiety and success breeds fear of collapse. When inner clarity stands first, however, outer excellence transforms: work becomes lucid craft instead of desperate validation, generosity flows without hidden ledgers, and setbacks refine rather than break you.',
        ],
      },
      stagesTitle: 'A Four-Stage Spiral for Personal Development & Insight',
      stages: [
        {
          step: 'Stage 01 · Audit Externality',
          chineseSeal: '察迷',
          title: 'Spot the Reflex of External Seeking: Defensive Hoarding vs. Authentic Creation',
          subtitle: 'Trace whether your daily effort feeds fear of inadequacy or genuine value.',
          hongrenPrinciple: 'Echoing: “All day long you seek only fields of merit”',
          narrative:
            'Awakening begins with radical honesty, not mystical jargon. Review the five commitments that absorbed the most energy over the past ninety days. How many were defensive armor—status signaling, fear of missing out, appeasing expectations—versus genuine curiosity and craftsmanship? Naming the external-seeking reflex already loosens its automatic grip.',
          practiceCue:
            'Each Sunday evening, spend ten minutes noting your top three anxieties of the week and ask: “Which external outcome am I treating as proof of my worth?”',
        },
        {
          step: 'Stage 02 · Guard the True Mind',
          chineseSeal: '守心',
          title: 'Build an Inner Gyroscope: Meta-Awareness Under Pressure',
          subtitle: 'Applying Hongren’s “Sun Behind Passing Clouds” method to modern decision-making.',
          hongrenPrinciple: 'Echoing Zuishangcheng Lun: “Guard the original mind; when clouds clear, the sun shines”',
          narrative:
            'In high-stakes leadership, creative work, and relationships, our true ceiling is rarely raw IQ—it is whether reactive emotions hijack our steering wheel. Hongren’s practice of guarding the original mind translates directly into disciplined meta-awareness: witnessing irritation, pride, or panic rise and pass like clouds without mistaking those clouds for the sky itself.',
          practiceCue:
            'Before sending a reactive message or making a pressured call, pause for three slow breaths and label the impulse (“urgency is here; I am observing it”) before acting.',
        },
        {
          step: 'Stage 03 · Work as Dojo',
          chineseSeal: '炼事',
          title: 'Unify Craft and Contemplation: Modern Agricultural Zen (Nongchan)',
          subtitle: 'Don’t wait for a mountaintop retreat—polish awareness inside real work.',
          hongrenPrinciple: 'Echoing East Mountain: “Laboring humbly by day, clear absorption by night”',
          narrative:
            'Real insight proves itself in friction, not isolation. Every difficult conversation, complex engineering problem, creative draft, or ethical boundary is a whetstone for self-nature. When daily work shifts from “a chore traded for external blessings” to “an arena for undivided attention and service,” worldly competence and spiritual clarity accelerate each other.',
          practiceCue:
            'Dedicate one 60-minute block daily to single-threaded deep craft—no multitasking, no comparison checking—experiencing full presence inside ordinary work.',
        },
        {
          step: 'Stage 04 · Live from Finitude',
          chineseSeal: '向明',
          title: 'Use Impermanence as Your Ultimate Strategic Filter',
          subtitle: 'Facing “birth and death” is not morbid; it liberates you from trivial scripts.',
          hongrenPrinciple: 'Echoing: “For people of this world, the matter of birth and death is momentous”',
          narrative:
            'Most chronic stress comes from acting as if time were infinite—sustaining hollow obligations, chasing status games we never chose, and clinging to sunk costs. Holding Hongren’s reminder of finitude close acts like mountain air: vanity evaporates, priorities crystallize, and your finite decades align with work and relationships that genuinely matter.',
          practiceCue:
            'Maintain a yearly “Subtraction List”: deliberately retire one status-driven obligation and reinvest that energy into your deepest long-term calling.',
        },
      ],
      mirrorsTitle: 'Three Contemplative Mirrors · Interactive Self-Inquiry',
      mirrorsIntro:
        'Understanding the quote intellectually is only the threshold; turning its light back onto your own week is where awakening begins. Select a mirror below to compare reactive habit against awakened reorientation.',
      mirrors: [
        {
          id: 'mirror-time',
          label: 'I · Mirror of Daily Attention (“All Day Long”)',
          question: 'Looking honestly at your past seven days, how much of your busyness served clarity—and how much merely sedated anxiety?',
          deludedReflexTitle: 'Deluded Reflex (Outward Compulsion)',
          deludedReflex:
            'Driven relentlessly by notifications, calendars, and peer comparison; feeling uneasy whenever stillness appears and reaching immediately for distraction.',
          awakenedTurnTitle: 'Turning the Light Inward',
          awakenedTurn:
            'Recognizing that speed can disguise disorientation. Pausing is not falling behind—it is verifying that the ladder leans against the right wall.',
          dailyPracticeTitle: 'Concrete Practice Today',
          dailyPractice:
            'Cancel or defer one performative low-value task today and protect thirty uninterrupted minutes for quiet reflection or genuine deep work.',
        },
        {
          id: 'mirror-merit',
          label: 'II · Mirror of Motive (“Fields of Merit”)',
          question: 'Beneath your polished explanations for hard work, networking, or generosity, what hidden receipt are you hoping to collect?',
          deludedReflexTitle: 'Deluded Reflex (Transactional Ledger)',
          deludedReflex:
            'Keeping a covert scorecard: “I sacrificed so much; recognition and smooth fortune are owed to me.” When applause lags, bitterness immediately follows.',
          awakenedTurnTitle: 'Turning the Light Inward',
          awakenedTurn:
            'Shifting from transactional merit-seeking to clean expression: giving your full craft to the work without holding your inner peace hostage to outcomes.',
          dailyPracticeTitle: 'Concrete Practice Today',
          dailyPractice:
            'Contribute one meaningful, unannounced improvement for a colleague or project today—and notice the lightness of acting without seeking credit.',
        },
        {
          id: 'mirror-crisis',
          label: 'III · Mirror of Grounding (“Bitter Sea & Self-Nature”)',
          question: 'If your proudest title, asset, or external credential vanished tomorrow morning, what inside you would remain steady?',
          deludedReflexTitle: 'Deluded Reflex (Borrowed Identity)',
          deludedReflex:
            'Equating job title, portfolio, or approval with selfhood—so every downturn feels like existential annihilation.',
          awakenedTurnTitle: 'Turning the Light Inward',
          awakenedTurn:
            'Seeing external roles as garments worn skillfully rather than skin. Your capacity for clear perception, resilience, and compassion remains untouched by market tides.',
          dailyPracticeTitle: 'Concrete Practice Today',
          dailyPractice:
            'Write a one-sentence definition of who you are using zero job titles, financial metrics, or social labels—anchor your week there.',
        },
      ],
    },
    faq: {
      chapterIndex: '06',
      chapterLabel: 'Folio VI · Questions',
      title: 'Six Core Questions on Master Hongren & This Admonition',
      items: [
        {
          question: 'Does Hongren’s critique of “seeking fields of merit” reject charity, career ambition, or financial success?',
          answer:
            'Not at all. Hongren pioneered Agricultural Zen (Nongchan), working physically alongside his community for forty years. His warning targets the word “only”—investing all of life in external insurance while neglecting inner awakening. When wisdom comes first, ethics and worldly craft flourish sustainably.',
        },
        {
          question: 'Where in Buddhist scripture does this exact passage appear?',
          answer:
            'It appears in Chapter 1 (Autobiography / Xingyou Pin) of The Platform Sutra of the Sixth Patriarch (《六祖坛经》). Hongren delivered these words at East Mountain right before inviting his disciples to compose their realization verses, setting the stage for Shenxiu, Huineng, and the rise of Southern Chan.',
        },
        {
          question: '“Self-nature” sounds metaphysical. How does it translate into modern personal development?',
          answer:
            'Stripped of mystification, self-nature points to lucid, unconditioned meta-awareness—your innate capacity to see thoughts, fears, biases, and opportunities clearly without being swept away by ego-defense. Hongren compared it to the sun shining steadily behind passing clouds.',
        },
        {
          question: 'Why does Hongren say blessings cannot save a deluded mind—don’t wealth and status solve most problems?',
          answer:
            'External resources solve material scarcity, yet they cannot heal psychological confusion—endless status anxiety, fear of loss, fractured relationships, or dread of mortality. In a confused mind, abundant fortune often magnifies attachment rather than liberating it.',
        },
        {
          question: 'How can a busy modern professional practice Hongren’s “Guarding the Original Mind” without becoming a monk?',
          answer:
            'Start with three grounded habits: protect 10–15 minutes of screen-free stillness daily; insert a three-breath awareness pause before reactive decisions; and treat focused, ethical daily craftsmanship as your living practice hall rather than an obstacle to peace.',
        },
        {
          question: 'What primary text by Master Hongren should readers explore next?',
          answer:
            'Read his concise masterpiece, Treatise on the Essentials of Cultivating the Mind (《最上乘论》 / Zuishangcheng Lun). Under two thousand Chinese characters in crisp Q&A form, it unpacks “Guarding the Original True Mind” with remarkable clarity and timeless practicality.',
        },
      ],
    },
  },
};
