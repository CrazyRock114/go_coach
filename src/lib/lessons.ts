// 围棋完整教程数据
import { LearningLevel, CourseLesson } from './types';
import { lv1Extra, lv2Extra, lv3Extra, lv4Extra, lv5Extra, lv6Extra, lv7Extra, lv8Extra, lv9Extra, lv10Extra, lv11Extra, lv12Extra, lv13Extra, lv14Extra, lv15Extra, lv16Extra, lv17Extra, lv18Extra } from './lessons-extra';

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

// ==================== Lv.4 吃子技巧·高级 (5课) ====================

const lv4Lessons: CourseLesson[] = [
  {
    id: 'lv4-1', number: 1, title: '扑——舍小取大',
    description: '学习扑的高级吃子技巧',
    duration: '20分钟', difficulty: 3, level: 'lv4',
    objectives: ['理解扑的手筋原理', '掌握扑的实战应用时机', '学会识别扑的机遇'],
    keyPoints: ['扑是故意送一子给对方吃，使对方气更紧', '扑后对方提子反而让己方获得更多利益', '常用于破眼、制造缺陷、收紧对方气'],
    content: [
      { title: '扑的原理', type: 'theory' as const, content: `扑是围棋中一种高级的吃子技巧，核心思想是"将欲取之，必先与之"。

当对方一块棋有特定的形状缺陷时，我们可以主动送一子给对方提，但提子后对方的气反而变得更紧，或者形状变得更差，从而给我们创造进一步攻击的机会。` },
      { title: '扑的典型场景', type: 'example' as const, content: `1. 破眼：对方想做两只眼，我们扑一个子，对方提后只有一只眼
2. 紧气：对杀时扑一子，对方提后气反而更少
3. 制造断点：扑后对方棋形出现新的弱点

扑的关键在于"算清楚"——送子之后的变化必须计算准确，否则就是白白送子。` },
      { title: '小结', type: 'summary' as const, content: `扑是送子战术，提子后反而气更紧或形更差。记住：先亏后赚，计算必须精确。` },
    ],
  },
  {
    id: 'lv4-2', number: 2, title: '挖——中间突破',
    description: '学习挖的手筋技巧',
    duration: '20分钟', difficulty: 3, level: 'lv4',
    objectives: ['掌握挖的手筋技巧', '学会利用对方棋形缺陷从中间突破', '理解挖与断的配合'],
    keyPoints: ['挖是在对方两子之间落子，制造断点', '挖后对方无论怎样应都会产生弱点', '常与扑、断等手筋配合使用'],
    content: [
      { title: '挖的原理', type: 'theory' as const, content: `挖是围棋中非常重要的突破技巧，通过在对方两子之间的空点落子来制造麻烦。

当对方两子之间有一个空点时，在这个空点落子就叫"挖"。挖入后，对方无论从哪边挡，另一边都会出现断点或其他弱点。` },
      { title: '挖的应用', type: 'example' as const, content: `1. 制造断点：挖入后对方必须选择一边连接，另一边就被切断
2. 破眼：在对方眼位中间挖一子，破坏其做眼空间
3. 对杀紧气：挖入使对方棋形气更紧

挖之前要计算清楚挖入之后对方的各种应手和后续变化。` },
      { title: '小结', type: 'summary' as const, content: `挖是在对方两子间落子制造断点或弱点。计算清楚再挖，不可盲目。` },
    ],
  },
  {
    id: 'lv4-3', number: 3, title: '点——刺中要害',
    description: '学习点的攻击手法',
    duration: '20分钟', difficulty: 3, level: 'lv4',
    objectives: ['掌握点的攻击手法', '学会在对方棋形要害处落子', '理解点眼和点方的区别'],
    keyPoints: ['点是在对方棋形内部的关键位置落子', '点眼是破坏对方做眼的要害手法', '点方是攻击对方棋形弱点的手法'],
    content: [
      { title: '点的分类', type: 'theory' as const, content: `点是围棋中一种精细的攻击手法，就像针灸一样在对方棋形的要害处落子。

点眼：在对方可能做眼的位置落子，直接破坏对方的眼位。这是杀死对方大龙的关键手法。
点方：在对方棋形的弱点处落子，使对方无法同时兼顾两处。` },
      { title: '点的实战要点', type: 'example' as const, content: `- 点之前必须确认点的位置确实是对方的要害
- 点后要有后续手段，不能点完就走
- 点的时机很重要，过早或过晚都不行

经典棋形——点杀：当对方一块棋看似有两只眼，但实际上中间有弱点时，一"点"就能让两只眼变成一只，从而杀死整块棋。` },
      { title: '小结', type: 'summary' as const, content: `点是在对方要害处落子，破眼或制造弱点。时机和后续手段缺一不可。` },
    ],
  },
  {
    id: 'lv4-4', number: 4, title: '长与立——延伸的力量',
    description: '学习长和立的手筋',
    duration: '20分钟', difficulty: 3, level: 'lv4',
    objectives: ['掌握长和立的手筋', '理解延伸棋子对气的影响', '学会选择正确的延伸方向'],
    keyPoints: ['长是沿原有方向延伸一子，增加己方气数', '立是向边线方向延伸，特别在边角战斗中重要', '长和立都能在关键时刻增加己方气数赢得对杀'],
    content: [
      { title: '长的原理', type: 'theory' as const, content: `长是沿着己方棋子已有的方向再延伸一步。在对杀中，多一口气就多一分胜算，而"长"恰好能增加气数。

立是向边线方向延伸棋子，特别在边角战斗中，"立"的价值更大，因为边线天然限制对方的攻击方向。` },
      { title: '长与立的选择', type: 'example' as const, content: `- 需要增加气数时：选择能最大限度增加气的方向
- 需要连接己方棋子时：朝己方棋子方向长
- 边角战斗中：优先考虑立

在对杀中，该长不长往往会导致少一口气而失败。有时候"长一手"看似慢，实则是赢得对杀的关键。` },
      { title: '小结', type: 'summary' as const, content: `长和立是延伸棋子增加气数的关键手法。对杀中该长就长，不可犹豫。` },
    ],
  },
  {
    id: 'lv4-5', number: 5, title: '吃子技巧·高级综合',
    description: '综合运用高级吃子技巧',
    duration: '25分钟', difficulty: 4, level: 'lv4',
    objectives: ['综合运用扑、挖、点、长、立等高级技巧', '学会在实战中选择最优吃子手法', '培养复杂局面下的计算能力'],
    keyPoints: ['高级吃子往往是多种手筋的组合', '计算能力是高级吃子的基础', '选择最简明的路径是关键'],
    content: [
      { title: '组合手筋', type: 'theory' as const, content: `实战中经常需要连续使用多种手筋才能达到目的：
1. 先挖制造断点，再断吃
2. 先扑收紧气，再叫吃
3. 先点破眼，再杀死整块棋` },
      { title: '计算方法', type: 'example' as const, content: `1. 先看清目标：最终要吃哪块棋
2. 逆向推理：要吃掉它需要什么条件
3. 正向验证：按计划落子后对方最强应手是什么

常见错误：
- 手筋顺序错误：先扑后挖和先挖后扑效果完全不同
- 忽视对方抵抗：对方可能有反扑、反挖等应对
- 过度追求手筋：有时候简单直接的方法更有效` },
      { title: '小结', type: 'summary' as const, content: `高级吃子的核心不是记住多少手筋，而是计算能力和对棋形的敏锐感觉。` },
    ],
  },
];

