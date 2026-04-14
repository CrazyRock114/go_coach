// 围棋规则引擎
import { Board, Cell, Player, Position, Move, StoneGroup, GameState } from './types';

// 创建空棋盘
export function createEmptyBoard(size: 9 | 13 | 19): Board {
  return Array(size)
    .fill(null)
    .map(() => Array(size).fill(0));
}

// 创建初始游戏状态
export function createGameState(boardSize: 9 | 13 | 19 = 19): GameState {
  return {
    board: createEmptyBoard(boardSize),
    currentPlayer: 1, // 黑棋先手
    history: [],
    boardSize,
    koPoint: null,
    lastMove: null,
    isOver: false,
  };
}

// 复制棋盘
export function copyBoard(board: Board): Board {
  return board.map((row) => [...row]);
}

// 位置是否在棋盘内
export function isOnBoard(board: Board, pos: Position): boolean {
  const size = board.length;
  return pos.x >= 0 && pos.x < size && pos.y >= 0 && pos.y < size;
}

// 获取邻居位置
export function getNeighbors(pos: Position): Position[] {
  return [
    { x: pos.x - 1, y: pos.y },
    { x: pos.x + 1, y: pos.y },
    { x: pos.x, y: pos.y - 1 },
    { x: pos.x, y: pos.y + 1 },
  ];
}

// 获取棋串（连通块）及其气
export function getGroupAndLiberties(
  board: Board,
  pos: Position,
  visited: Set<string> = new Set()
): StoneGroup | null {
  const size = board.length;
  const color = board[pos.y][pos.x];
  if (color === 0) return null;

  const posKey = (p: Position) => `${p.x},${p.y}`;
  if (visited.has(posKey(pos))) return null;

  const stones: Position[] = [];
  const liberties: Set<string> = new Set();
  const stack: Position[] = [pos];

  while (stack.length > 0) {
    const current = stack.pop()!;
    const currentKey = posKey(current);

    if (visited.has(currentKey)) continue;
    visited.add(currentKey);
    stones.push(current);

    for (const neighbor of getNeighbors(current)) {
      if (!isOnBoard(board, neighbor)) continue;
      const neighborKey = posKey(neighbor);

      if (board[neighbor.y][neighbor.x] === color) {
        if (!visited.has(neighborKey)) {
          stack.push(neighbor);
        }
      } else if (board[neighbor.y][neighbor.x] === 0) {
        liberties.add(neighborKey);
      }
    }
  }

  return {
    stones,
    liberties: Array.from(liberties).map((key) => {
      const [x, y] = key.split(',').map(Number);
      return { x, y };
    }),
    color: color as Player,
  };
}

// 获取某位置棋串的气数
export function getLiberties(board: Board, pos: Position): number {
  const group = getGroupAndLiberties(board, pos);
  return group ? group.liberties.length : 0;
}

// 获取某位置棋串
export function getGroup(board: Board, pos: Position): StoneGroup | null {
  return getGroupAndLiberties(board, pos);
}

// 检查位置是否为空
export function isEmpty(board: Board, pos: Position): boolean {
  return isOnBoard(board, pos) && board[pos.y][pos.x] === 0;
}

// 检查落子是否合法
export function isLegalMove(
  board: Board,
  pos: Position,
  player: Player,
  koPoint: Position | null,
  allowSuicide: boolean = false
): boolean {
  // 位置必须在棋盘上且为空
  if (!isEmpty(board, pos)) return false;

  // 打劫规则：不能立即提回劫点
  if (koPoint && pos.x === koPoint.x && pos.y === koPoint.y) {
    return false;
  }

  // 模拟落子并检查是否会自杀
  const newBoard = copyBoard(board);
  newBoard[pos.y][pos.x] = player;
  const captured = getCapturedStones(newBoard, player);

  // 移除被吃的棋子
  for (const stone of captured) {
    newBoard[stone.y][stone.x] = 0;
  }

  // 检查自杀
  if (!allowSuicide) {
    const selfGroup = getGroup(newBoard, pos);
    if (!selfGroup || selfGroup.liberties.length === 0) {
      return false;
    }
  }

  return true;
}

