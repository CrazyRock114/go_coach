// 围棋完整教程数据
import { LearningLevel, CourseLesson } from './types';

// ==================== 学习阶段定义 ====================

export const COURSE_LEVELS: LearningLevel[] = [
  {
    id: 'lv1-basics',
    name: '围棋入门',
    shortName: 'Lv.1',
    description: '从零开始认识围棋',
    icon: '🎯',
    color: '#4CAF50',
    lessons: [],
  },
  {
    id: 'lv2-capture-basic',
    name: '吃子技巧·初级',
    shortName: 'Lv.2',
    description: '掌握基础吃子方法',
    icon: '🎯',
    color: '#8BC34A',
    lessons: [],
  },
  {
    id: 'lv3-capture-mid',
    name: '吃子技巧·中级',
    shortName: 'Lv.3',
    description: '中级吃子技巧',
    icon: '⚔️',
    color: '#03A9F4',
    lessons: [],
  },
  {
    id: 'lv4-capture-adv',
    name: '吃子技巧·高级',
    shortName: 'Lv.4',
    description: '高级吃子手筋',
    icon: '⚔️',
    color: '#9C27B0',
    lessons: [],
  },
  {
    id: 'lv5-tactics-basic',
    name: '手筋入门',
    shortName: 'Lv.5',
    description: '接触经典手筋',
    icon: '🧠',
    color: '#FF9800',
    lessons: [],
  },
  {
    id: 'lv6-tactics-mid',
    name: '手筋进阶·上',
    shortName: 'Lv.6',
    description: '中级手筋技巧',
    icon: '🧠',
    color: '#E91E63',
    lessons: [],
  },
  {
    id: 'lv7-tactics-adv',
    name: '手筋进阶·下',
    shortName: 'Lv.7',
    description: '高级手筋技巧',
    icon: '🧠',
    color: '#F44336',
    lessons: [],
  },
  {
    id: 'lv8-life-death-basic',
    name: '死活基础',
    shortName: 'Lv.8',
    description: '理解死活本质',
    icon: '💀',
    color: '#607D8B',
    lessons: [],
  },
  {
    id: 'lv9-life-death-mid',
    name: '死活进阶·上',
    shortName: 'Lv.9',
    description: '常见死活型',
    icon: '💀',
    color: '#795548',
    lessons: [],
  },
  {
    id: 'lv10-life-death-adv',
    name: '死活进阶·下',
    shortName: 'Lv.10',
    description: '复杂死活',
    icon: '💀',
    color: '#455A64',
    lessons: [],
  },
  {
    id: 'lv11-opening-basic',
    name: '定式入门',
    shortName: 'Lv.11',
    description: '了解基本定式',
    icon: '🏛️',
    color: '#3F51B5',
    lessons: [],
  },
  {
    id: 'lv12-opening-star',
    name: '定式进阶·上',
    shortName: 'Lv.12',
    description: '星定式详解',
    icon: '🏛️',
    color: '#673AB7',
    lessons: [],
  },
  {
    id: 'lv13-opening-komoku',
    name: '定式进阶·下',
    shortName: 'Lv.13',
    description: '小目定式详解',
    icon: '🏛️',
    color: '#512DA8',
    lessons: [],
  },
  {
    id: 'lv14-layout-basic',
    name: '布局基础',
    shortName: 'Lv.14',
    description: '布局原则与常见布局',
    icon: '🎨',
    color: '#009688',
    lessons: [],
  },
  {
    id: 'lv15-middlegame-basic',
    name: '中盘战术·初级',
    shortName: 'Lv.15',
    description: '战斗基础',
    icon: '⚡',
    color: '#00BCD4',
    lessons: [],
  },
  {
    id: 'lv16-middlegame-adv',
    name: '中盘战术·中级',
    shortName: 'Lv.16',
    description: '中盘战斗进阶',
    icon: '⚡',
    color: '#00ACC1',
    lessons: [],
  },
  {
    id: 'lv17-endgame-basic',
    name: '收官基础',
    shortName: 'Lv.17',
    description: '官子入门',
    icon: '🏁',
    color: '#CDDC39',
    lessons: [],
  },
  {
    id: 'lv18-comprehensive',
    name: '综合实战',
    shortName: 'Lv.18',
    description: '整合提升',
    icon: '🏆',
    color: '#FFC107',
    lessons: [],
  },
];

// ==================== Lv.1 围棋入门课程 (5课) ====================