// ==================== Lv.5 手筋入门 (4课) ====================

const lv5Lessons: CourseLesson[] = [
  { id: 'lv5-1', number: 1, title: '什么是手筋', description: '理解手筋的概念与意义', duration: '15分钟', difficulty: 2, level: 'lv5', objectives: ['理解手筋的概念', '区分手筋与普通着手', '建立手筋意识'], keyPoints: ['手筋是局部最有效的着手', '手筋往往出人意料但效果显著', '好棋和俗手的区别在于效率'], content: [
    { title: '手筋的定义', type: 'theory' as const, content: `手筋是指在局部战斗中，效率最高、效果最好的着手。一个手筋往往能起到"一子定乾坤"的效果。

手筋与俗手的区别：
- 手筋：效率高，达到目的同时保留更多后续手段
- 俗手：效率低，虽然暂时达到目的但损失了更多` },
    { title: '手筋意识', type: 'tip' as const, content: `每一步棋之前先想一想："有没有更好的下法？"这就是培养手筋意识的开始。

举例：同样是叫吃，从内侧叫吃（手筋）和从外侧叫吃（俗手）效果完全不同。内侧叫吃后对方逃跑方向受限，外侧叫吃后对方可以自由选择方向。` },
    { title: '小结', type: 'summary' as const, content: `手筋是局部最高效的着手，与俗手的区别在于效率。培养"有没有更好下法"的意识。` },
  ] },
  { id: 'lv5-2', number: 2, title: '扳——正面交锋', description: '学习扳的手筋', duration: '20分钟', difficulty: 2, level: 'lv5', objectives: ['掌握扳的手筋', '理解扳头的先手意义', '学会扳与反扳的应对'], keyPoints: ['扳是在对方棋子正面贴着扳过', '扳头夺取行进方向的控制权', '二子头必扳是重要口诀'], content: [
    { title: '扳的原理', type: 'theory' as const, content: `当对方一子与己方一子相邻时，在对方正面贴着落子并扳过，就叫"扳"。扳能夺取对方行进方向的控制权。

"二子头必扳"——当对方两子并排时，在头部扳一手非常重要，这是围棋的重要口诀。` },
    { title: '扳的应用', type: 'example' as const, content: `1. 扳头：阻止对方的发展方向
2. 扭断：扳后对方如果扳回来就形成扭断
3. 连扳：连续扳两次，强力夺取控制权

注意：扳虽然强力，但如果扳的方向错误反而帮了对方。要选择正确的扳方向。` },
    { title: '小结', type: 'summary' as const, content: `扳是正面交锋手法，二子头必扳。方向选择至关重要。` },
  ] },
  { id: 'lv5-3', number: 3, title: '虎——保护弱点', description: '学习虎的防守手筋', duration: '20分钟', difficulty: 2, level: 'lv5', objectives: ['掌握虎的防守手筋', '理解虎口形成的保护', '学会用虎连接和做眼'], keyPoints: ['虎是两子之间留一个空点形成虎口', '虎口天然保护断点', '虎形是做眼和连接的好形'], content: [
    { title: '虎的原理', type: 'theory' as const, content: `两颗己方棋子呈斜线排列，中间留一个空点，这个空点就叫"虎口"。对方如果敢在虎口落子，立即被叫吃。

虎的作用：保护断点、做眼、连接。` },
    { title: '虎与接的区别', type: 'example' as const, content: `虎：间接补断，保留更多变化
接：直接连接，更牢固但效率略低

在大多数情况下，虎比接更好，因为虎保留了更多后续手段和变化。` },
    { title: '小结', type: 'summary' as const, content: `虎是两子间留空点形成虎口，保护弱点的好手。通常虎比接更好。` },
  ] },
  { id: 'lv5-4', number: 4, title: '飞——轻灵布局', description: '学习飞的行棋手法', duration: '20分钟', difficulty: 2, level: 'lv5', objectives: ['掌握飞的行棋手法', '理解飞的轻灵特点', '学会小飞和大飞的区别'], keyPoints: ['飞是日字形落子，比跳更轻灵', '小飞比大飞更坚实', '飞在布局和侵消中常用'], content: [
    { title: '飞的分类', type: 'theory' as const, content: `小飞：走日字形对角，即横1纵2或横2纵1，是最常见的飞
大飞：比小飞远一格，横1纵3或横3纵1，更远但更薄

飞的特点：轻灵不接触、快速扩展、灵活可变` },
    { title: '飞的应用', type: 'example' as const, content: `1. 布局：快速抢占大场
2. 侵消：从对方势力边缘飞入
3. 出头：从包围中飞出

注意：飞的弱点是中间有断点，对方可能通过靠断来攻击飞形的弱点。` },
    { title: '小结', type: 'summary' as const, content: `飞是日字形轻灵落子，布局和侵消的常用手法。注意断点弱点。` },
  ] },
];

// ==================== Lv.6 手筋进阶·上 (4课) ====================