// 获取落子后会吃掉的对方棋子
export function getCapturedStones(board: Board, player: Player): Position[] {
  const opponent: Player = player === 1 ? 2 : 1;
  const captured: Position[] = [];
  const checked = new Set<string>();

  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board.length; x++) {
      const pos = { x, y };
      const key = `${x},${y}`;
      if (checked.has(key)) continue;

      if (board[y][x] === opponent) {
        const group = getGroup(board, pos);
        if (group && group.liberties.length === 0) {
          for (const stone of group.stones) {
            const stoneKey = `${stone.x},${stone.y}`;
            if (!checked.has(stoneKey)) {
              checked.add(stoneKey);
              captured.push(stone);
            }
          }
        }
      }
    }
  }

  return captured;
}

// 执行落子
export function playMove(
  state: GameState,
  pos: Position,
  allowSuicide: boolean = false
): GameState | null {
  const { board, currentPlayer, koPoint, boardSize } = state;

  if (!isLegalMove(board, pos, currentPlayer, koPoint, allowSuicide)) {
    return null;
  }

  const newBoard = copyBoard(board);
  newBoard[pos.y][pos.x] = currentPlayer;

  // 获取并移除被吃的棋子
  const captured = getCapturedStones(newBoard, currentPlayer);
  for (const stone of captured) {
    newBoard[stone.y][stone.x] = 0;
  }

  // 检查是否形成劫
  let newKoPoint: Position | null = null;
  if (captured.length === 1) {
    const selfGroup = getGroup(newBoard, pos);
    if (selfGroup && selfGroup.stones.length === 1 && selfGroup.liberties.length === 1) {
      newKoPoint = captured[0];
    }
  }

  const move: Move = {
    position: pos,
    player: currentPlayer,
    capturedStones: captured,
  };

  return {
    board: newBoard,
    currentPlayer: currentPlayer === 1 ? 2 : 1,
    history: [...state.history, move],
    boardSize,
    koPoint: newKoPoint,
    lastMove: pos,
    isOver: false,
  };
}

// 悔棋
export function undoMove(state: GameState): GameState {
  if (state.history.length === 0) {
    return state;
  }

  const newHistory = [...state.history];
  const lastMove = newHistory.pop()!;

  // 恢复棋盘
  const newBoard = copyBoard(state.board);
  newBoard[lastMove.position.y][lastMove.position.x] = 0;
  for (const stone of lastMove.capturedStones) {
    newBoard[stone.y][stone.x] = lastMove.player === 1 ? 2 : 1;
  }

  // 恢复劫点（简化处理）
  const newKoPoint = newHistory.length > 0 ? null : null;

  return {
    ...state,
    board: newBoard,
    currentPlayer: lastMove.player,
    history: newHistory,
    koPoint: newKoPoint,
    lastMove: newHistory.length > 0 ? newHistory[newHistory.length - 1].position : null,
  };
}

// 获取所有合法着法
export function getLegalMoves(board: Board, player: Player, koPoint: Position | null): Position[] {
  const moves: Position[] = [];
  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board.length; x++) {
      const pos = { x, y };
      if (isLegalMove(board, pos, player, koPoint)) {
        moves.push(pos);
      }
    }
  }
  return moves;
}

