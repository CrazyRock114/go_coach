/**
 * 500课程序化生成系统
 * 为18个等级分类生成共500节围棋课程
 */
import { CourseLesson, LessonSection, LearningLevel } from './types';

// ==================== 等级课程主题库 ====================
// 每个等级包含若干主题，每个主题可生成多课

interface TopicTemplate {
  title: string;
  subTopics: string[];
}

const LEVEL_TOPICS: Record<string, TopicTemplate[]> = {
  'lv1': [
    { title: '认识棋盘与棋子', subTopics: ['棋盘的构造', '星位与坐标', '棋子的拿法', '落子的规则', '棋盘的历史演变', '现代棋盘标准'] },
    { title: '气与提子', subTopics: ['什么是气', '中央的气', '边上的气', '角上的气', '提子的条件', '多子连接的气', '气的增减', '被叫吃的判定'] },
    { title: '禁入点', subTopics: ['自杀规则', '识别禁入点', '特殊情况', '禁入点与提子'] },
    { title: '打劫规则', subTopics: ['劫的形成', '打劫的规则', '找劫材', '劫的大小', '连劫与多劫'] },
    { title: '连接与分断', subTopics: ['直线连接', '斜线的关系', '断点的价值', '连接的重要性', '连接的技巧', '分断的手段'] },
    { title: '真眼与假眼', subTopics: ['眼的构成', '真眼的判断', '假眼的识别', '做眼的时机', '角上的眼', '边上的眼'] },
    { title: '棋子的效率', subTopics: ['一子多用', '重复与效率', '好形与愚形', '效率最大化'] },
    { title: '数气与对杀', subTopics: ['气的计算', '对杀的概念', '对杀的气数', '先手与后手', '对杀的胜负', '对杀的技巧'] },
    { title: '围棋基本礼仪', subTopics: ['猜先', '落子无悔', '终局礼仪', '复盘的传统', '观棋不语'] },
    { title: '胜负的判定', subTopics: ['地与目', '数目的方法', '贴目的规则', '中国规则与日本规则', '实战数目'] },
    { title: '围棋的历史', subTopics: ['围棋的起源', '围棋的传播', '围棋的发展', '现代围棋'] },
    { title: '第一步棋', subTopics: ['角的重要性', '第一手的选点', '布局的基本思路', '开局的心态'] },
  ],
  'lv2': [
    { title: '叫吃', subTopics: ['叫吃的概念', '叫吃的方向', '向边上叫吃', '向角上叫吃', '连续叫吃', '叫吃的时机', '叫吃与逃出'] },
    { title: '抱吃', subTopics: ['抱吃的原理', '抱吃与叫吃的区别', '实战中的抱吃', '抱吃的方向', '抱吃的变化'] },
    { title: '门吃', subTopics: ['门吃的形式', '如何制造门吃', '门吃的应用', '门吃与双叫吃', '门吃的陷阱'] },
    { title: '征子', subTopics: ['征子的原理', '征子路线', '征子不利', '引征', '征子的计算', '复杂征子'] },
    { title: '枷吃', subTopics: ['枷吃的方法', '远枷与近枷', '枷吃与征子的选择', '枷吃的变化', '枷吃的实战'] },
    { title: '双叫吃', subTopics: ['双叫吃的原理', '制造双叫吃', '双叫吃的应对', '双叫吃的发现', '双叫吃实战'] },
    { title: '边角吃子', subTopics: ['利用边线', '角上的特殊性', '边上叫吃技巧', '一路叫吃', '二路叫吃'] },
    { title: '吃子综合', subTopics: ['吃子手法选择', '实战吃子', '吃子顺序', '吃子与全局', '吃子得失判断'] },
    { title: '逃子技巧', subTopics: ['逃跑的方向', '长气逃出', '利用对方的弱点', '逃与不逃的判断'] },
  ],
  'lv3': [
    { title: '征子进阶', subTopics: ['复杂征子', '征子与引征', '征子的计算', '征子后的收利', '征子的变种'] },
    { title: '枷吃进阶', subTopics: ['复杂枷吃', '枷吃的变化', '枷吃与其他手筋配合', '枷吃选点'] },
    { title: '倒扑', subTopics: ['倒扑的原理', '送子再提', '倒扑的时机', '倒扑的变化', '倒扑实战'] },
    { title: '接不归', subTopics: ['接不归的原理', '利用气紧', '接不归的制造', '接不归的变化', '接不归实战'] },
    { title: '吃子技巧综合', subTopics: ['手法选择', '实战应用', '常见错误', '手法的组合'] },
    { title: '吃子实战', subTopics: ['局部战斗', '吃子与全局', '吃子的得与失', '实战判断力'] },
    { title: '叫吃方向进阶', subTopics: ['叫吃的正确方向', '错误的叫吃', '叫吃后的继续', '连环叫吃'] },
  ],
  'lv4': [
    { title: '扑', subTopics: ['扑的原理', '先送后取', '扑与倒扑的区别', '扑的实战应用', '扑的变化', '扑的反击'] },
    { title: '挖', subTopics: ['挖入对方阵型', '挖与断', '挖后的手段', '挖的时机', '挖的防守'] },
    { title: '点', subTopics: ['点入敌阵', '点杀', '点与破眼', '点的方向', '点的后续手段'] },
    { title: '长与立', subTopics: ['长的时机', '立的价值', '边上的长与立', '长与立的选择', '长与立的手筋'] },
    { title: '滚打包收', subTopics: ['滚打的原理', '包收的手段', '连续滚打', '滚打实战', '滚打的变化'] },
    { title: '乌龟不出头', subTopics: ['乌龟不出头型', '制造与利用', '实战变化', '类似手筋'] },
    { title: '高级吃子综合', subTopics: ['综合运用', '实战判断', '计算与选择', '高级吃子实战'] },
    { title: '弃子吃子', subTopics: ['弃子再吃', '舍小就大', '弃子的计算', '弃子吃子实战'] },
  ],
  'lv5': [
    { title: '手筋概念', subTopics: ['什么是手筋', '手筋与俗手', '手筋的价值', '手筋的发现', '手筋的分类', '手筋的思维'] },
    { title: '扳', subTopics: ['扳的原理', '扳的时机', '扳与长', '连扳', '扳的攻防', '扳的手筋'] },
    { title: '虎', subTopics: ['虎的形状', '虎的效率', '虎与连接', '双虎', '虎的攻防', '虎的实战'] },
    { title: '飞', subTopics: ['小飞', '大飞', '飞攻', '飞守', '飞与跳的选择', '飞的手筋'] },
    { title: '尖', subTopics: ['尖的用途', '尖的攻防', '尖顶', '尖冲', '尖的手筋'] },
    { title: '跳', subTopics: ['跳的效率', '跳与飞', '单跳与双跳', '跳的攻防', '跳的手筋'] },
    { title: '手筋综合练习', subTopics: ['手筋发现', '实战选择', '常见手筋型', '手筋的组合'] },
    { title: '手筋的思维方法', subTopics: ['发现手筋', '计算手筋', '手筋的直觉', '手筋与创新'] },
  ],
  'lv6': [
    { title: '夹', subTopics: ['夹的原理', '低夹与高夹', '夹击', '夹与拆', '夹的手筋', '夹的变化'] },
    { title: '靠', subTopics: ['靠的时机', '靠与扳', '靠压', '靠的应对', '靠的手筋'] },
    { title: '退', subTopics: ['退的价值', '退与长的区别', '退的时机', '退让的智慧', '退的手筋'] },
    { title: '托', subTopics: ['托的用法', '托角', '托渡', '托与靠的选择', '托的手筋'] },
    { title: '碰', subTopics: ['碰的目的', '碰与试手', '碰的后续', '碰的应对', '碰的手筋'] },
    { title: '手筋进阶综合', subTopics: ['手筋组合', '实战运用', '高级手筋', '手筋的选择'] },
    { title: '手筋发现训练', subTopics: ['形状的感觉', '急所的判断', '手筋的预判', '实战手筋练习'] },
  ],
  'lv7': [
    { title: '渡', subTopics: ['渡的方法', '尖渡', '跳渡', '渡与连通', '渡的手筋', '渡的实战'] },
    { title: '断', subTopics: ['断的价值', '冲断', '扭断', '断的后续', '断的手筋', '断的防守'] },
    { title: '挤', subTopics: ['挤入空隙', '挤与断', '挤的手筋', '挤的时机', '挤的变化'] },
    { title: '跨', subTopics: ['跨的手筋', '跨断', '跨与飞', '跨的实战', '跨的变化'] },
    { title: '镇', subTopics: ['镇头', '镇与攻', '镇的方向', '镇的效果', '镇的手筋'] },
    { title: '手筋综合实战', subTopics: ['实战手筋', '手筋组合拳', '高级技巧', '手筋判断力'] },
    { title: '实战手筋题', subTopics: ['初级手筋题', '中级手筋题', '高级手筋题', '手筋实战运用'] },
  ],
  'lv8': [
    { title: '死活概念', subTopics: ['活棋与死棋', '做活的条件', '杀棋的条件', '死活的重要性', '死活与全局'] },
    { title: '做眼', subTopics: ['做眼的方法', '先手做眼', '后手做眼', '做眼的要点', '做眼的时机', '做眼的手筋'] },
    { title: '破眼', subTopics: ['破眼的方法', '点眼', '缩小眼位', '破眼的时机', '破眼的手筋', '破眼的变化'] },
    { title: '常见死活形', subTopics: ['直三', '弯三', '直四', '弯四', '丁四', '刀把五', '梅花五', '葡萄六', '板六', '角上板六'] },
    { title: '死活综合', subTopics: ['死活判断', '先手死活', '死活与全局', '死活实战'] },
    { title: '死活基础练习', subTopics: ['简单死活题', '做活练习', '杀棋练习', '死活计算力'] },
  ],
  'lv9': [
    { title: '角上死活', subTopics: ['角上做活', '角上杀棋', '角上特殊形', '角部手筋', '角上的急所', '角上死活计算'] },
    { title: '边上死活', subTopics: ['边上做活', '边上杀棋', '边部手筋', '边的特殊性', '边上急所'] },
    { title: '死活手筋型', subTopics: ['点杀型', '扑杀型', '倒扑杀', '综合手筋杀', '手筋杀的发现'] },
    { title: '死活进阶综合', subTopics: ['死活判断力', '死活计算', '实战死活', '死活题解法'] },
  ],
  'lv10': [
    { title: '中腹死活', subTopics: ['中腹做活', '中腹杀棋', '中腹的特殊性', '厚薄与死活', '中腹死活计算'] },
    { title: '对杀', subTopics: ['对杀的气数', '对杀的技巧', '有眼杀无眼', '长气杀短眼', '对杀的计算', '对杀的手筋'] },
    { title: '公气与双活', subTopics: ['公气的概念', '双活的形成', '公气对杀', '双活的判断', '双活的利用'] },
    { title: '死活进阶实战', subTopics: ['复杂死活', '死活与全局', '死活计算力', '死活实战练习'] },
  ],
  'lv11': [
    { title: '定式概念', subTopics: ['什么是定式', '定式的意义', '定式的发展', '如何学习定式', '定式的选择'] },
    { title: '星位定式', subTopics: ['小飞挂', '大飞挂', '一间高挂', '星位压长', '星位压挡', '星位点三三', '星位双挂', '星位脱先'] },
    { title: '小目定式', subTopics: ['小目小飞挂', '小目一间高挂', '小目大飞挂', '小目二间高挂', '小目托退', '小目肩冲'] },
  ],
  'lv12': [
    { title: '高目定式', subTopics: ['高目小飞挂', '高目一间高挂', '高目特性', '高目与外围'] },
    { title: '目外定式', subTopics: ['目外小飞挂', '目外一间高挂', '目外特性', '目外的变化'] },
    { title: '定式手筋', subTopics: ['定式中的手筋', '定式中的陷阱', '定式中的反击', '定式手筋练习'] },
    { title: '定式进阶综合', subTopics: ['定式选择', '定式与全局', '现代定式', '定式的发展趋势'] },
  ],
  'lv13': [
    { title: '三三定式', subTopics: ['三三肩冲', '三三大飞挂', '三三小飞挂', '三三特性', '三三的变化'] },
    { title: '定式后续', subTopics: ['定式后的行棋', '脱先的判断', '定式的发展', '定式的配合', '定式后续手筋'] },
    { title: '双挂角', subTopics: ['双挂角的处理', '双挂角的应对', '双挂角变化', '双挂角实战'] },
    { title: '定式高级综合', subTopics: ['定式的灵活运用', '脱离定式', '创新定式', '定式与AI'] },
  ],
  'lv14': [
    { title: '布局原则', subTopics: ['金角银边草肚皮', '高低配合', '疏密得当', '大场与急所', '布局的速度', '布局的方向'] },
    { title: '常见布局', subTopics: ['二连星', '三连星', '星小目', '小目守角型', '对角星', '中国流', '迷你中国流', '高中国流', '错小目', '向小目'] },
    { title: '布局要点', subTopics: ['守角与挂角', '拆边', '夹击', '分投', '打入点选择', '布局的节奏'] },
    { title: '布局实战', subTopics: ['布局选点', '布局与定式', '布局的判断', '布局实战练习'] },
  ],
  'lv15': [
    { title: '中盘基础', subTopics: ['中盘的概念', '进攻与防守', '判断厚薄', '把握方向', '中盘的节奏', '中盘的判断'] },
    { title: '打入侵消', subTopics: ['打入的时机', '打入的点', '侵消的方法', '浅消与深打', '打入后的处理', '打入与治孤'] },
    { title: '攻防技巧', subTopics: ['攻击的方法', '防守的要领', '攻防转换', '缠绕攻击', '攻击的收获', '防守的反击'] },
    { title: '中盘实战', subTopics: ['中盘方向选择', '中盘胜负手', '中盘计算', '中盘实战练习'] },
  ],
  'lv16': [
    { title: '厚势运用', subTopics: ['厚势的价值', '如何利用厚势', '厚势与模样', '厚势的限度', '厚势的转化'] },
    { title: '弃子战术', subTopics: ['弃子的原理', '弃子争先', '弃子整形', '弃子杀棋', '弃子的计算'] },
    { title: '腾挪', subTopics: ['腾挪的概念', '腾挪的手法', '腾挪与弃子', '实战腾挪', '腾挪的变化'] },
    { title: '中盘综合', subTopics: ['中盘判断', '方向选择', '中盘胜负手', '中盘高级实战'] },
    { title: '中盘高级技巧', subTopics: ['急所的判断', '手筋的发现', '局部的计算', '全局的把握'] },
  ],
  'lv17': [
    { title: '收官概念', subTopics: ['什么是收官', '收官的重要性', '收官的顺序', '先手官子与后手官子', '收官的判断'] },
    { title: '官子计算', subTopics: ['官子的价值', '目数的计算', '逆收官子', '官子的大小比较', '官子的组合计算'] },
    { title: '常见官子型', subTopics: ['一线官子', '二线官子', '扳粘官子', '尖官子', '跳官子', '大伸腿', '小伸腿'] },
    { title: '收官综合', subTopics: ['收官顺序', '收官技巧', '收官实战', '收官的计算练习'] },
  ],
  'lv18': [
    { title: '实战技巧', subTopics: ['实战心态', '时间管理', '读棋方法', '判断形势', '胜负手', '反击的时机'] },
    { title: '复盘与提高', subTopics: ['复盘的方法', 'AI辅助复盘', '发现盲点', '建立棋感', '针对性训练'] },
    { title: '围棋之道', subTopics: ['围棋哲学', '棋如人生', '终身学习', '围棋的文化', '围棋与修养'] },
    { title: '综合实战演练', subTopics: ['全局视角', '实战心理', '大局观', '终局判断', '实战总结'] },
  ],
};