const lv6Lessons: CourseLesson[] = [
  { id: 'lv6-1', number: 1, title: '夹——侧翼攻击', description: '学习夹的手筋技巧', duration: '20分钟', difficulty: 3, level: 'lv6', objectives: ['掌握夹的手筋技巧', '理解夹与攻击的配合', '学会选择夹的时机'], keyPoints: ['夹是在对方棋子两侧同时施加压力', '夹击常常配合其他方向已有棋子', '夹的位置选择决定效果好坏'], content: [
    { title: '夹的原理', type: 'theory' as const, content: `当对方一子或几子在某方向上缺少支援时，在侧面夹一手，配合另一方向的己方棋子，形成两面夹击。

分类：低夹（紧贴，攻击性强）、高夹（远一路，灵活性好）、一间夹、二间夹` },
    { title: '夹的实战', type: 'example' as const, content: `1. 夹击对方挂角之子
2. 夹击对方逃跑之子的侧面
3. 配合征子形成夹击

注意夹的时候要关注对方是否有反夹的手段。` },
    { title: '小结', type: 'summary' as const, content: `夹是侧翼两面夹击的手筋。注意对方反夹手段。` },
  ] },
  { id: 'lv6-2', number: 2, title: '靠——贴身近战', description: '学习靠的手筋', duration: '20分钟', difficulty: 3, level: 'lv6', objectives: ['掌握靠的手筋', '理解靠的战斗作用', '学会靠与扳的组合'], keyPoints: ['靠是紧贴对方棋子落子', '靠能试探对方应手', '靠常引发接触战'], content: [
    { title: '靠的作用', type: 'theory' as const, content: `在对方棋子旁边紧贴落子，直接与对方接触。靠之后通常会引发扳、退、长等一连串接触战。

1. 试探：靠一手看对方如何应
2. 借力：靠在对方棋上利用对方整形
3. 破形：靠在对方好形上使其变差` },
    { title: '靠与扳的配合', type: 'example' as const, content: `靠一手后，对方如果扳，己方可以反扳或退，形成各种变化。这是最常见的接触战模式。

注意：靠之前要算清靠之后的战斗变化，否则可能反而被对方利用。` },
    { title: '小结', type: 'summary' as const, content: `靠是贴身近战手法，试探和借力的利器。要算清后续变化。` },
  ] },
  { id: 'lv6-3', number: 3, title: '退——以退为进', description: '学习退的手筋', duration: '20分钟', difficulty: 3, level: 'lv6', objectives: ['掌握退的手筋', '理解退让中的进击', '学会退与冲的配合'], keyPoints: ['退是向后退一步保留变化', '退往往比冲更好', '退后保留更多后续手段'], content: [
    { title: '退的智慧', type: 'theory' as const, content: `在与对方接触时，不选择正面冲断或扳过，而是后退一步。退后己方棋形更坚实，同时保留了各种后续手段。

退的优势：棋形坚实、保留后续手段、让对方难以找到攻击目标` },
    { title: '退与冲的选择', type: 'example' as const, content: `冲：正面突破，气势强但可能被挡
退：后退一步，坚实但可能被看成软弱

初学者常常喜欢冲，但高手更懂得退的妙处。"退"往往是比"冲"更好的选择。` },
    { title: '小结', type: 'summary' as const, content: `退是以退为进的手筋，坚实且保留变化。高手善退。` },
  ] },
  { id: 'lv6-4', number: 4, title: '手筋综合·上', description: '综合运用手筋技巧', duration: '25分钟', difficulty: 3, level: 'lv6', objectives: ['综合运用扳、虎、飞、夹等手筋', '在实战中选择正确手筋', '培养棋形感觉'], keyPoints: ['手筋选择要看全局形势', '好形与愚形的区别', '手筋是计算与直觉的结合'], content: [
    { title: '好形与愚形', type: 'theory' as const, content: `好形：效率高，连接好，眼位丰富（跳形、飞形、虎形）
愚形：效率低，重复，气少（空三角、团形）

手筋选择原则：效率优先、保留变化、考虑全局` },
    { title: '实战选择', type: 'example' as const, content: `每一步棋之前问自己：
1. 这步棋的目的是什么？
2. 有没有效率更高的下法？
3. 对方最强的应对是什么？

培养对好形和愚形的感觉，是提高棋力的重要途径。` },
    { title: '小结', type: 'summary' as const, content: `好形出好手筋，培养棋形感觉是关键。` },
  ] },
];

// ==================== Lv.7 手筋进阶·下 (4课) ====================

const lv7Lessons: CourseLesson[] = [
  { id: 'lv7-1', number: 1, title: '渡——暗度陈仓', description: '学习渡过的手筋', duration: '20分钟', difficulty: 3, level: 'lv7', objectives: ['掌握渡过的手筋', '理解在对方棋子下方通过', '学会底线渡过的技巧'], keyPoints: ['渡是在对方棋子下方通过连接己方', '底线渡过是最常见的渡过方式', '渡过可以化解对方的攻击'], content: [
    { title: '渡的原理', type: 'theory' as const, content: `当己方两块棋被对方分隔，但中间只有一线之隔时，可以从底线（第一线或第二线）渡过连接。

渡过的价值：让两块弱棋变成一块强棋，极大地改变局部力量对比。` },
    { title: '渡的类型', type: 'example' as const, content: `1. 底线渡过：在第一线或第二线落子
2. 挤渡：在对方棋形缺陷处挤一手同时渡过
3. 尖渡：用尖的手法从对方棋子间穿过

注意渡过时对方是否能在渡过的路线上挡住。` },
    { title: '小结', type: 'summary' as const, content: `渡是在对方棋子下方通过连接己方的手筋，化弱为强。` },
  ] },
  { id: 'lv7-2', number: 2, title: '断——分而治之', description: '学习断的手筋', duration: '20分钟', difficulty: 3, level: 'lv7', objectives: ['掌握断的手筋', '理解切断对方连接的重要性', '学会断与被断的攻防'], keyPoints: ['断是切断对方棋子的连接', '断点往往是对方最薄弱的地方', '有断必断是攻击的重要原则'], content: [
    { title: '断的原则', type: 'theory' as const, content: `在对方两子的连接处落子，将对方的一块棋分成两块。切断后对方顾此失彼。

有断必断：如果对方有断点，断一手往往是最有效的攻击。` },
    { title: '断的攻防', type: 'example' as const, content: `攻方：寻找断点，一击必杀
守方：提前补断，不给对方机会

注意：断之前要确认切断后自己能否获利。如果断了反而被对方反吃，那就是"断错了"。` },
    { title: '小结', type: 'summary' as const, content: `断是切断对方连接分而治之的攻击手筋。有断必断，但要注意后续。` },
  ] },
  { id: 'lv7-3', number: 3, title: '挤——寻找缝隙', description: '学习挤的手筋', duration: '20分钟', difficulty: 3, level: 'lv7', objectives: ['掌握挤的手筋', '理解在对方棋形缝隙中施压', '学会挤与扑的组合'], keyPoints: ['挤是在对方棋形缝隙中落子施压', '挤能迫使对方走坏形', '挤与扑常常配合使用'], content: [
    { title: '挤的应用', type: 'theory' as const, content: `当对方棋形有缝隙时，在缝隙中挤入一子，迫使对方走出坏形或者暴露更多弱点。

挤的典型应用：挤使对方走成愚形、挤出断点、挤破眼位` },
    { title: '挤与扑的配合', type: 'example' as const, content: `先挤一手制造弱点，再扑一手进一步攻击。这种组合非常常见。

注意：挤的时候不要挤了反而帮对方补好弱点。` },
    { title: '小结', type: 'summary' as const, content: `挤是在对方棋形缝隙中施压制造弱点，常与扑配合。` },
  ] },
  { id: 'lv7-4', number: 4, title: '手筋综合·下', description: '综合运用攻防手筋', duration: '25分钟', difficulty: 3, level: 'lv7', objectives: ['综合运用渡、断、挤等手筋', '在复杂局面中选择最佳手筋', '提高局部战斗计算力'], keyPoints: ['手筋的选择要考虑全局配合', '攻击和防守的手筋要结合使用', '计算深度决定手筋的发现能力'], content: [
    { title: '攻防手筋', type: 'theory' as const, content: `攻击手筋：断、挤、挖、点
防守手筋：虎、接、飞、渡
攻防兼备：扳、靠、长、退` },
    { title: '从习题中学习', type: 'tip' as const, content: `做手筋题是提高的最快方法。每道题都是前人智慧的结晶，做多了自然能培养出敏锐的棋感。

手筋发现的技巧：
1. 仔细观察棋形
2. 寻找对方弱点
3. 计算各种可能` },
    { title: '小结', type: 'summary' as const, content: `手筋是攻防兼备的武器，需要通过练习积累。坚持每天做题。` },
  ] },
];

// ==================== Lv.8 死活基础 (5课) ====================