const lv1Lessons: CourseLesson[] = [
  {
    id: 'lv1-1',
    number: 1,
    title: '认识围棋',
    description: '了解棋盘、棋子和落子的基本概念',
    duration: '15分钟',
    difficulty: 1,
    level: 'lv1-basics',
    objectives: [
      '了解围棋的起源与发展',
      '认识围棋棋盘和棋子',
      '理解围棋"围地"的核心目标',
    ],
    keyPoints: [
      '棋盘由19×19条线组成，共361个交叉点',
      '9个星位，中心称为"天元"',
      '围棋的目标是围出更多的"地盘"',
    ],
    content: [
      {
        title: '围棋的起源',
        type: 'theory',
        content: `围棋起源于中国，有4000多年历史，相传由尧帝所创。围棋与琴、棋、书、画并称为"君子四艺"，是中华文化的瑰宝。

现代围棋在全球广泛流行，AlphaGo的出现更是让围棋成为人工智能时代的焦点。

围棋的棋盘和棋子构造简单，规则易懂，但变化无穷，被誉为"千古无同局"。`,
      },
      {
        title: '棋盘的认识',
        type: 'theory',
        content: `标准围棋棋盘为正方形，由纵横各19条直线组成，共形成361个交叉点（交叉点简称"交叉"）。

棋盘上有9个黑色小圆点，称为"星位"，分别位于四个角和四条边的中心点，以及棋盘正中心。正中心的星位称为"天元"。

对于初学者，可以先用9×9或13×13的小棋盘练习。`,
        board: {
          stones: [],
          boardSize: 9,
          highlights: [{ x: 4, y: 4 }],
          annotations: [{ position: { x: 4, y: 4 }, text: '天元' }],
        },
      },
      {
        title: '围棋的核心理念',
        type: 'theory',
        content: `围棋的核心目标：围出更多的"地盘"（目）

棋盘上的361个交叉点，最终会被双方瓜分。围住更多交叉点的一方获胜。

学习围棋，就是学习如何高效地围地，同时阻止对手围地。`,
      },
      {
        title: '小结',
        type: 'summary',
        content: `本节课学习了：
• 围棋的起源与文化
• 棋盘的结构（19×19、361个交叉点、9个星位）
• 围棋的核心目标：围地取性`,
      },
    ],
    tip: '初学者建议先从9×9小棋盘开始，熟悉后再过渡到标准棋盘。',
    practice: [
      '在棋盘上找到"天元"的位置',
      '数一数棋盘上一共有多少个交叉点',
      '说出围棋四个星位的位置',
    ],
  },
  {
    id: 'lv1-2',
    number: 2,
    title: '棋子的气',
    description: '理解围棋最核心的概念——气',
    duration: '20分钟',
    difficulty: 1,
    level: 'lv1-basics',
    objectives: [
      '理解"气"的概念——棋子的生命线',
      '掌握不同位置棋子的气数计算',
      '理解"无气则亡"的规则',
    ],
    keyPoints: [
      '中央棋子：4口气',
      '边上棋子：3口气',
      '角上棋子：2口气',
    ],
    content: [
      {
        title: '什么是"气"',
        type: 'theory',
        content: `"气"是围棋最核心的概念！

定义：棋子周围相邻的未占据交叉点，就是这枚棋子的"气"。

围棋中，棋子有气才能存活，无气则被提掉。`,
        board: {
          stones: [{ position: { x: 4, y: 4 }, player: 1 }],
          boardSize: 9,
          highlights: [
            { x: 3, y: 4 },
            { x: 5, y: 4 },
            { x: 4, y: 3 },
            { x: 4, y: 5 },
          ],
          annotations: [
            { position: { x: 3, y: 4 }, text: '气' },
            { position: { x: 5, y: 4 }, text: '气' },
          ],
        },
      },
      {
        title: '不同位置的气数',
        type: 'example',
        content: `中央的棋子：4口气
• 上下左右四个方向都有气

边上的棋子：3口气
• 边线挡住一个方向

角上的棋子：2口气
• 两条边线挡住两个方向`,
        board: {
          stones: [{ position: { x: 0, y: 0 }, player: 1 }],
          boardSize: 9,
          highlights: [{ x: 1, y: 0 }, { x: 0, y: 1 }],
          annotations: [
            { position: { x: 1, y: 0 }, text: '2气' },
          ],
        },
      },
      {
        title: '连接与气',
        type: 'theory',
        content: `多枚相邻的同色棋子会"连接"在一起，共同享有气。

连接后，气数会增加，但也需要考虑边角位置的影响。

棋子连接在一起比分散的棋子更难被吃掉。`,
        board: {
          stones: [
            { position: { x: 3, y: 3 }, player: 1 },
            { position: { x: 4, y: 3 }, player: 1 },
            { position: { x: 3, y: 4 }, player: 1 },
          ],
          boardSize: 9,
        },
      },
      {
        title: '无气则亡',
        type: 'theory',
        content: `围棋规则：当棋子的气全部被对方堵住（气数为0），这枚棋子就要被"提掉"！

提掉的棋子从棋盘上移除，对方可以在该位置落子。`,
      },
      {
        title: '记忆口诀',
        type: 'tip',
        content: `围棋棋子在棋盘，上下左右四个方向算气数。

中央四气边三气，角上只有两气最委屈。

棋子气尽无处逃，被人提掉泪淘淘。`,
      },
    ],
    tip: '记住：角上最容易死（2气），中央最难死（4气）。',
    practice: [
      '数一数天元位置的棋子有几口气',
      '数一数角上星位的棋子有几口气',
      '如果黑棋被白棋围住只剩1气，下一步会怎样',
    ],
  },
  {
    id: 'lv1-3',
    number: 3,
    title: '落子规则与提子',
    description: '掌握围棋的落子规则和提子方法',
    duration: '20分钟',
    difficulty: 1,
    level: 'lv1-basics',
    objectives: [
      '掌握围棋的落子规则',
      '理解提子的条件和时机',
      '理解"禁入点"的概念',
    ],
    keyPoints: [
      '黑棋先行，双方轮流落子',
      '落子后不可移动',
      '有气才能落子',
      '禁入点不可落子',
    ],
    content: [
      {
        title: '落子基本规则',
        type: 'theory',
        content: `落子五要素：
1. 黑棋先行，白棋后行
2. 双方轮流落子，一次一手
3. 棋子落在交叉点上（不是格子里！）
4. 落子后不可移动
5. 有气才能落子（禁入点不可落子）`,
      },
      {
        title: '提子条件',
        type: 'theory',
        content: `提子 = 将无气的棋子从棋盘上移除

提子的条件：当对方的棋子气数为0时，才能将其提掉。

提子后，这些位置变成空交叉点，双方后续都可以落子。`,
      },
      {
        title: '禁入点',
        type: 'theory',
        content: `禁入点 = 落子后自身无气，且无法提掉对方棋子的位置

禁止落子的两种情况：
1. 落子后自身立即无气
2. 且不能提掉对方的子

特殊情况：如果落子后能同时提掉对方的子（提子后自身有气），那么可以落子！`,
      },
      {
        title: '记忆口诀',
        type: 'tip',
        content: `落子规则记清楚，黑先白后不能糊涂。

交叉点上落棋子，落子不动是规矩。

提子需等气为零，禁入之点不可行。

提子还能有气在，这种情况可以行。`,
      },
    ],
    practice: [
      '黑棋刚落子后，白棋只剩1气，能否被提？',
      '黑棋能在被白棋完全围住的位置落子吗？',
      '如果落子后能提掉对方，是否可以落子？',
    ],
  },
  {
    id: 'lv1-4',
    number: 4,
    title: '活棋与死棋',
    description: '理解"眼"的概念和活棋的条件',
    duration: '25分钟',
    difficulty: 2,
    level: 'lv1-basics',
    objectives: [
      '理解"眼"的概念',
      '掌握活棋的条件（两个真眼）',
      '理解假眼的概念',
    ],
    keyPoints: [
      '眼：由己方棋子围成的封闭交叉点',
      '活棋：拥有两个或两个以上真眼',
      '假眼不能作为活棋的依据',
    ],
    content: [
      {
        title: '"眼"的概念',
        type: 'theory',
        content: `"眼"是围棋中极其重要的概念。

定义：由己方棋子围成的、封闭的交叉点，是棋子的"安全屋"。

眼越大、越多，棋越安全。`,
        board: {
          stones: [
            { position: { x: 2, y: 2 }, player: 1 },
            { position: { x: 3, y: 2 }, player: 1 },
            { position: { x: 4, y: 2 }, player: 1 },
            { position: { x: 2, y: 3 }, player: 1 },
            { position: { x: 4, y: 3 }, player: 1 },
            { position: { x: 2, y: 4 }, player: 1 },
            { position: { x: 3, y: 4 }, player: 1 },
            { position: { x: 4, y: 4 }, player: 1 },
          ],
          boardSize: 9,
          highlights: [{ x: 3, y: 3 }],
          annotations: [{ position: { x: 3, y: 3 }, text: '眼' }],
        },
      },
      {
        title: '真眼与假眼',
        type: 'theory',
        content: `真眼：被己方棋子完整、可靠地包围，对方无法破坏。可以作为活棋的依据。

假眼：看起来像眼，但对方可以破坏。不能作为活棋的依据。

区分方法：看对方能否进入这个交叉点。`,
      },
      {
        title: '活棋的条件',
        type: 'theory',
        content: `活棋的核心：两个真眼 ⭐

拥有两个或两个以上的真眼 = 活棋

无论对方如何进攻，都无法提掉！

为什么两个眼就活？
对方要提掉你的棋，必须填满你所有的气。
但要填满眼里的气，你已经活了。
因为眼本身是"己方围住的空点"。`,
      },
      {
        title: '死棋的情况',
        type: 'theory',
        content: `死棋 = 无法做出两个真眼

情况1：被围住且做不出两个眼
情况2：即使自由也无法做活（形状太差）`,
      },
      {
        title: '记忆口诀',
        type: 'tip',
        content: `活棋条件要记牢，两个真眼是法宝。

真眼完整围得住，假眼残缺可破掉。

没有两个眼，必定活不了，对方围住跑不掉。

围棋活棋最重要，眼多眼少要知道。`,
      },
    ],
    practice: [
      '什么样的眼是"真眼"？',
      '活棋需要几个真眼？',
      '如果一块棋只有一个眼，它是活棋还是死棋？',
    ],
  },
  {
    id: 'lv1-5',
    number: 5,
    title: '打劫入门',
    description: '理解"劫"的概念和打劫规则',
    duration: '20分钟',
    difficulty: 2,
    level: 'lv1-basics',
    objectives: [
      '理解"劫"的概念和产生原因',
      '掌握打劫的规则（不能立即提回）',
      '了解劫材的概念',
    ],
    keyPoints: [
      '劫：双方轮流互相提子的局面',
      '提劫后不能立即提回，必须先找劫材',
      '劫材多的一方在劫争中占优',
    ],
    content: [
      {
        title: '什么是"劫"',
        type: 'theory',
        content: `劫 = 双方轮流互相提子的局面

为什么要避免？
如果不禁止，双方可以无限循环提子，棋局无法结束。

所以围棋规则规定：一方提劫后，另一方不能立即提回！`,
      },
      {
        title: '打劫规则',
        type: 'theory',
        content: `围棋规则：
一方提劫后，另一方不能立即提回！
必须在别处落子"找劫材"，对方应一手后，才能提回。

正确打劫步骤：
1. 黑棋提劫
2. 白棋必须先在别处落子（找劫材）
3. 黑棋应劫后，白棋才能提回`,
      },
      {
        title: '劫材的概念',
        type: 'theory',
        content: `劫材 = 在别处落子，用来威胁对方，让对方不得不应，从而获得提劫权利。

好劫材的特点：
• 对方必须应对（价值大）
• 能迫使对方亏损

无忧劫 vs 生死劫：
• 无忧劫：劫材多的一方
• 生死劫：决定棋局胜负的关键劫`,
      },
      {
        title: '记忆口诀',
        type: 'tip',
        content: `打劫规则要记牢，提劫不能立即回。

必须先去找劫材，对方应后方能提。

劫材大小比一比，劫材多者笑嘻嘻。

无忧劫来我不怕，生死劫来要仔细。`,
      },
    ],
    practice: [
      '黑棋刚提了白棋一子，白棋能立即提回吗？',
      '打劫的正确步骤是什么？',
      '什么是"劫材"？',
    ],
  },
];