// AI 评估函数 - 增强版
export function evaluateMove(
  board: Board,
  pos: Position,
  player: Player,
  koPoint: Position | null,
  depth: number = 2
): number {
  // 首先检查是否是合法着法
  if (!isLegalMove(board, pos, player, koPoint)) {
    return -1000000;
  }

  let score = 0;
  const opponent: Player = player === 1 ? 2 : 1;

  // 复制棋盘并模拟落子
  const newBoard = copyBoard(board);
  newBoard[pos.y][pos.x] = player;
  const captured = getCapturedStones(newBoard, player);

  // 吃掉对方棋子（大块加分更高）
  const capturedScore = captured.reduce((sum, cap) => {
    const group = getGroup(board, cap);
    return sum + (group ? group.stones.length * 15 : 15);
  }, 0);
  score += capturedScore;

  // 模拟落子后移除被吃的棋子
  for (const stone of captured) {
    newBoard[stone.y][stone.x] = 0;
  }

  // === 1. 自身棋子安全评估 ===
  const selfGroup = getGroup(newBoard, pos);
  if (selfGroup) {
    // 气数评估：气越多越好
    score += selfGroup.liberties.length * 3;
    
    // 自身是危险棋（只有1-2口气）要减分
    if (selfGroup.liberties.length <= 2) {
      score -= (3 - selfGroup.liberties.length) * 10;
    }
    
    // 连接己方棋子（加固）
    score += selfGroup.stones.length * 2;
  }

  // === 2. 周围威胁评估 ===
  const neighborGroups: StoneGroup[] = [];
  for (const neighbor of getNeighbors(pos)) {
    if (!isOnBoard(board, neighbor)) continue;
    if (board[neighbor.y][neighbor.x] === opponent) {
      const oppGroup = getGroup(board, neighbor);
      if (oppGroup && !neighborGroups.some(g => g.stones.some(s => s.x === oppGroup.stones[0].x && s.y === oppGroup.stones[0].y))) {
        neighborGroups.push(oppGroup);
      }
    }
  }

  for (const oppGroup of neighborGroups) {
    const libCount = oppGroup.liberties.length;
    if (libCount === 1) {
      // 可以吃掉对方棋子
      score += oppGroup.stones.length * 20;
    } else if (libCount === 2) {
      // 威胁对方的棋（双叫吃潜力）
      const canDouble = checkForDoubleAtari(newBoard, oppGroup, opponent);
      score += canDouble ? 25 : 10;
    } else if (libCount === 3) {
      // 紧气潜力
      score += 5;
    }
  }

  // === 3. 连接己方棋子 ===
  let friendlyConnections = 0;
  let hasFriendlyNeighbor = false;
  for (const neighbor of getNeighbors(pos)) {
    if (!isOnBoard(board, neighbor)) continue;
    if (board[neighbor.y][neighbor.x] === player) {
      friendlyConnections++;
      hasFriendlyNeighbor = true;
    }
  }
  score += friendlyConnections * 5;

  // === 4. 位置权重 ===
  const size = board.length;
  const center = Math.floor(size / 2);
  
  // 中心优先（特别是开局）
  const distFromCenter = Math.abs(pos.x - center) + Math.abs(pos.y - center);
  score += Math.max(0, (size / 2 - distFromCenter) * 0.8);
  
  // 星位加分
  const starPoints = getStarPoints(size as 9 | 13 | 19);
  if (starPoints.some(sp => sp.x === pos.x && sp.y === pos.y)) {
    score += 5;
  }

  // === 5. 开局/中盘/收官阶段评估 ===
  const totalStones = board.flat().filter(c => c !== 0).length + 1;
  
  // 开局：优先边角
  if (totalStones < size * 2) {
    // 边角区域更有价值
    if (pos.x < 3 || pos.x > size - 4 || pos.y < 3 || pos.y > size - 4) {
      score += 3;
    }
  }
  // 中盘：实地和外势平衡
  // 收官：靠近边缘的目数更实在

  // === 6. 眼位评估 ===
  const eyePotential = evaluateEyePotential(newBoard, pos, player);
  score += eyePotential * 8;

  // === 7. 防止自己被征吃 ===
  if (captured.length === 0) {
    // 检查是否会成为被征吃的目标
    const dangerPenalty = evaluateCaptureDanger(newBoard, pos, player);
    score += dangerPenalty;
  }

  // === 8. 模拟对手反应（简单 lookahead）===
  if (depth > 0) {
    // 检查对手能否吃掉我们刚下的棋
    const opponentMoves = getLegalMoves(newBoard, opponent, null);
    let worstCase = 0;
    
    for (const oppMove of opponentMoves) {
      const testBoard = copyBoard(newBoard);
      testBoard[oppMove.y][oppMove.x] = opponent;
      const oppCaptured = getCapturedStones(testBoard, opponent);
      
      // 如果对手能吃掉我们的棋，这是坏着
      const myStoneInDanger = oppCaptured.some(c => c.x === pos.x && c.y === pos.y);
      if (myStoneInDanger) {
        worstCase = Math.min(worstCase, -50);
      }
    }
    score += worstCase;
  }

  // 添加随机性（避免 AI 总是下同一位置）
  score += Math.random() * 2;

  return score;
}