const lv8Lessons: CourseLesson[] = [
  { id: 'lv8-1', number: 1, title: '什么是死活', description: '理解死活的基本概念', duration: '15分钟', difficulty: 2, level: 'lv8', objectives: ['理解死活的基本概念', '区分活棋与死棋', '掌握死活判断的基本方法'], keyPoints: ['活棋是拥有两只真眼的棋', '死棋是无法做出两只真眼的棋', '判断死活是围棋的基本功'], content: [
    { title: '活棋与死棋', type: 'theory' as const, content: `活棋：拥有两只或以上真眼的棋块，对方无法吃掉
死棋：无法做出两只真眼的棋块，终局时会被提掉

真眼：由同色棋子围成的完整空点，对方无法破掉
假眼：看似是眼但对方可以放入破掉的眼` },
    { title: '死活判断方法', type: 'example' as const, content: `1. 数眼：看这块棋能做出几只眼
2. 看气：气多的棋更容易做活
3. 看空间：围的空间越大越容易做活

死活判断是围棋的基本功，判断错误会导致整块棋的死活误判。` },
    { title: '小结', type: 'summary' as const, content: `活棋有两只真眼，死活判断是围棋基本功。` },
  ] },
  { id: 'lv8-2', number: 2, title: '做眼的技巧', description: '学习基本做眼方法', duration: '20分钟', difficulty: 2, level: 'lv8', objectives: ['掌握基本做眼方法', '理解眼位的空间要求', '学会在不同位置做眼'], keyPoints: ['做眼需要足够的空间', '角上做眼最容易，边上次之，中腹最难', '先做眼再扩展是基本原则'], content: [
    { title: '做眼的空间要求', type: 'theory' as const, content: `角上：最小的做活空间是"角上二一"
边上：最小的做活空间是"边上直四"或"边上曲四"
中腹：需要更大的空间` },
    { title: '做眼的技巧', type: 'example' as const, content: `1. 先占要点：在做眼的关键位置先落子
2. 扩大空间：如果空间不够，先扩展再做眼
3. 制造两个眼位：确保两只眼是独立的

做眼时最怕对方"点眼"，所以做眼要抢先占据要点。` },
    { title: '小结', type: 'summary' as const, content: `做眼是保证存活的关键，角上最容易做活。抢要点先做眼。` },
  ] },
  { id: 'lv8-3', number: 3, title: '破眼的方法', description: '学习基本破眼方法', duration: '20分钟', difficulty: 2, level: 'lv8', objectives: ['掌握基本破眼方法', '理解点眼的时机', '学会识别假眼'], keyPoints: ['破眼是阻止对方做两只眼', '点眼是最直接的破眼方法', '制造假眼也是破眼的一种'], content: [
    { title: '破眼的方法', type: 'theory' as const, content: `1. 点眼：在对方眼位的关键点落子
2. 缩小眼位：通过扳、冲等手段缩小对方围空
3. 制造假眼：使对方的某一只是假眼` },
    { title: '识别假眼', type: 'example' as const, content: `假眼的特征是眼角有对方棋子或被对方控制。四个眼角中有两个以上被对方控制就是假眼。

点眼的时机很重要，太早点不到，太晚对方已经做活。` },
    { title: '小结', type: 'summary' as const, content: `破眼通过点眼、缩小眼位和制造假眼来杀死对方。` },
  ] },
  { id: 'lv8-4', number: 4, title: '常见死活形', description: '记住常见死活形的结果', duration: '20分钟', difficulty: 2, level: 'lv8', objectives: ['记住常见死活形的结果', '区分先手活与后手活', '掌握基本死活计算'], keyPoints: ['直三、曲三是先手活', '直四、曲四、方四是活棋', '丁四、刀五是先手活'], content: [
    { title: '必活形', type: 'theory' as const, content: `无需补棋即可活：直四、曲四、板六、松气角六
需补一手但先手：直三、曲三、丁四、刀五` },
    { title: '记忆口诀', type: 'tip' as const, content: `"直四曲四是活棋，直三曲三补一手，方四丁四要看清，刀五梅花要补棋。"

熟记这些基本死活形，实战中就不需要临时计算了。` },
    { title: '小结', type: 'summary' as const, content: `熟记常见死活形的结果是死活判断的基础。` },
  ] },
  { id: 'lv8-5', number: 5, title: '死活基础综合', description: '综合运用死活技巧', duration: '25分钟', difficulty: 3, level: 'lv8', objectives: ['综合运用做眼和破眼技巧', '在实战中判断死活', '掌握死活计算的基本方法'], keyPoints: ['死活判断需要计算双方最强应手', '做活优先确保两只真眼', '杀棋要从缩小眼位开始'], content: [
    { title: '死活计算方法', type: 'theory' as const, content: `1. 确定目标：是做活还是杀棋
2. 找到要点：做活的要点或破眼的要点
3. 验证变化：对方最强应手后是否仍然成立` },
    { title: '实战原则', type: 'example' as const, content: `做活原则：先确保眼位空间够大 → 抢先占据做眼要点 → 避免走成只有一个眼
杀棋原则：先缩小对方眼位 → 再点眼或破眼 → 注意对方可能的抵抗手段` },
    { title: '小结', type: 'summary' as const, content: `死活综合需要攻防技巧结合，计算是最核心的能力。` },
  ] },
];

// ==================== Lv.9 死活进阶·上 (3课) ====================

const lv9Lessons: CourseLesson[] = [
  { id: 'lv9-1', number: 1, title: '角上死活', description: '掌握角上特殊死活', duration: '20分钟', difficulty: 3, level: 'lv9', objectives: ['掌握角上特殊死活', '理解角上做活的优势', '学会角上对杀的技巧'], keyPoints: ['角上做活空间最小', '角上有特殊的死活形', '角上对杀要考虑边线影响'], content: [
    { title: '角上的特殊性', type: 'theory' as const, content: `角上有两条边线作为天然屏障，做活所需空间最小，但也最容易被杀。

常见角上死活形：角上直三、角上曲三、角上板六、盘角曲四` },
    { title: '角上攻防', type: 'example' as const, content: `做活要点：抢占二一路要点、利用边线做眼
杀棋要点：缩小对方眼位、点在关键位置、利用角的特殊性` },
    { title: '小结', type: 'summary' as const, content: `角上死活有特殊性，记住常见角形结果是关键。` },
  ] },
  { id: 'lv9-2', number: 2, title: '边上死活', description: '掌握边上死活的特点', duration: '20分钟', difficulty: 3, level: 'lv9', objectives: ['掌握边上死活的特点', '理解边线对死活的影响', '学会边上做活和杀棋'], keyPoints: ['边上一条边线可利用', '边上做活空间介于角和中腹', '边上直四和曲四是活棋'], content: [
    { title: '边上死活', type: 'theory' as const, content: `边上有一条边线可利用，做活空间介于角和中腹之间。边上直四、曲四通常是活棋。` },
    { title: '边上杀棋', type: 'example' as const, content: `从内侧缩小眼位、在关键点点眼、利用边线限制做活空间。` },
    { title: '小结', type: 'summary' as const, content: `边上死活要善用边线，空间比角大比中腹小。` },
  ] },
  { id: 'lv9-3', number: 3, title: '死活进阶综合', description: '综合死活技巧', duration: '25分钟', difficulty: 3, level: 'lv9', objectives: ['综合角上和边上死活技巧', '在复杂死活中找到要点', '提高死活计算深度'], keyPoints: ['复杂死活要分步计算', '先简化再逐步深入', '注意对方的最强抵抗'], content: [
    { title: '计算方法', type: 'theory' as const, content: `1. 先判断空间大小能否做活
2. 找到做活或杀棋的要点
3. 计算对方最强应手
4. 验证所有变化后得出结论` },
    { title: '实战建议', type: 'tip' as const, content: `死活题每天做1-2道，先做简单的建立信心，逐步提高难度，做错的题要反复研究。` },
    { title: '小结', type: 'summary' as const, content: `复杂死活需要系统化计算，熟能生巧。` },
  ] },
];