// ==================== 内容模板库 ====================

const SECTION_TEMPLATES = {
  theory: (topic: string, sub: string, level: number): string => {
    const depthIntro: Record<number, string> = {
      1: `${sub}是围棋入门阶段的重要内容。`,
      2: `${sub}是吃子技巧中的基础手法。`,
      3: `在掌握了基本吃子技巧后，${sub}是需要深入理解的重要概念。`,
      4: `${sub}属于高级吃子技巧，需要较强的计算能力。`,
      5: `${sub}是手筋运用中的关键技巧。`,
    };
    return `${depthIntro[Math.min(level, 5)] || depthIntro[5]}${topic}的核心思想在于：通过精确的计算和合理的行棋顺序，在局部获得最大的利益。理解${sub}的关键，在于对棋子间关系的准确判断，以及对后续变化的深入计算。在实际对局中，${sub}的运用需要结合全局形势来判断，不能仅看局部而忽略大局。`;
  },
  example: (topic: string, sub: string): string => {
    return `以${sub}为例：在实战中，当对方棋子出现弱点时，${topic}的手法往往能取得出其不意的效果。关键在于发现对方棋形的缺陷，并选择正确的攻击方向。注意观察对方棋子的气数和连接状态，这是决定${sub}能否成功的关键因素。通过反复练习，你可以逐步培养出发现${sub}机会的敏锐直觉。`;
  },
  tip: (topic: string, sub: string): string => {
    return `小贴士：在运用${sub}时，需要注意以下几点——首先，要确保自己的棋子没有更大的弱点被对方利用；其次，${topic}的时机非常重要，过早或过晚都可能适得其反；最后，在计算${sub}时，要考虑到对方的最强应对，不能只算己方的变化。`;
  },
  practice: (topic: string, sub: string): string => {
    return `练习建议：1. 在9路棋盘上摆出${sub}的基本型，反复练习直到熟练；2. 尝试在13路棋盘上运用${topic}的手法；3. 回顾自己的对局，寻找运用${sub}的机会；4. 做死活题时特别注意${topic}的运用时机。每天坚持练习15分钟，一个月后你会有明显进步。`;
  },
  summary: (topic: string, sub: string): string => {
    return `本课学习了${sub}的核心概念。${topic}是围棋技术体系中不可或缺的重要环节。掌握${sub}需要大量的实战练习和反复体会，建议在学习后多加练习，逐步将理论知识转化为实战能力。记住：围棋的进步来自于理解与练习的结合。`;
  },
};