// 检查是否能形成双叫吃
function checkForDoubleAtari(board: Board, targetGroup: StoneGroup, player: Player): boolean {
  // 找到目标棋子的所有气
  const liberties = targetGroup.liberties;
  
  // 如果目标只有两口气，且两个气都在棋盘上
  if (liberties.length === 2) {
    // 检查这两个气是否都是合法的着点
    let canPress1 = isLegalMove(board, liberties[0], player, null);
    let canPress2 = isLegalMove(board, liberties[1], player, null);
    
    // 如果两个气都能下，且一块棋有多个
    return (canPress1 && canPress2) || targetGroup.stones.length > 1;
  }
  
  return liberties.length <= 2 && targetGroup.stones.length > 1;
}

// 评估眼的潜力
function evaluateEyePotential(board: Board, pos: Position, player: Player): number {
  let potential = 0;
  
  // 检查周围己方棋子的眼形
  const checkedGroups = new Set<string>();
  for (const neighbor of getNeighbors(pos)) {
    if (!isOnBoard(board, neighbor)) continue;
    if (board[neighbor.y][neighbor.x] === player) {
      const group = getGroup(board, neighbor);
      if (group) {
        const groupKey = group.stones.map(s => `${s.x},${s.y}`).sort().join('|');
        if (!checkedGroups.has(groupKey)) {
          checkedGroups.add(groupKey);
          
          // 检查是否形成弯三、刀把五等眼形
          const libCount = group.liberties.length;
          if (libCount === 3 || libCount === 4) {
            potential += 1;
          } else if (libCount <= 2) {
            potential -= 2; // 空间太小
          }
        }
      }
    }
  }
  
  return potential;
}

// 评估被征吃的危险
function evaluateCaptureDanger(board: Board, pos: Position, player: Player): number {
  let penalty = 0;
  const opponent: Player = player === 1 ? 2 : 1;
  
  // 找到我刚下的棋所在的棋串
  const selfGroup = getGroup(board, pos);
  if (!selfGroup) return 0;
  
  // 检查周围对手的棋能否形成征吃
  for (const lib of selfGroup.liberties) {
    if (!isLegalMove(board, lib, opponent, null)) continue;
    
    // 模拟对手下在这里
    const testBoard = copyBoard(board);
    testBoard[lib.y][lib.x] = opponent;
    const captured = getCapturedStones(testBoard, opponent);
    
    // 检查我们是否被吃
    const selfInDanger = captured.some(c => c.x === pos.x && c.y === pos.y);
    if (selfInDanger) {
      // 检查是否会被征吃
      const newSelfGroup = getGroup(testBoard, pos);
      if (newSelfGroup && newSelfGroup.liberties.length > 0) {
        penalty -= 15;
      }
    }
  }
  
  return penalty;
}

// AI 选择最佳着法 - 增强版
export function getAIMove(
  state: GameState,
  difficulty: 'easy' | 'medium' | 'hard' = 'medium'
): Position | null {
  const legalMoves = getLegalMoves(state.board, state.currentPlayer, state.koPoint);

  if (legalMoves.length === 0) return null;

  const player = state.currentPlayer;
  
  // 评估所有合法着法
  const scoredMoves = legalMoves.map((pos) => ({
    pos,
    score: evaluateMove(state.board, pos, player, state.koPoint, difficulty === 'hard' ? 3 : 2),
  }));

  // 按分数排序
  scoredMoves.sort((a, b) => b.score - a.score);

  switch (difficulty) {
    case 'easy':
      // 简单模式：随机选择前几个
      const topEasy = scoredMoves.slice(0, Math.min(5, scoredMoves.length));
      return topEasy[Math.floor(Math.random() * topEasy.length)].pos;
    
    case 'medium':
      // 中等模式：主要选最优，偶尔选次优
      if (Math.random() < 0.2 && scoredMoves.length > 1) {
        return scoredMoves[1].pos;
      }
      return scoredMoves[0].pos;
    
    case 'hard':
      // 困难模式：总是选最优
      // 但加入一些随机性避免完全可预测
      if (Math.random() < 0.15 && scoredMoves.length > 2) {
        return scoredMoves[Math.floor(Math.random() * 3) + 1].pos;
      }
      return scoredMoves[0].pos;
    
    default:
      return scoredMoves[0].pos;
  }
}