// ==================== Lv.10 死活进阶·下 (3课) ====================

const lv10Lessons: CourseLesson[] = [
  { id: 'lv10-1', number: 1, title: '中腹死活', description: '理解中腹死活的特点', duration: '20分钟', difficulty: 3, level: 'lv10', objectives: ['理解中腹死活的特点', '掌握中腹做活的空间要求', '学会中腹死活计算'], keyPoints: ['中腹没有边线可利用', '做活需要更大空间', '中腹做活通常需要更多子力'], content: [
    { title: '中腹做活', type: 'theory' as const, content: `中腹没有边线可利用，做活需要围出足够大的空间才能做两只眼。六目以下很难做活。` },
    { title: '中腹技巧', type: 'example' as const, content: `扩大空间确保做活、利用对方棋形的弱点、必要时弃子转换。` },
    { title: '小结', type: 'summary' as const, content: `中腹做活空间要求大，没有边线可利用。` },
  ] },
  { id: 'lv10-2', number: 2, title: '对杀——气数之争', description: '学习对杀的基本技巧', duration: '20分钟', difficulty: 3, level: 'lv10', objectives: ['理解对杀的概念', '掌握数气的方法', '学会对杀中的紧气技巧'], keyPoints: ['对杀是双方比气多少', '气多者胜', '有眼杀无眼是重要原则'], content: [
    { title: '对杀基本规则', type: 'theory' as const, content: `双方各有一块棋被对方包围，谁先被提掉谁就输了，气多的一方胜。

外气：包围圈外的气
内气：包围圈内的气（眼位）
公气：双方共有的气` },
    { title: '对杀原则', type: 'example' as const, content: `1. 有眼杀无眼：有眼的一方在公气上占优
2. 长气杀短气：先把自己的气变长
3. 先紧外气后紧公气
4. 利用扑、挖等手筋紧气` },
    { title: '小结', type: 'summary' as const, content: `对杀是气数之争，有眼杀无眼。` },
  ] },
  { id: 'lv10-3', number: 3, title: '死活进阶·下综合', description: '综合运用死活与对杀技巧', duration: '25分钟', difficulty: 4, level: 'lv10', objectives: ['综合运用所有死活技巧', '在复杂对杀中获胜', '提高死活计算的准确度'], keyPoints: ['死活与对杀紧密相连', '手筋是死活的基础', '计算力是核心能力'], content: [
    { title: '死活与对杀的关联', type: 'theory' as const, content: `对杀实际上是特殊的死活问题。死活中的手筋同样适用于对杀。对杀的胜负取决于气数计算。` },
    { title: '提高方法', type: 'tip' as const, content: `大量做死活题、复盘自己的死活失误、学习经典死活题、培养第一感（直觉）。` },
    { title: '小结', type: 'summary' as const, content: `死活综合需要融会贯通，计算力是核心。` },
  ] },
];

// ==================== Lv.11 定式入门 (3课) ====================

const lv11Lessons: CourseLesson[] = [
  { id: 'lv11-1', number: 1, title: '什么是定式', description: '理解定式的概念', duration: '15分钟', difficulty: 2, level: 'lv11', objectives: ['理解定式的概念', '知道为什么要学习定式', '了解定式的历史发展'], keyPoints: ['定式是角部局部最优解', '定式经过千锤百炼', '学习定式避免走弯路'], content: [
    { title: '定式的定义', type: 'theory' as const, content: `定式是在角部战斗中，双方都采取最优应手形成的固定下法。每一手都是经过大量实战验证的最佳选择。

学习定式的理由：避免在角部吃亏、快速完成角部部署、理解局部最优解的思维。` },
    { title: '注意', type: 'tip' as const, content: `定式不是死板的公式，要根据全局形势灵活选择。` },
    { title: '小结', type: 'summary' as const, content: `定式是角部局部最优解，学习定式避免走弯路。` },
  ] },
  { id: 'lv11-2', number: 2, title: '星位基本定式', description: '学习星位的基本定式', duration: '20分钟', difficulty: 2, level: 'lv11', objectives: ['掌握星位的基本定式', '理解星位定式的特点', '学会选择合适的星位定式'], keyPoints: ['星位重视外势', '小飞挂是最常见挂法', '一间低夹是常见应手'], content: [
    { title: '星位的特点', type: 'theory' as const, content: `位置居中兼顾两边，重视外势和速度，角上实地需要额外守角。

基本星位定式：小飞挂→单关应、小飞挂→一间低夹、小飞挂→二间高夹` },
    { title: '选择原则', type: 'example' as const, content: `想取外势选择向外发展的定式，想取实地选择守角的定式，根据周围棋子选择配合全局的定式。` },
    { title: '小结', type: 'summary' as const, content: `星位定式重视外势和速度，根据全局选择。` },
  ] },
  { id: 'lv11-3', number: 3, title: '小目基本定式', description: '学习小目的基本定式', duration: '20分钟', difficulty: 2, level: 'lv11', objectives: ['掌握小目的基本定式', '理解小目与星位的区别', '学会小目定式的选择'], keyPoints: ['小目重视角上实地', '大飞挂和小飞挂是常见挂法', '秀策流是最经典的小目定式'], content: [
    { title: '小目的特点', type: 'theory' as const, content: `偏向一侧，重视角上实地。可以发展成秀策流等坚实阵形。与小目相比更注重实地。

基本小目定式：小飞挂→一间低夹、小飞挂→二间高夹、大飞挂→一间低夹` },
    { title: '星目对比', type: 'example' as const, content: `小目：实地优先，速度稍慢
星位：速度优先，实地稍弱` },
    { title: '小结', type: 'summary' as const, content: `小目定式重视角上实地，比星位更坚实。` },
  ] },
];

// ==================== Lv.12 定式进阶·上 (3课) ====================

