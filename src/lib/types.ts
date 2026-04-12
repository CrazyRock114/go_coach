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
