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

// AI 评估函数
export function evaluateMove(board: Board, pos: Position, player: Player): number {
  let score = 0;

  // 复制棋盘并模拟落子
  const newBoard = copyBoard(board);
  newBoard[pos.y][pos.x] = player;
  const captured = getCapturedStones(newBoard, player);

  // 吃掉对方棋子加分
  score += captured.length * 10;

  // 模拟落子后的棋盘
  for (const stone of captured) {
    newBoard[stone.y][stone.x] = 0;
  }

  // 检查自身落子后的气数
  const selfGroup = getGroup(newBoard, pos);
  if (selfGroup) {
    score += selfGroup.liberties.length * 2;
  }

  // 检查周围对方棋子的气
  const opponent: Player = player === 1 ? 2 : 1;
  for (const neighbor of getNeighbors(pos)) {
    if (!isOnBoard(board, neighbor)) continue;
    if (board[neighbor.y][neighbor.x] === opponent) {
      const oppGroup = getGroup(board, neighbor);
      if (oppGroup && oppGroup.liberties.length <= 2) {
        score += (3 - oppGroup.liberties.length) * 5; // 威胁对方加分
      }
    }
  }

  // 连接自己的棋子加分
  for (const neighbor of getNeighbors(pos)) {
    if (!isOnBoard(board, neighbor)) continue;
    if (board[neighbor.y][neighbor.x] === player) {
      score += 1;
    }
  }

  // 位置权重（中心更有价值）
  const center = Math.floor(board.length / 2);
  const distFromCenter = Math.abs(pos.x - center) + Math.abs(pos.y - center);
  score += Math.max(0, (board.length - distFromCenter));

  return score;
}

// AI 选择最佳着法
export function getAIMove(state: GameState, difficulty: 'easy' | 'medium' = 'easy'): Position | null {
  const legalMoves = getLegalMoves(state.board, state.currentPlayer, state.koPoint);

  if (legalMoves.length === 0) return null;

  if (difficulty === 'easy') {
    // 简单模式：随机选择，但倾向于选择评分较高的
    const scoredMoves = legalMoves.map((pos) => ({
      pos,
      score: evaluateMove(state.board, pos, state.currentPlayer),
    }));

    // 按分数排序，取前几个随机选择
    scoredMoves.sort((a, b) => b.score - a.score);
    const topMoves = scoredMoves.slice(0, Math.min(5, scoredMoves.length));
    return topMoves[Math.floor(Math.random() * topMoves.length)].pos;
  } else {
    // 中等模式：更认真地评估
    const scoredMoves = legalMoves.map((pos) => ({
      pos,
      score: evaluateMove(state.board, pos, state.currentPlayer),
    }));

    scoredMoves.sort((a, b) => b.score - a.score);

    // 有一定概率选择次优着法
    if (Math.random() < 0.3 && scoredMoves.length > 1) {
      return scoredMoves[1].pos;
    }

    return scoredMoves[0].pos;
  }
}

// 简单的 AI（用于演示）
export function getSimpleAIMove(state: GameState): Position | null {
  const legalMoves = getLegalMoves(state.board, state.currentPlayer, state.koPoint);

  if (legalMoves.length === 0) return null;

  // 首先检查能否吃掉对方棋子
  for (const move of legalMoves) {
    const testState = playMove(state, move, false);
    if (testState && testState.history.length > state.history.length) {
      const lastMove = testState.history[testState.history.length - 1];
      if (lastMove.capturedStones.length > 0) {
        return move;
      }
    }
  }

  // 其次检查能否救自己的危险棋子
  for (const move of legalMoves) {
    const testBoard = copyBoard(state.board);
    testBoard[move.y][move.x] = state.currentPlayer;

    // 检查周围己方棋子的气
    for (const neighbor of getNeighbors(move)) {
      if (!isOnBoard(state.board, neighbor)) continue;
      if (state.board[neighbor.y][neighbor.x] === state.currentPlayer) {
        const group = getGroup(state.board, neighbor);
        if (group && group.liberties.length === 1) {
          return move; // 救危险的己方棋子
        }
      }
    }
  }

  // 随机选择
  return legalMoves[Math.floor(Math.random() * legalMoves.length)];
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
        // 空点，计算归属
        const { territory, owner } = calculateTerritory(board, { x, y }, visited);
        if (owner === 1) {
          blackTerritory += territory;
        } else if (owner === 2) {
          whiteTerritory += territory;
        }
      }
    }
  }

  // 中国规则：黑棋需要贴6.5目给白棋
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
    visited.add(key);

    if (board[pos.y][pos.x] === 1) {
      touchesBlack = true;
    } else if (board[pos.y][pos.x] === 2) {
      touchesWhite = true;
    } else {
      territory.push(pos);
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