const lv12Lessons: CourseLesson[] = [
  { id: 'lv12-1', number: 1, title: '高目与目外定式', description: '了解高目和目外的定式', duration: '20分钟', difficulty: 3, level: 'lv12', objectives: ['了解高目和目外的定式', '理解特殊布局的意图', '学会应对非标准挂法'], keyPoints: ['高目重视外势', '目外变化丰富', '非常规定式出其不意'], content: [
    { title: '高目与目外', type: 'theory' as const, content: `高目位置偏高，重视外势，对方挂角方式更多样。
目外偏向外侧，注重发展，变化更加复杂。` },
    { title: '应对策略', type: 'example' as const, content: `面对高目：小目位挂角
面对目外：小飞挂或高挂
保持灵活，不要被对方节奏带走` },
    { title: '小结', type: 'summary' as const, content: `高目重外势，目外变化多，是布局的非常规选择。` },
  ] },
  { id: 'lv12-2', number: 2, title: '定式中的手筋', description: '发现定式中的手筋', duration: '20分钟', difficulty: 3, level: 'lv12', objectives: ['发现定式中的手筋', '理解手筋在定式中的作用', '学会在定式后续中运用手筋'], keyPoints: ['定式本身就是手筋的集合', '定式后续往往有手筋', '脱离定式时要用手筋应对'], content: [
    { title: '定式与手筋', type: 'theory' as const, content: `定式本身就是最优着手（手筋）的集合。理解定式中的手筋原理比死记硬背更重要。` },
    { title: '常见定式手筋', type: 'example' as const, content: `靠断：在定式中制造断点
扭十字：在接触战中变化
先手利：在定式中获得先手便宜

当对方脱离定式时，用手筋惩罚。` },
    { title: '小结', type: 'summary' as const, content: `理解定式中的手筋原理比死记硬背更重要。` },
  ] },
  { id: 'lv12-3', number: 3, title: '定式进阶·上综合', description: '综合运用定式', duration: '25分钟', difficulty: 3, level: 'lv12', objectives: ['综合运用各类定式', '在实战中选择正确定式', '理解定式与全局的配合'], keyPoints: ['定式选择要看全局', '定式不是一成不变的', '定式后续同样重要'], content: [
    { title: '定式选择原则', type: 'theory' as const, content: `1. 配合全局：根据周围棋子选择定式
2. 考虑后续：定式之后的下法同样重要
3. 灵活变通：不要拘泥于定式的固定下法` },
    { title: '脱离定式的应对', type: 'example' as const, content: `当对方不按定式下时，找到对方脱先或变着的弱点，用手筋惩罚。` },
    { title: '小结', type: 'summary' as const, content: `定式选择要看全局，灵活变通是关键。` },
  ] },
];

// ==================== Lv.13 定式进阶·下 (3课) ====================

const lv13Lessons: CourseLesson[] = [
  { id: 'lv13-1', number: 1, title: '三三定式', description: '掌握三三定式的变化', duration: '20分钟', difficulty: 3, level: 'lv13', objectives: ['掌握三三定式的变化', '理解三三的特点', '学会三三的攻防'], keyPoints: ['三三是角上最偏实地的位置', '三三容易被对方盖住外势', 'AI时代三三变得非常流行'], content: [
    { title: '三三的特点', type: 'theory' as const, content: `三三一手确保角上实地，但对方容易获得外势。AI对三三的重新评估改变了围棋理论。` },
    { title: '基本三三定式', type: 'example' as const, content: `肩冲→长→飞、肩冲→长→跳、大飞挂的应对` },
    { title: '小结', type: 'summary' as const, content: `三三是AI时代流行布局，一手确保角地。` },
  ] },
  { id: 'lv13-2', number: 2, title: '定式后续', description: '理解定式后续的重要性', duration: '20分钟', difficulty: 3, level: 'lv13', objectives: ['理解定式后续的重要性', '学会定式后续的正确下法', '掌握定式后续的攻防'], keyPoints: ['定式后续决定局部最终结果', '先手和后手的选择很关键', '定式后续有时比定式本身更重要'], content: [
    { title: '定式后续', type: 'theory' as const, content: `定式完成后的几步棋，往往决定了局部最终的好坏。

常见后续：拆边、夹攻、打入` },
    { title: '先手与后手', type: 'example' as const, content: `定式后获得先手可以抢占其他大场，落后手则对方可以抢占。选择定式时要考虑先手后手。` },
    { title: '小结', type: 'summary' as const, content: `定式后续很重要，先手后手的选择关键。` },
  ] },
  { id: 'lv13-3', number: 3, title: '定式进阶·下综合', description: '综合运用定式知识', duration: '25分钟', difficulty: 4, level: 'lv13', objectives: ['综合运用所有定式知识', '在实战中灵活选择定式', '理解定式的深层原理'], keyPoints: ['定式的本质是局部最优解', '全局观决定定式选择', '理解原理比记住下法更重要'], content: [
    { title: '定式的本质', type: 'theory' as const, content: `定式不是固定公式，而是局部最优解的体现。理解每一步的道理，才能在变化中做出正确判断。` },
    { title: '避免的错误', type: 'example' as const, content: `1. 死记硬背不理解
2. 不看全局只管局部
3. 对方脱先不会应对` },
    { title: '小结', type: 'summary' as const, content: `理解定式原理比记住下法更重要。` },
  ] },
];

// ==================== Lv.14 布局基础 (3课) ====================

const lv14Lessons: CourseLesson[] = [
  { id: 'lv14-1', number: 1, title: '布局基本原则', description: '掌握布局的基本原则', duration: '20分钟', difficulty: 2, level: 'lv14', objectives: ['掌握布局的基本原则', '理解布局中实地与外势的平衡', '学会布局的先后顺序'], keyPoints: ['角→边→中腹的展开顺序', '金角银边草肚皮', '大场优先于小场'], content: [
    { title: '布局原则', type: 'theory' as const, content: `1. 金角银边草肚皮：角上最容易围地，边上次之，中腹最难
2. 先角后边再中腹：按照效率从高到低的顺序展开
3. 大场优先：先占价值大的位置` },
    { title: '布局要点', type: 'example' as const, content: `不要在局部纠缠太久，保持全局均衡，注意对方的大模样。` },
    { title: '小结', type: 'summary' as const, content: `布局遵循角→边→中腹，大场优先。` },
  ] },
  { id: 'lv14-2', number: 2, title: '常见布局类型', description: '了解常见布局类型', duration: '20分钟', difficulty: 2, level: 'lv14', objectives: ['了解常见布局类型', '理解不同布局的特点', '学会选择适合自己的布局'], keyPoints: ['星布局速度快', '小目布局坚实', '中国流和宇宙流各有特点'], content: [
    { title: '布局类型', type: 'theory' as const, content: `星布局：二连星、三连星，速度最快
小目布局：秀策流、错小目，最坚实
星小目混合：最均衡的布局
中国流：攻守兼备的现代布局` },
    { title: '选择建议', type: 'example' as const, content: `力战型棋手选择厚实布局，宇宙流棋手选择大模样布局，均衡型棋手选择混合布局。` },
    { title: '小结', type: 'summary' as const, content: `选择适合自己棋风的布局类型。` },
  ] },
  { id: 'lv14-3', number: 3, title: '布局中的要点', description: '掌握布局中的关键要点', duration: '20分钟', difficulty: 3, level: 'lv14', objectives: ['掌握布局中的关键要点', '学会抢占大场和急场', '理解布局与中盘的衔接'], keyPoints: ['大场和急场的区别', '拆边的大小决定价值', '布局要为后续战斗做准备'], content: [
    { title: '大场与急场', type: 'theory' as const, content: `大场：价值大的位置但不紧迫
急场：价值可能不大但必须走
原则：急场优于大场` },
    { title: '布局与中盘衔接', type: 'example' as const, content: `好的布局要为后续战斗做好储备：保持棋子的灵活性、不要把棋走重、预留后续手段。` },
    { title: '小结', type: 'summary' as const, content: `急场优于大场，布局要为中盘做准备。` },
  ] },
];