// 简单的 AI（用于演示）
export function getSimpleAIMove(state: GameState): Position | null {
  // 使用增强版 AI
  return getAIMove(state, 'medium');
}

// 获取 AI 思考结果（带分析）
export function getAIAnalysis(state: GameState, difficulty: 'easy' | 'medium' | 'hard' = 'medium'): {
  bestMove: Position | null;
  score: number;
  alternatives: Array<{ pos: Position; score: number }>;
} {
  const legalMoves = getLegalMoves(state.board, state.currentPlayer, state.koPoint);

  if (legalMoves.length === 0) {
    return { bestMove: null, score: 0, alternatives: [] };
  }

  const player = state.currentPlayer;
  
  const scoredMoves = legalMoves.map((pos) => ({
    pos,
    score: evaluateMove(state.board, pos, player, state.koPoint, difficulty === 'hard' ? 3 : 2),
  }));

  scoredMoves.sort((a, b) => b.score - a.score);

  return {
    bestMove: scoredMoves[0].pos,
    score: scoredMoves[0].score,
    alternatives: scoredMoves.slice(1, 4).map(m => ({ pos: m.pos, score: m.score })),
  };
}

// 坐标转换 (0,0) -> A1, (4,4) -> E5
export function positionToCoordinate(pos: Position, boardSize: number = 19): string {
  const letters = 'ABCDEFGHJKLMNOPQRSTUVWXYZ'.slice(0, boardSize);
  const x = letters[pos.x] || String.fromCharCode(65 + pos.x);
  const y = boardSize - pos.y;
  return `${x}${y}`;
}

// 坐标转换 A1 -> (0,0)
export function coordinateToPosition(coord: string, boardSize: number = 19): Position | null {
  const letters = 'ABCDEFGHJKLMNOPQRSTUVWXYZ'.slice(0, boardSize);
  const match = coord.match(/^([A-Z])(\d+)$/);
  if (!match) return null;

  const x = letters.indexOf(match[1]);
  const y = boardSize - parseInt(match[2], 10);

  if (x < 0 || x >= boardSize || y < 0 || y >= boardSize) return null;

  return { x, y };
}

// 获取星位坐标
export function getStarPoints(size: 9 | 13 | 19): Position[] {
  if (size === 9) {
    return [
      { x: 2, y: 2 },
      { x: 6, y: 2 },
      { x: 4, y: 4 },
      { x: 2, y: 6 },
      { x: 6, y: 6 },
    ];
  } else if (size === 13) {
    return [
      { x: 3, y: 3 },
      { x: 9, y: 3 },
      { x: 6, y: 6 },
      { x: 3, y: 9 },
      { x: 9, y: 9 },
    ];
  } else {
    return [
      { x: 3, y: 3 },
      { x: 9, y: 3 },
      { x: 15, y: 3 },
      { x: 3, y: 9 },
      { x: 9, y: 9 },
      { x: 15, y: 9 },
      { x: 3, y: 15 },
      { x: 9, y: 15 },
      { x: 15, y: 15 },
    ];
  }
}

// 数子法计算胜负（简化版）
/**
 * 中国规则终局得分（子 + 地 - 贴目）
 */
export function countScore(board: Board): { black: number; white: number } {
  const size = board.length;
  const visited = new Set<string>();
  let blackStones = 0;
  let whiteStones = 0;
  let blackTerritory = 0;
  let whiteTerritory = 0;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const key = `${x},${y}`;
      if (visited.has(key)) continue;

      if (board[y][x] === 1) {
        blackStones++;
        visited.add(key);
      } else if (board[y][x] === 2) {
        whiteStones++;
        visited.add(key);
      } else {
        const { territory, owner } = calculateTerritory(board, { x, y }, visited);
        if (owner === 1) blackTerritory += territory;
        else if (owner === 2) whiteTerritory += territory;
      }
    }
  }

  const komi = 6.5;
  const blackScore = blackStones + blackTerritory;
  const whiteScore = whiteStones + whiteTerritory + komi;

  return { black: blackScore, white: whiteScore };
}

