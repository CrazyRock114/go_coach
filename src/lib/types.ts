// 围棋类型定义

export type Player = 1 | 2; // 1 = 黑棋, 2 = 白棋
export type Cell = 0 | Player; // 0 = 空, 1 = 黑, 2 = 白
export type Board = Cell[][];

export interface Position {
  x: number;
  y: number;
}

export interface Move {
  position: Position;
  player: Player;
  capturedStones: Position[];
}

export interface StoneGroup {
  stones: Position[];
  liberties: Position[];
  color: Player;
}

export interface GameState {
  board: Board;
  currentPlayer: Player;
  history: Move[];
  boardSize: 9 | 13 | 19;
  koPoint: Position | null;
  lastMove: Position | null;
  isOver: boolean;
}

export interface AIIove {
  position: Position;
  score: number;
}

export type GameMode = 'free' | 'ai' | 'problem';

export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: '入门' | '初级' | '中级' | '高级';
  category: '吃子' | '死活' | '对杀' | '官子';
  board: Board;
  boardSize: 9 | 13 | 19;
  nextPlayer: Player;
  correctMove: Position;
  hint?: string;
  explanation?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: LessonContent[];
}

export interface LessonContent {
  title: string;
  text: string;
  image?: string;
  board?: {
    stones: Array<{ position: Position; player: Player }>;
    boardSize: 9 | 13 | 19;
    highlight?: Position[];
    arrows?: Array<{ from: Position; to: Position }>;
  };
}

// 教程数据结构
export const LESSONS_DATA: Lesson[] = [
  {
    id: 'lesson-1',
    title: '认识围棋',
    description: '了解棋盘、棋子和落子的基本概念',
    content: [
      {
        title: '棋盘',
        text: '围棋使用19×19的棋盘，共有361个交叉点。初学者也常用9×9或13×13的小棋盘练习。棋盘上有9个小黑点，称为"星位"，中心的星位叫"天元"。',
      },
      {
        title: '棋子',
        text: '围棋使用黑白两色棋子。棋子呈圆形，质地均匀。双方轮流在棋盘交叉点上放置棋子，这称为"落子"。',
        board: {
          stones: [],
          boardSize: 9,
          highlight: [{ x: 4, y: 4 }],
        },
      },
      {
        title: '落子示例',
        text: '黑棋先手，这是最基本的规则。让我们在天元（中心点）落下第一子。',
        board: {
          stones: [{ position: { x: 4, y: 4 }, player: 1 }],
          boardSize: 9,
        },
      },
    ],
  },
  {
    id: 'lesson-2',
    title: '气的概念',
    description: '理解围棋最核心的概念——气',
    content: [
      {
        title: '什么是气',
        text: '"气"是围棋最核心的概念。一颗棋子的"气"是指与其直接相连（上下左右）的空交叉点。棋子越靠边角，气越少。',
        board: {
          stones: [{ position: { x: 4, y: 4 }, player: 1 }],
          boardSize: 9,
        },
      },
      {
        title: '角上棋子的气',
        text: '角上的棋子最多只有两口气。让我们看一个角上的黑子，它只有两个气。',
        board: {
          stones: [{ position: { x: 0, y: 0 }, player: 1 }],
          boardSize: 9,
        },
      },
      {
        title: '边上棋子的气',
        text: '边上的棋子最多有三口气。',
        board: {
          stones: [{ position: { x: 4, y: 0 }, player: 1 }],
          boardSize: 9,
        },
      },
      {
        title: '连接成棋串',
        text: '相邻的同色棋子会连接成"棋串"，共同拥有气。多颗相连的棋子比单独棋子更难被吃掉。',
        board: {
          stones: [
            { position: { x: 4, y: 4 }, player: 1 },
            { position: { x: 5, y: 4 }, player: 1 },
            { position: { x: 4, y: 5 }, player: 1 },
          ],
          boardSize: 9,
        },
      },
    ],
  },
  {
    id: 'lesson-3',
    title: '吃子规则',
    description: '学习如何吃掉对方的棋子',
    content: [
      {
        title: '围住即吃掉',
        text: '当一方的棋子被对方完全围住，没有气了，这颗棋子就被"提掉"（从棋盘上拿走）。',
        board: {
          stones: [
            { position: { x: 0, y: 0 }, player: 1 },
            { position: { x: 1, y: 0 }, player: 2 },
            { position: { x: 0, y: 1 }, player: 2 },
          ],
          boardSize: 9,
          highlight: [{ x: 0, y: 0 }],
        },
      },
      {
        title: '练习：吃掉角上的棋子',
        text: '黑棋已经走成这样的局面，现在白棋只剩一口气，黑棋下一步应该走哪里？答案是 E5（位置1,4）。',
        board: {
          stones: [
            { position: { x: 1, y: 4 }, player: 1 },
            { position: { x: 2, y: 4 }, player: 1 },
            { position: { x: 1, y: 3 }, player: 1 },
            { position: { x: 0, y: 4 }, player: 2 },
          ],
          boardSize: 9,
          highlight: [{ x: 0, y: 4 }],
        },
      },
    ],
  },
  {
    id: 'lesson-4',
    title: '禁着规则',
    description: '了解围棋中的禁止着法',
    content: [
      {
        title: '禁止自杀',
        text: '一般情况下，不能将自己的棋子下到没有气的地方（除非可以吃掉对方的棋子）。这叫"禁止自杀"。',
      },
      {
        title: '打劫规则',
        text: '当双方可以反复互相提子时，为了避免无限循环，围棋规定不能立即提回，必须在别处下一手后才能再提。这叫做"劫"。',
        board: {
          stones: [
            { position: { x: 2, y: 2 }, player: 1 },
            { position: { x: 1, y: 2 }, player: 2 },
            { position: { x: 2, y: 1 }, player: 2 },
          ],
          boardSize: 9,
        },
      },
      {
        title: '虚着',
        text: '有时候为了节省时间或战术需要，一方可以选择"虚着"（Pass），不落子。连续双方虚着则对局结束。',
      },
    ],
  },
  {
    id: 'lesson-5',
    title: '胜负判定',
    description: '学习如何判断棋局胜负',
    content: [
      {
        title: '数子法',
        text: '中国规则使用"数子法"：对局结束后，计算一方的子数和围住的空点数。子数加空点数大于185.5者为胜（日本、韩国规则略有不同）。',
      },
      {
        title: '活棋与死棋',
        text: '有两个或以上"眼"的棋是活棋，否则可能是死棋。眼是指被自己围住的一块空地。',
        board: {
          stones: [
            { position: { x: 3, y: 3 }, player: 1 },
            { position: { x: 4, y: 3 }, player: 1 },
            { position: { x: 3, y: 4 }, player: 1 },
            { position: { x: 4, y: 4 }, player: 1 },
            { position: { x: 5, y: 3 }, player: 1 },
            { position: { x: 5, y: 4 }, player: 1 },
            { position: { x: 5, y: 5 }, player: 1 },
            { position: { x: 4, y: 5 }, player: 1 },
            { position: { x: 3, y: 5 }, player: 1 },
            { position: { x: 3, y: 6 }, player: 1 },
            { position: { x: 4, y: 6 }, player: 1 },
            { position: { x: 5, y: 6 }, player: 1 },
          ],
          boardSize: 9,
        },
      },
    ],
  },
];