// ==================== Lv.15 中盘战术·初级 (3课) ====================

const lv15Lessons: CourseLesson[] = [
  { id: 'lv15-1', number: 1, title: '中盘战术基础', description: '理解中盘阶段的特点', duration: '20分钟', difficulty: 3, level: 'lv15', objectives: ['理解中盘阶段的特点', '掌握攻防转换的时机', '学会中盘的基本战术'], keyPoints: ['中盘是决定胜负的关键阶段', '攻防转换要果断', '厚薄决定攻击力'], content: [
    { title: '中盘基本战术', type: 'theory' as const, content: `攻击：找到对方的弱棋进行攻击
防守：保护自己的弱棋
打入：在对方阵地中寻找机会
侵消：削弱对方的厚势` },
    { title: '攻防转换', type: 'example' as const, content: `攻击受阻时及时转为防守，防守成功后抓住反击机会，攻防转换的时机决定全局。` },
    { title: '小结', type: 'summary' as const, content: `中盘攻防转换要果断，厚薄决定攻击力。` },
  ] },
  { id: 'lv15-2', number: 2, title: '打入与侵消', description: '掌握打入和侵消的技巧', duration: '20分钟', difficulty: 3, level: 'lv15', objectives: ['掌握打入的时机和手法', '理解侵消与打入的区别', '学会选择打入和侵消'], keyPoints: ['打入是进入对方阵地', '侵消是削弱对方厚势', '时机选择是关键'], content: [
    { title: '打入与侵消', type: 'theory' as const, content: `打入：在对方围空的关键位置落子，破坏围空
侵消：在对方厚势的边缘落子，限制发展` },
    { title: '选择原则', type: 'example' as const, content: `对方阵地有弱点→打入
对方阵地坚固但发展空间大→侵消
对方阵地小且坚固→不需要打入或侵消` },
    { title: '小结', type: 'summary' as const, content: `打入进阵地，侵消弱厚势，时机是关键。` },
  ] },
  { id: 'lv15-3', number: 3, title: '攻击与防守', description: '掌握攻防技巧', duration: '25分钟', difficulty: 3, level: 'lv15', objectives: ['掌握攻击的手法和目标', '学会防守的基本技巧', '理解攻防转换的时机'], keyPoints: ['攻击要有的放矢', '防守要抓住要害', '攻守平衡是中盘核心'], content: [
    { title: '攻击手法', type: 'theory' as const, content: `镇：从上方压制
攻击方向：向己方厚势方向攻
缠绕攻击：同时攻击对方两块弱棋` },
    { title: '防守手法', type: 'example' as const, content: `出头：向开阔方向逃跑
做活：就地做两只眼
腾挪：在对方攻击中获利` },
    { title: '小结', type: 'summary' as const, content: `攻击要有的放矢，防守要抓住要害。` },
  ] },
];

// ==================== Lv.16 中盘战术·中级 (3课) ====================

const lv16Lessons: CourseLesson[] = [
  { id: 'lv16-1', number: 1, title: '厚势的运用', description: '学会利用厚势', duration: '20分钟', difficulty: 3, level: 'lv16', objectives: ['理解厚势的概念', '学会利用厚势攻击', '掌握厚势的围空方法'], keyPoints: ['厚势不要直接围空', '厚势要用来攻击', '靠近厚势展开是基本原则'], content: [
    { title: '厚势的运用', type: 'theory' as const, content: `厚势是没有弱点的强大棋形。可以用来攻击、围空、打入。

注意：不要用厚势直接贴着围空（效率低），要在厚势前方适当距离围空。` },
    { title: '常见错误', type: 'example' as const, content: `用厚势直接围空效率低、不利用厚势任其浪费、厚势被对方消掉。` },
    { title: '小结', type: 'summary' as const, content: `厚势要用来攻击和间接围空。` },
  ] },
  { id: 'lv16-2', number: 2, title: '弃子战术', description: '学习弃子的艺术', duration: '20分钟', difficulty: 3, level: 'lv16', objectives: ['理解弃子的概念', '掌握弃子转换的技巧', '学会判断弃子的得失'], keyPoints: ['弃子是主动放弃换取更大利益', '弃子后要有明确的收获', '计算弃子前后的得失'], content: [
    { title: '弃子类型', type: 'theory' as const, content: `弃子取势：放弃实地获得厚势
弃子争先：放弃棋子获得先手
弃子转换：放弃一边在另一边获利` },
    { title: '弃子判断', type: 'example' as const, content: `弃掉的子能换回多少价值？弃子后对方的收获有多大？弃子后全局形势是否改善？` },
    { title: '小结', type: 'summary' as const, content: `弃子是主动放弃换取更大利益的战术。` },
  ] },
  { id: 'lv16-3', number: 3, title: '中盘战术综合', description: '综合运用中盘战术', duration: '25分钟', difficulty: 4, level: 'lv16', objectives: ['综合运用中盘战术', '在复杂局面中做出正确选择', '培养全局观'], keyPoints: ['中盘要兼顾攻防', '全局判断优于局部计算', '厚薄和实地要平衡'], content: [
    { title: '综合战术原则', type: 'theory' as const, content: `攻击对方弱棋同时保护自己、弃子转换要有全局判断、厚势要善加利用。` },
    { title: '中盘判断', type: 'example' as const, content: `1. 哪块棋最弱？→防守优先
2. 对方哪块最弱？→攻击机会
3. 全局谁的地盘大？→战略方向` },
    { title: '小结', type: 'summary' as const, content: `中盘综合需要全局观，攻防平衡是核心。` },
  ] },
];

// ==================== Lv.17 收官基础 (3课) ====================

