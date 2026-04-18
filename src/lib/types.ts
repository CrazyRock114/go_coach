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
  category: '吃子' | '死活' | '对杀' | '官子' | '规则';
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
  // ===== 对应教程 Lv1-2「棋子的气」=====
  {
    id: 'p1',
    title: '打吃',
    description: '白子还剩两口气，黑棋如何使其只剩一口气？',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 1, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 4 },
    hint: '堵住白子右侧的气，使其只剩一口气',
    explanation: '白子原有两口气（右侧和下方），黑棋落在右侧堵住一口气，白子只剩一口气——这就是"打吃"。',
  },
  // ===== 对应教程 Lv1-3「落子规则与提子」=====
  {
    id: 'p2',
    title: '提子',
    description: '白子只剩最后一口气，黑棋如何将其提掉？',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 1, 2, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 3, y: 4 },
    hint: '堵住白子最后一口气即可提掉',
    explanation: '白子被三面围住，只剩下方一口气，黑棋落在下方堵住最后一口气，白子无气被提掉——这就是"提子"。',
  },
  // ===== Lv1 基础巩固 =====
  {
    id: 'p9',
    title: '多子打吃',
    description: '三颗白子连在一起还有两口气，黑棋如何打吃整块白棋？',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 1, 0, 0, 0],
      [0, 0, 1, 2, 2, 2, 1, 0, 0],
      [0, 0, 0, 1, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 3 },
    hint: '找到三颗白子共用的那口气，堵住它',
    explanation: '三颗白子虽然连在一起，但上方只有一口共享的气。黑棋落在上方中间，白棋整块只剩最后一口气——连在一起的棋子要同生共死。',
  },
  {
    id: 'p10',
    title: '提多子',
    description: '三颗白子只剩最后一口气，黑棋如何一次提掉整块白棋？',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 2, 2, 2, 1, 0, 0],
      [0, 0, 0, 1, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 5 },
    hint: '三颗白子只剩下方一口气，堵住即可一次提掉三子',
    explanation: '三颗白子只剩最后一口气，黑棋堵住这口气，三颗白子同时无气被提——连在一起的棋子被提时整块移除。',
  },
  {
    id: 'p11',
    title: '叫吃方向',
    description: '白子有两口气，黑棋应该从哪个方向叫吃才能将其赶向死路？',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 0, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 5 },
    hint: '从下方叫吃，把白子赶向右侧黑子的方向',
    explanation: '白子有右和下两口气。若从右侧叫吃，白子向下逃入开阔地带；而从下方叫吃，白子只能向右逃，恰好撞上黑子的防线——叫吃的方向决定成败。',
  },
  {
    id: 'p12',
    title: '连接叫吃',
    description: '黑棋两子被白子隔开，如何一步棋既连接己方又打吃白子？',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 1, 0, 0, 0],
      [0, 0, 0, 1, 2, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 4 },
    hint: '在两颗黑子中间落子，同时注意白子的气',
    explanation: '黑棋落在两子之间，将分开的黑子连成一体，同时从上方堵住白子一口气——白子只剩最后一口气。一子双效：既连接又叫吃。',
  },
  // ===== 对应教程 Lv1-5「打劫入门」=====
  {
    id: 'p3',
    title: '打劫',
    description: '白子只有一口气，黑棋提子后将形成劫争',
    difficulty: '入门',
    category: '规则',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 1, 2, 1, 0, 0, 0, 0, 0],
      [1, 2, 0, 2, 0, 0, 0, 0, 0],
      [0, 1, 2, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 2, y: 1 },
    hint: '提掉白子，注意提子后对方不能立即回提',
    explanation: '黑棋提掉白子后，新落下的黑子也只有一口气，白棋想回提但打劫规则禁止立即回提——这就是"劫"，围棋特有的规则。',
  },
  // ===== 对应教程 Lv2-1「抱吃」=====
  {
    id: 'p4',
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
    explanation: '黑棋落在白子右侧，紧贴白子的同时与上方黑子相连，三面围住白子——这就是"抱吃"。',
  },
  // ===== 对应教程 Lv2-2「门吃」=====
  {
    id: 'p5',
    title: '门吃',
    description: '白子想向右逃跑，黑棋如何关住这扇"门"？',
    difficulty: '入门',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 1, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 4 },
    hint: '在白子逃跑方向落子，关住出口',
    explanation: '白子有右和下两口气，黑棋落在右侧"关门"，白子只能向下逃，但下方已被黑子控制——这就是"门吃"。',
  },
  // ===== 对应教程 Lv2-3「双吃与扑吃」=====
  {
    id: 'p6',
    title: '双吃',
    description: '一手棋同时打吃左右两块白棋，对方只能救一块',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 1, 0, 0, 0, 0],
      [0, 1, 2, 0, 2, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 3, y: 4 },
    hint: '找到同时威胁两块白棋的那一点',
    explanation: '黑棋落在中间，同时打吃左右两块白棋，白棋只能救一块，另一块必被提——这就是"双吃"。',
  },
  // ===== 对应教程 Lv2-4「追吃（打吃）」=====
  {
    id: 'p7',
    title: '征吃',
    description: '白子只有两口气，黑棋如何开始征吃追击？',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0],
      [0, 1, 2, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 2, y: 5 },
    hint: '从上方打吃，白棋只能向右逃，黑棋可继续追击',
    explanation: '黑棋在上方打吃，白棋只能向右逃，黑棋继续从侧面打吃，白棋再逃再被打吃——这就是"征吃"，像拧螺丝一样追到边角。',
  },
  // ===== Lv2 进阶巩固：抱吃、门吃、双吃、征吃的深化练习 =====
  {
    id: 'p13',
    title: '抱吃逃脱',
    description: '白子有逃跑的意图，黑棋如何用抱吃将其截住？',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 1, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 3 },
    hint: '白子想向右逃，黑棋紧贴白子与己方棋子配合围住它',
    explanation: '黑棋落在白子右侧，紧贴白子的同时与上方黑子和右方黑子形成合围，白子无路可逃——这是抱吃的进阶运用，需要在对方有逃跑方向时抢先封堵。',
  },
  {
    id: 'p14',
    title: '门吃选点',
    description: '白子有两个方向可能逃跑，黑棋该关哪扇"门"？',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 0, 0, 0, 0],
      [0, 0, 1, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 4 },
    hint: '两个白子连在一起，找到关住它们逃跑路线的关键点',
    explanation: '两个白子连在一起向右和向下有气，黑棋落在右侧关门，白子只能向下逃但下方有黑子拦截——门吃的关键是封住主逃方向。',
  },
  {
    id: 'p15',
    title: '双吃应用',
    description: '黑棋如何一手棋同时打吃两块白棋？',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 1, 0, 0, 0, 0],
      [0, 0, 2, 0, 2, 0, 0, 0, 0],
      [0, 0, 1, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 3, y: 3 },
    hint: '中间那一点同时威胁上下两块白棋',
    explanation: '黑棋落在正中间，上方白子只剩1气，下方白子也只剩1气，白棋只能救一块——双吃的关键是找到同时打吃两块棋的交叉点。',
  },
  {
    id: 'p16',
    title: '征子追击',
    description: '白子被打吃后逃跑，黑棋如何连续追击将其征死？',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 1, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 2 },
    hint: '白子只有一口气，继续在逃跑方向打吃',
    explanation: '黑棋继续从右侧打吃，白子只能向上逃，黑棋再从上方打吃——征子就是连续打吃追到边角，让对手无处可逃。此题重点在于识别征吃的方向。',
  },
  // ===== Lv3 综合提升：扭十字、封锁、夹击等实战技巧 =====
  {
    id: 'p17',
    title: '扭十字',
    description: '黑白交织的十字形，黑棋如何利用叫吃占据主动？',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 0, 0, 0, 0],
      [0, 0, 0, 2, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 4, y: 3 },
    hint: '十字交叉处，叫吃上方白子使其无法脱身',
    explanation: '扭十字是实战常见形，黑棋落在上方叫吃白子，白子若逃则黑棋顺势补强——扭十字的关键是抢先叫吃，夺取行棋主动权。',
  },
  {
    id: 'p18',
    title: '封锁',
    description: '白子向下有逃跑空间，黑棋如何封住出路？',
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
      [0, 0, 0, 1, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 5, y: 5 },
    hint: '白子向右下方逃跑，黑棋先堵住关键出口',
    explanation: '黑棋落在右下方封锁白子出路，白子只剩右边一口气——封锁的关键是预判对方逃跑方向，提前卡住咽喉要道。',
  },
  {
    id: 'p19',
    title: '夹击叫吃',
    description: '三个白子被黑棋半包围，从哪边叫吃才能吃掉？',
    difficulty: '初级',
    category: '吃子',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 2, 2, 0, 0, 0],
      [0, 0, 0, 0, 2, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 3, y: 5 },
    hint: '白子只剩两个出口，封住左边迫使白子向右逃',
    explanation: '黑棋落在左侧叫吃，白子只能向右边逃跑，但右边黑棋已有接应——夹击叫吃的精髓是两面合围，让对方无路可走。',
  },
  // ===== 综合应用：活棋与死棋概念的实际运用 =====
  {
    id: 'p8',
    title: '做活',
    description: '黑棋被白棋包围，如何在中腹落子做出两只眼活棋？',
    difficulty: '初级',
    category: '死活',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 2, 2, 2, 2, 2, 0, 0, 0],
      [2, 1, 1, 1, 1, 1, 2, 0, 0],
      [2, 1, 0, 0, 0, 1, 2, 0, 0],
      [2, 1, 1, 1, 1, 1, 2, 0, 0],
      [0, 2, 2, 2, 2, 2, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 3, y: 3 },
    hint: '在中腹落子，将空间分成左右两个独立的眼',
    explanation: '黑棋落在中间，将内部空间分成左右两个独立的眼，白棋无法同时填满两个眼——这就是"做活"，两眼即活。',
  },
  {
    id: 'p20',
    title: '做活进阶',
    description: '黑棋被白子包围，内部有三个空点，如何一手棋做出两只眼？',
    difficulty: '初级',
    category: '死活',
    boardSize: 9,
    nextPlayer: 1,
    board: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 2, 2, 2, 2, 0, 0, 0],
      [0, 2, 1, 0, 1, 1, 2, 0, 0],
      [0, 2, 1, 0, 0, 1, 2, 0, 0],
      [0, 2, 1, 1, 1, 1, 2, 0, 0],
      [0, 0, 2, 2, 2, 2, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    correctMove: { x: 3, y: 3 },
    hint: '三个空点中，落在中间那个才能将空间一分为二',
    explanation: '黑棋落在正中间的空点，将内部空间分成左上和右下两个独立的眼——做活进阶的关键是找到"分割点"，一手棋将一个空间变成两只眼。',
  },
];