// ==================== Lv.2 吃子技巧·初级 (5课) ====================

const lv2Lessons: CourseLesson[] = [
  {
    id: 'lv2-1',
    number: 1,
    title: '抱吃——关门打狗',
    description: '最基础的吃子方法',
    duration: '15分钟',
    difficulty: 1,
    level: 'lv2-capture-basic',
    objectives: [
      '理解抱吃的原理',
      '掌握抱吃的应用场景',
      '能够识别抱吃的棋形',
    ],
    keyPoints: [
      '多方围堵，逐步收紧气数',
      '对方棋子孤立无援时最有效',
      '切断逃跑路线是核心',
    ],
    content: [
      {
        title: '什么是抱吃',
        type: 'theory',
        content: `抱吃 = 用多枚棋子将对方孤立棋子围住，从多个方向"抱"住对方，堵住所有逃跑路线。

特点：
• 对方棋子孤立无援（周围没有己方棋子接应）
• 从多方向围堵，逐步收紧气数
• 最基础、最常见的吃子方法`,
      },
      {
        title: '抱吃的原理',
        type: 'example',
        content: `抱吃的核心：切断对方棋子的逃跑路线

黑棋从两侧落子，白棋被围住，只能往一边跑。
黑棋继续围堵，直到白棋无路可逃被提掉。`,
        board: {
          stones: [
            { position: { x: 2, y: 2 }, player: 2 },
            { position: { x: 4, y: 2 }, player: 1 },
            { position: { x: 2, y: 4 }, player: 1 },
            { position: { x: 4, y: 4 }, player: 1 },
          ],
          boardSize: 9,
          highlights: [{ x: 3, y: 3 }],
        },
      },
      {
        title: '如何避免被抱吃',
        type: 'theory',
        content: `要点1：棋子不要过于孤立
要点2：注意逃跑方向，背后有己方棋子可接应
要点3：提前连接，避免被分割包围`,
      },
      {
        title: '记忆口诀',
        type: 'tip',
        content: `抱吃象形要记牢，多方围堵不轻饶。

孤立散子最易抱，逐步收紧气渐消。

关门打狗是妙招，逃跑无路被吃掉。

防范抱吃记三条，连接棋子路不遥。`,
      },
    ],
    practice: [
      '找一找哪里可以抱吃白棋',
      '如何避免自己的棋被抱吃？',
      '抱吃和普通围堵有什么区别？',
    ],
  },
  {
    id: 'lv2-2',
    number: 2,
    title: '门吃',
    description: '封住出口的吃子技巧',
    duration: '15分钟',
    difficulty: 1,
    level: 'lv2-capture-basic',
    objectives: [
      '理解门吃的原理',
      '掌握门吃的使用时机',
    ],
    keyPoints: [
      '门吃：切断对方逃跑的出口',
      '利用对方气紧效应',
      '为征子做准备',
    ],
    content: [
      {
        title: '什么是门吃',
        type: 'theory',
        content: `门吃 = 像关门一样，封住对方的出口

原理：当对方的棋子只剩一口气时，在逃跑方向上落子，关住"门"，对方就无法逃跑。

门吃通常是征子的准备动作。`,
      },
      {
        title: '门吃的示例',
        type: 'example',
        content: `白棋只剩一口气，往一个方向逃跑。
黑棋在逃跑方向落子，关住门，白棋被吃。`,
        board: {
          stones: [
            { position: { x: 2, y: 3 }, player: 2 },
            { position: { x: 3, y: 4 }, player: 1 },
            { position: { x: 3, y: 2 }, player: 1 },
            { position: { x: 4, y: 3 }, player: 1 },
          ],
          boardSize: 9,
          highlights: [{ x: 4, y: 3 }],
        },
      },
      {
        title: '门吃与抱吃的区别',
        type: 'theory',
        content: `门吃：对方还有逃跑方向，但在那个方向关门
抱吃：从多个方向围堵，没有逃跑方向

门吃更适合对付还有气的棋子，抱吃适合对付已经气数不多的棋子。`,
      },
    ],
    practice: [
      '找出图中哪里可以门吃白棋',
      '门吃和抱吃有什么不同？',
      '什么情况下用门吃，什么情况下用抱吃？',
    ],
  },
  {
    id: 'lv2-3',
    number: 3,
    title: '双吃与扑吃',
    description: '一子两用的吃子技巧',
    duration: '20分钟',
    difficulty: 1,
    level: 'lv2-capture-basic',
    objectives: [
      '理解双吃的原理——一子两用',
      '理解扑吃的原理——先送后吃',
    ],
    keyPoints: [
      '双吃：落子后同时威胁两处',
      '扑吃：送一子让对方气紧',
      '都能以小博大',
    ],
    content: [
      {
        title: '双吃（一箭双雕）',
        type: 'theory',
        content: `双吃 = 落子后，同时威胁两处棋形
对方必须选择一处保护，另一处必被吃

双吃的关键：找到同时影响两处棋子的落点`,
        board: {
          stones: [
            { position: { x: 2, y: 2 }, player: 2 },
            { position: { x: 2, y: 3 }, player: 2 },
            { position: { x: 2, y: 4 }, player: 2 },
            { position: { x: 3, y: 2 }, player: 2 },
            { position: { x: 3, y: 4 }, player: 2 },
            { position: { x: 4, y: 3 }, player: 1 },
          ],
          boardSize: 9,
          highlights: [{ x: 3, y: 3 }],
        },
      },
      {
        title: '扑吃（诱敌深入）',
        type: 'theory',
        content: `扑吃 = 故意送一子给对方吃，目的是让对方的棋气变紧，然后吃掉更多的棋子。

特点：
• 送1子 → 对方气紧 → 吃3-5子
• 净赚2-4子！`,
        board: {
          stones: [
            { position: { x: 2, y: 2 }, player: 1 },
            { position: { x: 3, y: 2 }, player: 1 },
            { position: { x: 2, y: 3 }, player: 1 },
            { position: { x: 3, y: 3 }, player: 2 },
          ],
          boardSize: 9,
          highlights: [{ x: 3, y: 3 }],
        },
      },
      {
        title: '记忆口诀',
        type: 'tip',
        content: `双吃妙在一子用，同时威胁两处凶。

对方分身乏术时，必有一处被掏空。

扑吃则是先送货，诱敌深入计谋多。

送子让敌气数紧，回头吃子收获颇。`,
      },
    ],
    practice: [
      '找一找哪里可以双吃',
      '扑吃的关键是什么？',
      '双吃和扑吃各有什么优势？',
    ],
  },
  {
    id: 'lv2-4',
    number: 4,
    title: '追吃（打吃）',
    description: '追击逃跑中的棋子',
    duration: '15分钟',
    difficulty: 1,
    level: 'lv2-capture-basic',
    objectives: [
      '理解追吃的概念',
      '掌握追吃的时机',
    ],
    keyPoints: [
      '追吃：对方已经跑，追上去打吃',
      '目标是让对方无路可逃',
      '需要连续追击',
    ],
    content: [
      {
        title: '什么是追吃',
        type: 'theory',
        content: `追吃（打吃）= 对方棋子已经只剩一口气，追上去打吃

与抱吃的区别：
• 抱吃：对方还有逃跑空间
• 追吃：对方已经在逃，只剩一口气

追吃后，对方必须逃跑，否则被提。`,
      },
      {
        title: '追吃的示例',
        type: 'example',
        content: `白棋已经在逃，只剩1气。
黑棋追上打吃，白棋必须逃。
黑棋继续追，直到白棋被提。`,
        board: {
          stones: [
            { position: { x: 3, y: 2 }, player: 1 },
            { position: { x: 4, y: 3 }, player: 2 },
            { position: { x: 5, y: 4 }, player: 1 },
          ],
          boardSize: 9,
          highlights: [{ x: 5, y: 4 }],
        },
      },
      {
        title: '追吃的注意事项',
        type: 'theory',
        content: `1. 追吃需要连续追击，准备好多步棋
2. 注意对方逃跑方向是否有己方棋子
3. 追到边角时，对方可能无路可逃`,
      },
    ],
    practice: [
      '找一找哪里可以追吃白棋',
      '追吃和抱吃有什么区别？',
      '追吃时需要注意什么？',
    ],
  },
  {
    id: 'lv2-5',
    number: 5,
    title: '吃子技巧综合练习',
    description: '综合运用各种吃子方法',
    duration: '20分钟',
    difficulty: 2,
    level: 'lv2-capture-basic',
    objectives: [
      '综合运用抱吃、门吃、双吃、扑吃',
      '提高实战中的吃子意识',
    ],
    keyPoints: [
      '观察对方棋子的气数',
      '寻找同时威胁多处的机会',
      '敢于送子以获取更大利益',
    ],
    content: [
      {
        title: '吃子技巧总结',
        type: 'summary',
        content: `抱吃：多方围堵，断其后路
门吃：关门打狗，封住出口
双吃：一箭双雕，同时威胁两处
扑吃：诱敌深入，送子换大
追吃：追击逃跑，步步紧逼`,
      },
      {
        title: '选择合适的吃子方法',
        type: 'theory',
        content: `实战中，要根据棋形选择最合适的吃子方法：

1. 对方孤立无援 → 抱吃
2. 对方只剩一气 → 门吃或追吃
3. 能同时威胁两处 → 双吃
4. 牺牲一子能吃更多 → 扑吃`,
      },
      {
        title: '实战练习要点',
        type: 'tip',
        content: `1. 养成数气的习惯
2. 观察对方棋子的连接情况
3. 寻找"一子两用"的机会
4. 不要贪心，该吃就吃`,
      },
    ],
    practice: [
      '在棋盘上练习各种吃子方法',
      '找一找实战中双吃的机会',
      '什么情况下扑吃最有效？',
    ],
  },
];