const lv17Lessons: CourseLesson[] = [
  { id: 'lv17-1', number: 1, title: '收官的基本概念', description: '理解收官的概念', duration: '15分钟', difficulty: 2, level: 'lv17', objectives: ['理解收官的概念', '掌握目数的计算方法', '学会判断官子的大小'], keyPoints: ['收官是最后的围地阶段', '目数是围棋的计分单位', '先手官子优于后手官子'], content: [
    { title: '收官的定义', type: 'theory' as const, content: `大局已定，双方在边界上进行最后的争夺，每一步的价值都可以精确计算。

目数计算：一目=一个空点，提一子=两目` },
    { title: '官子大小', type: 'example' as const, content: `后手6目以上：大官子
后手3-5目：中官子
后手1-2目：小官子
先手官子价值翻倍` },
    { title: '小结', type: 'summary' as const, content: `收官是最后的围地阶段，目数计算是基础。` },
  ] },
  { id: 'lv17-2', number: 2, title: '先手与后手官子', description: '区分先手和后手官子', duration: '20分钟', difficulty: 3, level: 'lv17', objectives: ['区分先手官子和后手官子', '掌握先手官子的抢收方法', '学会官子的先后顺序'], keyPoints: ['先手官子必须先走', '后手官子按大小排序', '逆收对方先手官子价值翻倍'], content: [
    { title: '先手与后手', type: 'theory' as const, content: `先手官子：走后对方必须应，价值等于同目数的两倍
后手官子：走后对方可以脱先，价值就是本身的目数
逆收官子：对方的先手官子被己方抢先走到，价值翻倍` },
    { title: '收官顺序', type: 'example' as const, content: `先手官→逆收官→大后手→小后手` },
    { title: '小结', type: 'summary' as const, content: `先手官优先，逆收价值高，按大小排序。` },
  ] },
  { id: 'lv17-3', number: 3, title: '收官综合', description: '综合运用收官技巧', duration: '25分钟', difficulty: 3, level: 'lv17', objectives: ['综合运用收官技巧', '精确计算目数', '学会判断胜负'], keyPoints: ['收官要精确计算', '不要遗漏任何官子', '最后判断胜负'], content: [
    { title: '收官技巧', type: 'theory' as const, content: `先收先手官子、注意逆收官子的机会、不要让对方偷到先手、精确计算每步的价值。` },
    { title: '胜负判断', type: 'example' as const, content: `数目法：计算双方目数
中国规则数子法：计算子数加空数
注意贴目（黑先需贴6.5目）` },
    { title: '小结', type: 'summary' as const, content: `收官要精确计算，先手优先不遗漏。` },
  ] },
];

// ==================== Lv.18 综合实战 (3课) ====================

const lv18Lessons: CourseLesson[] = [
  { id: 'lv18-1', number: 1, title: '实战综合技巧', description: '综合运用所有技巧', duration: '25分钟', difficulty: 4, level: 'lv18', objectives: ['综合运用所有学过的技巧', '理解实战中的决策过程', '培养全局判断能力'], keyPoints: ['实战需要综合判断', '攻防转换要果断', '大局观决定胜负'], content: [
    { title: '实战决策框架', type: 'theory' as const, content: `1. 判断全局形势：谁领先？
2. 找到当前最大的地方
3. 选择正确的战术
4. 执行并随时调整` },
    { title: '提高方法', type: 'example' as const, content: `多下实战、复盘研究、做死活题保持计算力、学习职业对局。` },
    { title: '小结', type: 'summary' as const, content: `实战需要综合判断，多下多复盘。` },
  ] },
  { id: 'lv18-2', number: 2, title: '复盘与提高', description: '学会复盘的方法', duration: '20分钟', difficulty: 4, level: 'lv18', objectives: ['学会复盘的方法', '理解从复盘中提高的过程', '建立自己的学习体系'], keyPoints: ['复盘是提高的最快途径', '找到关键转折点', '建立学习习惯'], content: [
    { title: '复盘方法', type: 'theory' as const, content: `1. 回顾整盘棋的关键时刻
2. 找到胜负的转折点
3. 分析每步棋的好坏
4. 找到更好的下法` },
    { title: '学习体系', type: 'tip' as const, content: `每天做死活题、每周复盘1-2盘、定期学习新定式、保持实战频率。` },
    { title: '小结', type: 'summary' as const, content: `复盘是提高棋力最有效的方法。` },
  ] },
  { id: 'lv18-3', number: 3, title: '围棋之道', description: '理解围棋的深层哲学', duration: '20分钟', difficulty: 4, level: 'lv18', objectives: ['理解围棋的深层哲学', '体会围棋的乐趣', '确立持续学习的方向'], keyPoints: ['围棋是修行也是艺术', '享受过程比胜负更重要', '终身学习围棋之道'], content: [
    { title: '围棋的哲学', type: 'theory' as const, content: `平衡：实地与外势、攻与守、先与后
取舍：有舍才有得，弃子转换
全局观：不谋全局者不足谋一域
耐心：好棋不怕晚，等待时机` },
    { title: '围棋的乐趣', type: 'tip' as const, content: `手筋发现的喜悦、大龙对杀的刺激、精彩翻盘的成就感、与棋友交流的快乐。

恭喜你完成了奕境的所有课程！围棋之路漫长而精彩，愿你在棋道上不断精进！` },
    { title: '小结', type: 'summary' as const, content: `围棋是修行与艺术，享受过程持续精进。` },
  ] },
];


// 注册课程数据到各等级（合并扩展课程）
COURSE_LEVELS[0].lessons = [...lv1Lessons, ...lv1Extra];
COURSE_LEVELS[1].lessons = [...lv2Lessons, ...lv2Extra];
COURSE_LEVELS[2].lessons = [...lv3Lessons, ...lv3Extra];
COURSE_LEVELS[3].lessons = [...lv4Lessons, ...lv4Extra];
COURSE_LEVELS[4].lessons = [...lv5Lessons, ...lv5Extra];
COURSE_LEVELS[5].lessons = [...lv6Lessons, ...lv6Extra];
COURSE_LEVELS[6].lessons = [...lv7Lessons, ...lv7Extra];
COURSE_LEVELS[7].lessons = [...lv8Lessons, ...lv8Extra];
COURSE_LEVELS[8].lessons = [...lv9Lessons, ...lv9Extra];
COURSE_LEVELS[9].lessons = [...lv10Lessons, ...lv10Extra];
COURSE_LEVELS[10].lessons = [...lv11Lessons, ...lv11Extra];
COURSE_LEVELS[11].lessons = [...lv12Lessons, ...lv12Extra];
COURSE_LEVELS[12].lessons = [...lv13Lessons, ...lv13Extra];
COURSE_LEVELS[13].lessons = [...lv14Lessons, ...lv14Extra];
COURSE_LEVELS[14].lessons = [...lv15Lessons, ...lv15Extra];
COURSE_LEVELS[15].lessons = [...lv16Lessons, ...lv16Extra];
COURSE_LEVELS[16].lessons = [...lv17Lessons, ...lv17Extra];
COURSE_LEVELS[17].lessons = [...lv18Lessons, ...lv18Extra];

// 用于兼容原有的 learn/page.tsx
export const ALL_COURSE_LESSONS: CourseLesson[] = [
  ...lv1Lessons, ...lv1Extra,
  ...lv2Lessons, ...lv2Extra,
  ...lv3Lessons, ...lv3Extra,
  ...lv4Lessons, ...lv4Extra,
  ...lv5Lessons, ...lv5Extra,
  ...lv6Lessons, ...lv6Extra,
  ...lv7Lessons, ...lv7Extra,
  ...lv8Lessons, ...lv8Extra,
  ...lv9Lessons, ...lv9Extra,
  ...lv10Lessons, ...lv10Extra,
  ...lv11Lessons, ...lv11Extra,
  ...lv12Lessons, ...lv12Extra,
  ...lv13Lessons, ...lv13Extra,
  ...lv14Lessons, ...lv14Extra,
  ...lv15Lessons, ...lv15Extra,
  ...lv16Lessons, ...lv16Extra,
  ...lv17Lessons, ...lv17Extra,
  ...lv18Lessons, ...lv18Extra,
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