// 计算空地的归属
function calculateTerritory(
  board: Board,
  start: Position,
  visited: Set<string>
): { territory: number; owner: 1 | 2 | 0 } {
  const size = board.length;
  const territory: Position[] = [];
  const stack: Position[] = [start];
  const checked = new Set<string>();
  let touchesBlack = false;
  let touchesWhite = false;

  while (stack.length > 0) {
    const pos = stack.pop()!;
    const key = `${pos.x},${pos.y}`;

    if (checked.has(key)) continue;
    checked.add(key);

    if (board[pos.y][pos.x] === 1) {
      touchesBlack = true;
      // 不加入 visited，让 countScore 主循环能正确计数棋子
    } else if (board[pos.y][pos.x] === 2) {
      touchesWhite = true;
      // 不加入 visited，让 countScore 主循环能正确计数棋子
    } else {
      territory.push(pos);
      visited.add(key); // 只把空点加入 visited
      for (const neighbor of getNeighbors(pos)) {
        if (isOnBoard(board, neighbor)) {
          const nKey = `${neighbor.x},${neighbor.y}`;
          if (!checked.has(nKey)) {
            stack.push(neighbor);
          }
        }
      }
    }
  }

  let owner: 1 | 2 | 0 = 0;
  if (touchesBlack && !touchesWhite) owner = 1;
  else if (touchesWhite && !touchesBlack) owner = 2;

  return { territory: territory.length, owner };
}

// 加载特定棋谱（用于演示和题目）
export function loadBoard(stones: Array<{ position: Position; player: Player }>, boardSize: 9 | 13 | 19 = 9): Board {
  const board = createEmptyBoard(boardSize);
  for (const stone of stones) {
    board[stone.position.y][stone.position.x] = stone.player;
  }
  return board;
}

// 检查题目答案
export function checkProblemAnswer(
  problemBoard: Board,
  boardSize: 9 | 13 | 19,
  nextPlayer: Player,
  answer: Position
): boolean {
  const state: GameState = {
    board: problemBoard,
    currentPlayer: nextPlayer,
    history: [],
    boardSize,
    koPoint: null,
    lastMove: null,
    isOver: false,
  };

  const result = playMove(state, answer, false);
  return result !== null;
}

// ==================== 对局管理：PASS、投降、胜负 ====================

// 对局结果
export interface GameResult {
  winner: 1 | 2 | 0; // 0 表示和棋或无结果
  reason: 'resign' | 'two_passes' | 'territory' | 'auto_score';
  blackScore: number;
  whiteScore: number;
  margin: number;
}

// 执行 PASS
export function passMove(state: GameState): GameState {
  const move: Move = {
    position: { x: -1, y: -1 }, // PASS 用特殊坐标表示
    player: state.currentPlayer,
    capturedStones: [],
  };

  return {
    ...state,
    currentPlayer: state.currentPlayer === 1 ? 2 : 1,
    history: [...state.history, move],
    koPoint: null,
    lastMove: null,
  };
}

// 执行投降
export function resignGame(state: GameState): GameResult {
  const loser = state.currentPlayer;
  const winner: 1 | 2 = loser === 1 ? 2 : 1;
  
  // 计算当前棋面
  const { black: blackScore, white: whiteScore } = countScore(state.board);
  
  return {
    winner,
    reason: 'resign',
    blackScore,
    whiteScore,
    margin: winner === 1 ? blackScore - whiteScore : whiteScore - blackScore,
  };
}

// 检查连续 PASS
export function checkTwoPasses(history: Move[]): boolean {
  if (history.length < 2) return false;
  
  const lastTwo = history.slice(-2);
  return (
    lastTwo.length === 2 &&
    lastTwo[0].position.x === -1 &&
    lastTwo[1].position.x === -1
  );
}