// ==================== 整合到 COURSE_LEVELS ====================

// 更新阶段数据，添加课程
COURSE_LEVELS[0].lessons = lv1Lessons;
COURSE_LEVELS[1].lessons = lv2Lessons;

// ==================== Lv.3 吃子技巧·中级课程 (5课) ====================

const lv3Lessons: CourseLesson[] = [
  {
    id: 'lv3-1',
    number: 1,
    title: '征子——千里追杀',
    description: '连续打吃让对手无处可逃',
    duration: '20分钟',
    difficulty: 2,
    level: 'lv3-capture-mid',
    objectives: [
      '理解征子的原理与条件',
      '掌握征子的方向选择',
      '了解征子的局限性（征子不利）',
    ],
    keyPoints: [
      '征子 = 连续打吃，迫使对方沿固定方向逃跑',
      '每次打吃只有一条逃跑路线',
      '边角是征子的天然助手',
      '征子路上有对方棋子 = 征子不利',
    ],
    content: [
      {
        title: '什么是征子',
        type: 'theory',
        content: `征子 = 从两侧交替打吃，迫使对方沿一条固定路线逃跑，最终在边角被提掉。

特点：
• 每步只有一条逃跑路线（像被"征"着走）
• 一旦开始，对方无法挣脱
• 跑到边角时，路越走越窄，最终被提

征子是最华丽的吃子技巧之一！`,
      },
      {
        title: '征子的棋盘示例',
        type: 'example',
        content: `白子被黑棋从两侧交替打吃，只能沿对角线方向逃跑。
每逃一步，黑棋就追一步，最终白棋跑到边角被提。`,
        board: {
          stones: [
            { position: { x: 2, y: 3 }, player: 2 },
            { position: { x: 1, y: 2 }, player: 1 },
            { position: { x: 2, y: 4 }, player: 1 },
            { position: { x: 3, y: 2 }, player: 1 },
          ],
          boardSize: 9,
          highlights: [{ x: 3, y: 3 }],
          arrows: [{ from: { x: 3, y: 3 }, to: { x: 4, y: 4 } }],
        },
      },
      {
        title: '征子不利',
        type: 'tip',
        content: `⚠️ 征子最大的风险：逃跑路线上有对方的棋子！

如果对方在逃跑路线附近有子，征子就会失败，因为你打吃的子反而会被对方提掉。

口诀：征子之前先看路，路上有敌切莫征！`,
      },
      {
        title: '记忆口诀',
        type: 'tip',
        content: `征子千里追杀猛，交替打吃路不通。

边角是敌归途穷，跑到尽头一场空。

征前务必看前路，路上有敌莫盲从。

征子不利速收手，转换方向再进攻。`,
      },
    ],
    practice: [
      '在棋盘上摆出征子形势，练习追杀',
      '征子路上有对方棋子时该怎么办？',
      '征子和追吃有什么区别？',
    ],
  },
  {
    id: 'lv3-2',
    number: 2,
    title: '枷吃——瓮中捉鳖',
    description: '从远处罩住对方棋子',
    duration: '20分钟',
    difficulty: 2,
    level: 'lv3-capture-mid',
    objectives: [
      '理解枷吃的原理',
      '掌握枷吃与征子的选择时机',
    ],
    keyPoints: [
      '枷吃 = 从远处落子，罩住对方使其无法逃脱',
      '不需要连续追击，一子定乾坤',
      '征子不利时，考虑枷吃',
    ],
    content: [
      {
        title: '什么是枷吃',
        type: 'theory',
        content: `枷吃 = 在对方棋子的远处（通常是斜向一格）落子，像"枷锁"一样罩住对方，使其无法逃脱。

特点：
• 不需要连续追击
• 一子就能困住对方
• 适合对方气数不多但征子不利的情况`,
      },
      {
        title: '枷吃的示例',
        type: 'example',
        content: `白子试图逃跑，但黑棋在远处落下一子，
像枷锁一样将白子罩住，白子怎么跑都逃不掉。`,
        board: {
          stones: [
            { position: { x: 4, y: 4 }, player: 2 },
            { position: { x: 3, y: 3 }, player: 1 },
            { position: { x: 5, y: 3 }, player: 1 },
            { position: { x: 3, y: 5 }, player: 1 },
            { position: { x: 5, y: 5 }, player: 1 },
          ],
          boardSize: 9,
          highlights: [{ x: 4, y: 4 }],
        },
      },
      {
        title: '枷吃 vs 征子',
        type: 'theory',
        content: `征子不利时 → 考虑枷吃！

征子：连续追击，但路上有敌会失败
枷吃：一步到位，不受路上敌子影响

选择原则：
1. 征子有利 → 用征子（更安全）
2. 征子不利 → 用枷吃（但需确认对方真的逃不掉）`,
      },
    ],
    practice: [
      '摆出征子不利的局面，尝试用枷吃解决',
      '枷吃的关键落点在哪里？',
      '什么情况下枷吃也会失败？',
    ],
  },
  {
    id: 'lv3-3',
    number: 3,
    title: '倒扑——将计就计',
    description: '先送后吃的巧妙手筋',
    duration: '20分钟',
    difficulty: 2,
    level: 'lv3-capture-mid',
    objectives: [
      '理解倒扑的原理',
      '掌握倒扑的识别方法',
    ],
    keyPoints: [
      '倒扑 = 送一子给对方提，提后对方气更紧，再吃回更多',
      '关键：提子后立刻反打',
      '先亏后赚，以少换多',
    ],
    content: [
      {
        title: '什么是倒扑',
        type: 'theory',
        content: `倒扑 = 故意送一子让对方提，对方提子后气反而更紧，然后你立刻反打吃回更多的子。

原理：
1. 你送一子 → 对方提掉
2. 提掉后，对方棋形出现弱点
3. 你立刻反打 → 吃回更多子

净效果：送1子，吃2-5子，大赚！`,
      },
      {
        title: '倒扑的棋盘示例',
        type: 'example',
        content: `黑棋送一子到白棋虎口，白棋提掉后，
黑棋立刻在原位反打，吃掉白棋更多的子。`,
        board: {
          stones: [
            { position: { x: 3, y: 3 }, player: 2 },
            { position: { x: 3, y: 4 }, player: 2 },
            { position: { x: 4, y: 3 }, player: 2 },
            { position: { x: 2, y: 3 }, player: 1 },
            { position: { x: 2, y: 4 }, player: 1 },
            { position: { x: 4, y: 4 }, player: 1 },
          ],
          boardSize: 9,
          highlights: [{ x: 3, y: 4 }],
        },
      },
      {
        title: '识别倒扑的方法',
        type: 'tip',
        content: `如何发现倒扑机会？

1. 观察对方棋子的气 —— 是否只剩2气
2. 找到送子的点 —— 送后对方提子位置是否暴露弱点
3. 验证反打 —— 提子后能否立刻打吃更多

口诀：倒扑送子不心疼，提后反打吃更多！`,
      },
    ],
    practice: [
      '在棋盘上找出倒扑的机会',
      '倒扑和扑吃有什么区别？',
      '为什么倒扑要先送一子？',
    ],
  },
  {
    id: 'lv3-4',
    number: 4,
    title: '接不归——断其归路',
    description: '让对方无法连接的吃子技巧',
    duration: '20分钟',
    difficulty: 2,
    level: 'lv3-capture-mid',
    objectives: [
      '理解接不归的原理',
      '掌握切断连接的技巧',
    ],
    keyPoints: [
      '接不归 = 打吃后，对方无法与己方棋子连接',
      '关键是切断连接点',
      '利用对方气紧的弱点',
    ],
    content: [
      {
        title: '什么是接不归',
        type: 'theory',
        content: `接不归 = 打吃对方的棋子，对方想与己方棋子连接逃跑，但连接点被你控制，无法接上。

原理：
1. 对方棋子被打吃
2. 对方想连接己方棋子逃跑
3. 但连接点被你的棋子占据
4. 对方"接不归"，只能被提

就像桥被拆了，过不了河！`,
      },
      {
        title: '接不归的示例',
        type: 'example',
        content: `白棋被打吃，想往己方棋子方向连接逃跑。
但黑棋已经占据了连接的关键点，白棋接不上，被提。`,
        board: {
          stones: [
            { position: { x: 3, y: 3 }, player: 2 },
            { position: { x: 3, y: 4 }, player: 2 },
            { position: { x: 5, y: 4 }, player: 2 },
            { position: { x: 2, y: 3 }, player: 1 },
            { position: { x: 2, y: 4 }, player: 1 },
            { position: { x: 4, y: 3 }, player: 1 },
            { position: { x: 4, y: 5 }, player: 1 },
          ],
          boardSize: 9,
          highlights: [{ x: 4, y: 4 }],
        },
      },
      {
        title: '记忆口诀',
        type: 'tip',
        content: `接不归如断桥过，对方想逃无处躲。

切断连接是关键，占住要点不放过。

打吃之后再断路，接不上归终被捉。

实战多寻此机会，切断即是大收获。`,
      },
    ],
    practice: [
      '在棋盘上练习切断对方连接',
      '接不归的关键是什么？',
      '如何制造接不归的机会？',
    ],
  },
  {
    id: 'lv3-5',
    number: 5,
    title: '吃子技巧·中级综合',
    description: '综合运用征子、枷吃、倒扑、接不归',
    duration: '25分钟',
    difficulty: 3,
    level: 'lv3-capture-mid',
    objectives: [
      '综合运用中级吃子技巧',
      '根据棋形选择最佳吃子方法',
    ],
    keyPoints: [
      '征子：连续追击，注意路上有无敌子',
      '枷吃：一子罩住，征子不利时使用',
      '倒扑：送子换大，先亏后赚',
      '接不归：切断连接，让对方接不上',
    ],
    content: [
      {
        title: '中级吃子技巧总结',
        type: 'summary',
        content: `征子：千里追杀，交替打吃到边角
枷吃：瓮中捉鳖，远处落子一招制敌
倒扑：将计就计，送1吃多净赚子
接不归：断其归路，切断连接让对方接不上

选择原则：
• 征子有利 → 征子（最华丽）
• 征子不利 → 枷吃（最稳健）
• 对方气紧可送子 → 倒扑（最巧妙）
• 对方想连接逃跑 → 接不归（最实用）`,
      },
      {
        title: '实战选择策略',
        type: 'theory',
        content: `面对一个可以吃的棋形，如何选择？

第一步：数气 —— 对方几气？
第二步：看路 —— 逃跑方向有什么？
第三步：选法 —— 哪种方法最稳妥？

2气 → 可能倒扑或直接叫吃
3气 → 征子或枷吃
有连接 → 考虑接不归
逃跑路线有敌 → 不征子，用枷吃`,
      },
      {
        title: '常见错误',
        type: 'tip',
        content: `❌ 征子不看路 → 路上有敌，征子失败反被吃
❌ 枷吃位置不对 → 对方能从另一方向逃脱
❌ 倒扑时机不对 → 送子后吃不回来，亏了
❌ 忽略对方连接 → 打吃后被对方接上，白忙

✅ 正确做法：先观察，再计算，最后出手！`,
      },
    ],
    practice: [
      '摆出一个棋局，尝试用不同方法吃子',
      '征子不利时应该怎么做？',
      '倒扑送子后为什么能吃回更多？',
    ],
  },
];

