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
    title: '打吃',
    description: '白子仅剩一口气，黑棋如何提吃？',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 4 },
    hint: '堵住白子最后一口气',
    explanation: '白子只剩下方一口气，黑棋落子堵住即可提吃，这是最基础的打吃。',
  },
  {
    id: 'p2',
    title: '双打吃',
    description: '一手棋同时打吃两块白棋，白棋只能救一块',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 1, 0, 0, 0],
      [0, 0, 1, 2, 0, 2, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 3 },
    hint: '找同时威胁两块白棋的那一点',
    explanation: '黑棋落在中间，同时打吃左右两块白棋，白棋只能救一块，另一块必死，这就是"双打吃"。',
  },
  {
    id: 'p3',
    title: '抱吃',
    description: '紧贴白子落子，与己方棋子配合将其围吃',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 1, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 3 },
    hint: '找到与己方棋子相连的位置紧贴白子',
    explanation: '黑棋落在白子右侧，紧贴白子的同时与上方黑子相连，三面围住白子，这就是"抱吃"。',
  },
  {
    id: 'p4',
    title: '征吃',
    description: '白子有两口气，黑棋如何开始追击？',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 5, y: 4 },
    hint: '从白棋逃跑的方向堵住一口气',
    explanation: '黑棋从右侧紧气，白子被打吃后只能向下方逃跑，黑棋继续追击即可形成征吃。',
  },
  {
    id: 'p5',
    title: '封锁',
    description: '两颗白子一线排列，黑棋如何封住出头？',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 1, 0, 0, 0],
      [0, 0, 0, 1, 2, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 2 },
    hint: '封住白棋向上方的出路',
    explanation: '黑棋落在上方封锁白棋出路，两颗白子仅剩下方一口气，形成打吃。这就是"封头"的技巧。',
  },
  {
    id: 'p6',
    title: '逃出',
    description: '黑子被围仅剩一口气，如何逃出？',
    difficulty: '入门',
    category: '死活',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 2, 1, 2, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 5 },
    hint: '向唯一有空间的方向长出',
    explanation: '黑子仅剩下方一口气，向下长出后形成两子连线，获得更多气数，成功逃出。',
  },
  {
    id: 'p7',
    title: '连接打吃',
    description: '一手棋同时连接两块黑棋，并打吃白子',
    difficulty: '初级',
    category: '死活',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 1, 0, 0, 0, 0],
      [0, 0, 1, 2, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 3, y: 3 },
    hint: '找到同时连接己方和威胁对方的那一点',
    explanation: '黑棋落在中间，左右两块黑棋合为一体，同时白子只剩一口气被打吃，一子双效。',
  },
  {
    id: 'p8',
    title: '点杀',
    description: '三颗白子一线排列仅剩两口气，黑棋如何点杀？',
    difficulty: '中级',
    category: '死活',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 1, 0, 0, 0],
      [0, 0, 1, 2, 2, 2, 1, 0, 0],
      [0, 0, 0, 1, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 4 },
    hint: '点入白棋中间的空位',
    explanation: '黑棋点入白棋中间空位，三颗白子只剩上方一口气，形成打吃。这是"点杀"的手筋。',
  },
];
