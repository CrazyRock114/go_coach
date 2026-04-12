// ==================== 原有类型定义 ====================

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

// ==================== 原有题目相关类型 ====================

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

// ==================== 原有教程相关类型 ====================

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

// ==================== 新增：课程体系类型 ====================

// 学习阶段
export interface LearningLevel {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  lessons: CourseLesson[];
  color: string; // 主题色
}

// 单节课程
export interface CourseLesson {
  id: string;
  number: number;
  title: string;
  description: string;
  duration: string; // 建议时长
  difficulty: 1 | 2 | 3 | 4 | 5;
  level: string; // 所属阶段ID
  objectives: string[]; // 学习目标
  keyPoints: string[]; // 核心要点
  content: LessonSection[];
  tip?: string; // 小贴士
  practice?: string[]; // 练习题
}

// 课程章节
export interface LessonSection {
  title: string;
  type: 'theory' | 'example' | 'tip' | 'practice' | 'summary';
  content: string;
  board?: BoardExample;
}

// 棋盘示例
export interface BoardExample {
  stones: Array<{ position: Position; player: Player }>;
  boardSize: 9 | 13 | 19;
  highlights?: Position[]; // 高亮位置
  arrows?: Array<{ from: Position; to: Position }>; // 箭头
  annotations?: Array<{ position: Position; text: string }>; // 注释
  description?: string;
}

// 棋谱步骤
export interface MoveStep {
  stones: Array<{ position: Position; player: Player }>;
  description: string;
  highlight?: Position;
  arrow?: { from: Position; to: Position };
}

// ==================== 练习题数据 ====================

export const PROBLEMS_DATA: Problem[] = [
  {
    id: 'p1',
    title: '征吃一子',
    description: '黑棋如何利用征吃吃掉白子？',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 2, 1, 2, 0, 0, 0],
      [0, 0, 0, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 5 },
    hint: '从白棋的出路方向追击',
    explanation: '黑棋从右向左追击白子，白棋无论往哪个方向逃都会被吃掉，这就是"征吃"。',
  },
  {
    id: 'p2',
    title: '枷吃一子',
    description: '黑棋如何用枷吃围住白子？',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 3 },
    hint: '封锁白子的逃跑路线',
    explanation: '黑棋落在棋子的上方，与周围的棋子配合，形成"枷吃"的形状。',
  },
  {
    id: 'p3',
    title: '门吃一子',
    description: '利用对方棋子的连接弱点吃子',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 2, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 3, y: 4 },
    hint: '切断对方的连接',
    explanation: '黑棋落在两颗白子之间，由于白棋没有连接好，被黑棋各个击破。',
  },
  {
    id: 'p4',
    title: '倒扑吃子',
    description: '利用弃子战术吃掉对方大块',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 1, 0, 0, 0],
      [0, 0, 0, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 2 },
    hint: '牺牲自己一子，换取吃掉对方更多棋子',
    explanation: '黑棋故意送吃一子，白棋提掉后，黑棋可以反吃白棋三子，这就是"倒扑"。',
  },
  {
    id: 'p5',
    title: '接不归',
    description: '让对方的棋子无法连回',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 2, 2, 2, 0, 0, 0],
      [0, 0, 0, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 5 },
    hint: '攻击白棋的气',
    explanation: '黑棋紧气后，白棋的三颗子无法连回，被迫成为"接不归"的死棋。',
  },
  {
    id: 'p6',
    title: '基础死活',
    description: '判断这个角部的死活',
    difficulty: '入门',
    category: '死活',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 1, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 2, y: 3 },
    hint: '先手阻断对方的眼位',
    explanation: '黑棋占据要点后，白棋无法做出两个眼，是死棋。',
  },
  {
    id: 'p7',
    title: '双活形状',
    description: '如何在角部形成双活',
    difficulty: '初级',
    category: '死活',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 1, 2, 2, 0, 0, 0, 0],
      [0, 0, 0, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 3, y: 4 },
    hint: '形成公气双活',
    explanation: '黑棋落子后形成各有一个眼、公用一口气的"双活"形状，双方都杀不死对方。',
  },
  {
    id: 'p8',
    title: '点杀角部',
    description: '使用点的手筋杀角',
    difficulty: '中级',
    category: '死活',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 1, 2, 1, 0, 0, 0, 0],
      [0, 0, 1, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 3, y: 3 },
    hint: '点入对方棋形的要点',
    explanation: '黑棋点在白棋眼位的中心，白棋无法做出两个眼而被杀。这是点杀的手筋。',
  },
];