// ==================== 导出所有课程数据 ====================

// 用于兼容原有的 learn/page.tsx
export const ALL_COURSE_LESSONS: CourseLesson[] = [
  ...lv1Lessons,
  ...lv2Lessons,
  ...lv3Lessons,
];

// 根据阶段ID获取课程
export function getLessonsByLevel(levelId: string): CourseLesson[] {
  const level = COURSE_LEVELS.find(l => l.id === levelId);
  return level?.lessons || [];
}

// 获取所有已完成的课程ID列表
export const COMPLETED_LESSONS: string[] = [];

// 获取下一个未完成的课程
export function getNextLesson(currentLessonId?: string): CourseLesson | null {
  const allLessons = COURSE_LEVELS.flatMap(l => l.lessons);
  if (!currentLessonId) {
    return allLessons[0] || null;
  }
  
  const currentIndex = allLessons.findIndex(l => l.id === currentLessonId);
  if (currentIndex === -1 || currentIndex === allLessons.length - 1) {
    return null;
  }
  
  return allLessons[currentIndex + 1];
}

// 获取上一个课程
export function getPreviousLesson(currentLessonId: string): CourseLesson | null {
  const allLessons = COURSE_LEVELS.flatMap(l => l.lessons);
  const currentIndex = allLessons.findIndex(l => l.id === currentLessonId);
  if (currentIndex <= 0) {
    return null;
  }
  
  return allLessons[currentIndex - 1];
}