// ==================== 生成引擎 ====================

function generateSections(topic: string, sub: string, level: number): LessonSection[] {
  return [
    {
      title: `理论讲解`,
      type: 'theory',
      content: SECTION_TEMPLATES.theory(topic, sub, level),
    },
    {
      title: `实战示例`,
      type: 'example',
      content: SECTION_TEMPLATES.example(topic, sub),
    },
    {
      title: `要点提示`,
      type: 'tip',
      content: SECTION_TEMPLATES.tip(topic, sub),
    },
    {
      title: `练习指导`,
      type: 'practice',
      content: SECTION_TEMPLATES.practice(topic, sub),
    },
    {
      title: `本课小结`,
      type: 'summary',
      content: SECTION_TEMPLATES.summary(topic, sub),
    },
  ];
}

function getDifficulty(level: number, subIndex: number, subTotal: number): 1 | 2 | 3 | 4 | 5 {
  const baseDifficulty = Math.min(Math.ceil(level / 4), 5);
  const progress = subTotal > 1 ? subIndex / (subTotal - 1) : 0;
  const adjusted = Math.min(Math.max(Math.round(baseDifficulty + progress - 0.5), 1), 5);
  return adjusted as 1 | 2 | 3 | 4 | 5;
}

function getDuration(difficulty: number): string {
  const durations: Record<number, string> = {
    1: '10分钟',
    2: '15分钟',
    3: '20分钟',
    4: '25分钟',
    5: '30分钟',
  };
  return durations[difficulty] || '15分钟';
}