// 练习题数据
export const PROBLEMS_DATA: Problem[] = [
  {
    id: 'problem-1',
    title: '第一题：吃一颗子',
    description: '白棋只剩一口气，黑棋下一步应该走哪里？',
    difficulty: '入门',
    category: '吃子',
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    boardSize: 9,
    nextPlayer: 1,
    correctMove: { x: 4, y: 4 },
    hint: '找白棋只剩一口气的位置',
    explanation: '白棋现在只剩一口气（D5），黑棋走在这里就可以提掉白子。',
  },
  {
    id: 'problem-2',
    title: '第二题：角部吃子',
    description: '角上的白棋只剩一口气了，黑棋如何吃掉它？',
    difficulty: '入门',
    category: '吃子',
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    boardSize: 9,
    nextPlayer: 1,
    correctMove: { x: 4, y: 4 },
    hint: '白子在角上，思考它的气',
    explanation: '角上的白子只有两口气（D5和E5），黑棋只要占据其中一个就能吃掉它。',
  },
  {
    id: 'problem-3',
    title: '第三题：双吃',
    description: '黑棋一步可以吃掉两颗白棋，找到正确的位置！',
    difficulty: '入门',
    category: '吃子',
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    boardSize: 9,
    nextPlayer: 1,
    correctMove: { x: 4, y: 4 },
    hint: '黑棋围住了白棋，找到白棋共同的气',
    explanation: '白棋被黑棋围住，只剩中心点一口气，黑棋走这里可以同时吃掉两颗白子。',
  },
  {
    id: 'problem-4',
    title: '第四题：简单的死活',
    description: '黑棋棋串只剩一口气了，如何逃生？',
    difficulty: '入门',
    category: '死活',
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 2, 1, 1, 0, 0, 0],
      [0, 0, 0, 2, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    boardSize: 9,
    nextPlayer: 1,
    correctMove: { x: 5, y: 4 },
    hint: '黑棋需要连接自己的棋子',
    explanation: '黑棋走E5可以连接两颗分离的黑子，形成更大的棋串，增加气数。',
  },
  {
    id: 'problem-5',
    title: '第五题：接不归',
    description: '白棋犯了错，黑棋可以吃掉一大块',
    difficulty: '初级',
    category: '吃子',
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 2, 2, 2, 0, 0],
      [0, 0, 0, 0, 2, 1, 2, 0, 0],
      [0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    boardSize: 9,
    nextPlayer: 1,
    correctMove: { x: 5, y: 5 },
    hint: '切断白棋的连接',
    explanation: '黑棋走F6断开了白棋的连接，使白棋变成两块各自只有两三口气的棋。',
  },
  {
    id: 'problem-6',
    title: '第六题：做出两眼',
    description: '黑棋需要做出两只眼才能活棋',
    difficulty: '初级',
    category: '死活',
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    boardSize: 9,
    nextPlayer: 1,
    correctMove: { x: 4, y: 5 },
    hint: '在中间落子，分割空间',
    explanation: '黑棋走E6，将一块棋分成两个空间，每个空间各有一口气，可以形成两只眼。',
  },
  {
    id: 'problem-7',
    title: '第七题：征子',
    description: '黑棋可以追杀白棋（征子）',
    difficulty: '初级',
    category: '吃子',
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    boardSize: 9,
    nextPlayer: 1,
    correctMove: { x: 4, y: 3 },
    hint: '从一侧追击白棋',
    explanation: '黑棋走E4，从上方追击白棋，白棋无论往哪个方向逃都会被追杀。',
  },
  {
    id: 'problem-8',
    title: '第八题：倒扑',
    description: '看似送吃，实际是妙手',
    difficulty: '中级',
    category: '吃子',
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 2, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    boardSize: 9,
    nextPlayer: 1,
    correctMove: { x: 4, y: 6 },
    hint: '牺牲一子，换取更大的利益',
    explanation: '黑棋走E7送吃，白棋不得不吃，但吃完后反而只剩一口气，黑棋可以反吃。',
  },
];