// 计算最终胜负
export function calculateGameResult(state: GameState): GameResult {
  const { black, white } = countScore(state.board);
  
  let winner: 1 | 2 | 0;
  let reason: 'territory' | 'two_passes' | 'resign';
  let margin: number;
  
  if (black > white) {
    winner = 1;
    margin = black - white;
  } else if (white > black) {
    winner = 2;
    margin = white - black;
  } else {
    winner = 0; // 和棋
    margin = 0;
  }
  
  // 判断原因
  if (state.history.length >= 2) {
    const lastTwo = state.history.slice(-2);
    if (lastTwo[0].position.x === -1 && lastTwo[1].position.x === -1) {
      reason = 'two_passes';
    } else {
      reason = 'territory';
    }
  } else {
    reason = 'territory';
  }
  
  return {
    winner,
    reason,
    blackScore: black,
    whiteScore: white,
    margin,
  };
}

// 判断是否可以继续下棋（是否有合法着点）
export function hasLegalMoves(board: Board, player: Player, koPoint: Position | null): boolean {
  const moves = getLegalMoves(board, player, koPoint);
  return moves.length > 0;
}

// 获取棋盘上的棋子数
export function getStoneCount(board: Board): { black: number; white: number } {
  let black = 0;
  let white = 0;
  
  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board.length; x++) {
      if (board[y][x] === 1) black++;
      else if (board[y][x] === 2) white++;
    }
  }
  
  return { black, white };
}

// 获取最后一步是否是 PASS
export function isLastMovePass(history: Move[]): boolean {
  if (history.length === 0) return false;
  const lastMove = history[history.length - 1];
  return lastMove.position.x === -1 && lastMove.position.y === -1;
}

// AI 在认为对手会 PASS 时的决策
export function shouldAIResign(state: GameState): boolean {
  // 如果棋局进行到一定阶段，且明显落后，可以考虑投降
  const totalStones = getStoneCount(state.board).black + getStoneCount(state.board).white;
  
  // 至少下了 20 手以后才考虑投降
  if (totalStones < 20) return false;
  
  const { black, white } = countScore(state.board);
  const diff = state.currentPlayer === 1 ? black - white : white - black;
  
  // 落后超过 30 目才考虑投降
  return diff < -30;
}

// 自动终局检查：当一方领先足够多时自动结束
export function checkAutoEnd(state: GameState): GameResult | null {
  const { black, white } = getStoneCount(state.board);
  const totalStones = black + white;
  const boardArea = state.boardSize * state.boardSize;

  // 棋盘至少覆盖 35% 才检查（避免开局误判）
  if (totalStones < boardArea * 0.35) return null;

  // 双方至少各有 8 颗子
  if (black < 8 || white < 8) return null;

  const score = countScore(state.board);
  const gap = Math.abs(score.black - score.white);

  // 领先超过棋盘面积的 35%（9路=28目，13路=59目，19路=126目）即自动终局
  const threshold = boardArea * 0.35;
  if (gap < threshold) return null;

  const winner: 1 | 2 = score.black > score.white ? 1 : 2;
  return {
    winner,
    reason: 'auto_score',
    blackScore: score.black,
    whiteScore: score.white,
    margin: gap,
  };
}

// AI 决定是否 PASS
export function shouldAIPass(state: GameState, difficulty: 'easy' | 'medium' | 'hard' = 'medium'): boolean {
  const totalStones = getStoneCount(state.board).black + getStoneCount(state.board).white;
  const boardArea = state.boardSize * state.boardSize;

  // 棋局早期不 PASS（至少覆盖棋盘 20%）
  if (totalStones < boardArea * 0.2) return false;

  // 如果上一手对方 PASS，且我方没有明显好着点，也应该 PASS 以终局
  const lastMovePass = state.history.length > 0 && state.history[state.history.length - 1].position.x === -1;

  // 检查有着点质量
  const analysis = getAIAnalysis(state, difficulty);

  // 没有着法可下
  if (!analysis.bestMove) return true;

  // 着法评分很低（负分意味着下下去反而亏损）
  if (analysis.score < -5) return true;

  // 对方刚 PASS 且我方着法一般，同意终局
  if (lastMovePass && analysis.score < 10) return true;

  // 棋盘已很满，着点少且质量差
  const legalMoves = getLegalMoves(state.board, state.currentPlayer, state.koPoint);
  if (legalMoves.length < 5 && analysis.score < 5 && totalStones > boardArea * 0.5) return true;

  return false;
}