/**
 * 为指定等级生成所有课程
 */
export function generateLessonsForLevel(levelId: string, levelName: string): CourseLesson[] {
  const topics = LEVEL_TOPICS[levelId];
  if (!topics) return [];

  const levelNum = parseInt(levelId.replace('lv', ''));
  const lessons: CourseLesson[] = [];
  let lessonNumber = 0;

  for (const topic of topics) {
    for (let i = 0; i < topic.subTopics.length; i++) {
      lessonNumber++;
      const sub = topic.subTopics[i];
      const difficulty = getDifficulty(levelNum, i, topic.subTopics.length);

      lessons.push({
        id: `${levelId}-${lessonNumber}`,
        number: lessonNumber,
        title: `${sub}`,
        description: `学习${levelName}中关于${sub}的知识与技巧`,
        duration: getDuration(difficulty),
        difficulty,
        level: levelId,
        objectives: [
          `理解${sub}的基本概念与原理`,
          `掌握${sub}的核心技巧与手法`,
          `学会在实战中运用${sub}`,
        ],
        keyPoints: [
          `${sub}的核心条件`,
          `${sub}的实施步骤`,
          `${sub}的常见变化与应对`,
        ],
        content: generateSections(topic.title, sub, levelNum),
        tip: `${sub}的关键在于对时机的把握，多加练习可以培养出敏锐的判断力。`,
        practice: [
          `在9路棋盘上练习${sub}的基本型`,
          `在实战对局中尝试运用${sub}`,
          `复盘时寻找${sub}的运用机会`,
        ],
      });
    }
  }

  return lessons;
}

/**
 * 为所有等级生成课程
 */
export function generateAllLessons(): Record<string, CourseLesson[]> {
  const levelNames: Record<string, string> = {
    lv1: '入门基础', lv2: '吃子技巧·初级', lv3: '吃子技巧·中级',
    lv4: '吃子技巧·高级', lv5: '手筋入门', lv6: '手筋进阶·上',
    lv7: '手筋进阶·下', lv8: '死活基础', lv9: '死活进阶·上',
    lv10: '死活进阶·下', lv11: '定式入门', lv12: '定式进阶·上',
    lv13: '定式进阶·下', lv14: '布局基础', lv15: '中盘战术·初级',
    lv16: '中盘战术·中级', lv17: '收官基础', lv18: '综合实战',
  };

  const result: Record<string, CourseLesson[]> = {};
  for (const [levelId, levelName] of Object.entries(levelNames)) {
    result[levelId] = generateLessonsForLevel(levelId, levelName);
  }
  return result;
}

/**
 * 获取总课程数
 */
export function getTotalLessonCount(): number {
  const all = generateAllLessons();
  return Object.values(all).reduce((sum, lessons) => sum + lessons.length, 0);
}
