/**
 * 练习题数据验证脚本
 * 用法: pnpm exec tsx scripts/validate-problems.ts
 */

// 直接内联数据，避免复杂的模块解析
const fs = require('fs');
const path = require('path');

// 读取 types.ts 文件并提取 PROBLEMS_DATA
const typesContent = fs.readFileSync(
  path.join(__dirname, '../src/lib/types.ts'),
  'utf-8'
);

// 通过 eval 提取数据（开发脚本，仅用于验证）
const match = typesContent.match(
  /export const PROBLEMS_DATA:\s*Problem\[\]\s*=\s*(\[[\s\S]*\]);/
);
if (!match) {
  console.error('❌ 无法从 types.ts 中提取 PROBLEMS_DATA');
  process.exit(1);
}

// 提取 board 类型定义中的值
type Cell = 0 | 1 | 2;
type Board = Cell[][];

interface Position {
  x: number;
  y: number;
}

interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  category: string;
  board: Board;
  boardSize: number;
  nextPlayer: 1 | 2;
  correctMove: Position;
  hint?: string;
  explanation?: string;
}

const problems: Problem[] = eval(match[1]);

// ==================== 围棋规则辅助函数 ====================

function getNeighbors(x: number, y: number, size: number): Position[] {
  const neighbors: Position[] = [];
  if (x > 0) neighbors.push({ x: x - 1, y });
  if (x < size - 1) neighbors.push({ x: x + 1, y });
  if (y > 0) neighbors.push({ x, y: y - 1 });
  if (y < size - 1) neighbors.push({ x, y: y + 1 });
  return neighbors;
}

function getGroupAndLiberties(
  board: Board,
  x: number,
  y: number,
  size: number
): { stones: Position[]; liberties: Position[] } {
  const color = board[y][x];
  if (color === 0) return { stones: [], liberties: [] };

  const visited = new Set<string>();
  const stones: Position[] = [];
  const liberties: Position[] = [];
  const queue: Position[] = [{ x, y }];

  while (queue.length > 0) {
    const pos = queue.shift()!;
    const key = `${pos.x},${pos.y}`;
    if (visited.has(key)) continue;
    visited.add(key);

    if (board[pos.y][pos.x] !== color) continue;
    stones.push(pos);

    for (const n of getNeighbors(pos.x, pos.y, size)) {
      const nKey = `${n.x},${n.y}`;
      if (visited.has(nKey)) continue;
      if (board[n.y][n.x] === 0) {
        liberties.push(n);
        visited.add(nKey);
      } else if (board[n.y][n.x] === color) {
        queue.push(n);
      }
    }
  }

  return { stones, liberties };
}

function cloneBoard(board: Board): Board {
  return board.map((row) => [...row]);
}

// 模拟落子，返回新棋盘和被提子数
function simulateMove(
  board: Board,
  x: number,
  y: number,
  player: 1 | 2,
  size: number
): { newBoard: Board; captured: Position[]; suicide: boolean } {
  if (board[y][x] !== 0) return { newBoard: board, captured: [], suicide: false };

  const newBoard = cloneBoard(board);
  newBoard[y][x] = player;
  const opponent = player === 1 ? 2 : 1;
  const captured: Position[] = [];

  // 先检查对方是否被提
  for (const n of getNeighbors(x, y, size)) {
    if (newBoard[n.y][n.x] === opponent) {
      const group = getGroupAndLiberties(newBoard, n.x, n.y, size);
      if (group.liberties.length === 0) {
        for (const s of group.stones) {
          captured.push(s);
          newBoard[s.y][s.x] = 0;
        }
      }
    }
  }

  // 检查自杀
  const selfGroup = getGroupAndLiberties(newBoard, x, y, size);
  const suicide = selfGroup.liberties.length === 0;

  return { newBoard, captured, suicide };
}

// ==================== 验证逻辑 ====================

let totalErrors = 0;
let totalWarnings = 0;

function error(msg: string) {
  console.error(`  ❌ ${msg}`);
  totalErrors++;
}

function warn(msg: string) {
  console.warn(`  ⚠️  ${msg}`);
  totalWarnings++;
}

function ok(msg: string) {
  console.log(`  ✅ ${msg}`);
}

// 检查 id 唯一性
const idSet = new Set<string>();

console.log('\n🔍 练习题数据验证开始\n');
console.log(`共 ${problems.length} 道题目\n`);

for (const p of problems) {
  console.log(`\n📝 ${p.id}: ${p.title} (${p.category}/${p.difficulty})`);
  console.log(`   描述: ${p.description}`);

  // 1. id 唯一性
  if (idSet.has(p.id)) {
    error(`id "${p.id}" 重复`);
  } else {
    idSet.add(p.id);
    ok(`id "${p.id}" 唯一`);
  }

  // 2. board 尺寸
  if (p.board.length !== p.boardSize) {
    error(`board 行数 ${p.board.length} ≠ boardSize ${p.boardSize}`);
  } else {
    let rowLenOk = true;
    for (let i = 0; i < p.board.length; i++) {
      if (p.board[i].length !== p.boardSize) {
        error(`board 第${i}行列数 ${p.board[i].length} ≠ boardSize ${p.boardSize}`);
        rowLenOk = false;
      }
    }
    if (rowLenOk) ok(`棋盘尺寸 ${p.boardSize}×${p.boardSize} 正确`);
  }

  // 3. correctMove 在棋盘范围内
  const { x, y } = p.correctMove;
  if (x < 0 || x >= p.boardSize || y < 0 || y >= p.boardSize) {
    error(`correctMove (${x},${y}) 超出棋盘范围`);
  } else {
    ok(`correctMove (${x},${y}) 在棋盘范围内`);
  }

  // 4. correctMove 位置必须是空位
  if (x >= 0 && x < p.boardSize && y >= 0 && y < p.boardSize) {
    if (p.board[y][x] !== 0) {
      error(`correctMove (${x},${y}) 不是空位，当前值为 ${p.board[y][x]}`);
    } else {
      ok(`correctMove (${x},${y}) 是空位`);
    }
  }

  // 5. 模拟落子
  const result = simulateMove(p.board, x, y, p.nextPlayer, p.boardSize);
  if (result.suicide) {
    error(`correctMove 落子后自杀！`);
  } else {
    ok(`correctMove 落子后非自杀`);
  }

  // 6. 根据 category 做针对性验证
  const opponent = p.nextPlayer === 1 ? 2 : 1;

  if (p.category === '吃子') {
    // 吃子题：落子后应该打吃（对方某块只剩1气）或提子
    if (result.captured.length > 0) {
      ok(`提子 ${result.captured.length} 枚`);
    } else {
      // 检查是否打吃（对方某块只剩1气）
      let foundAtari = false;
      const checkedGroups = new Set<string>();
      for (const n of getNeighbors(x, y, p.boardSize)) {
        if (result.newBoard[n.y][n.x] === opponent) {
          const groupKey = `${n.x},${n.y}`;
          // 找到这个组的代表（最小坐标）
          const group = getGroupAndLiberties(
            result.newBoard,
            n.x,
            n.y,
            p.boardSize
          );
          const gKey = group.stones
            .map((s) => `${s.x},${s.y}`)
            .sort()
            .join(';');
          if (!checkedGroups.has(gKey)) {
            checkedGroups.add(gKey);
            if (group.liberties.length === 1) {
              foundAtari = true;
              ok(
                `打吃对方 ${group.stones.length} 子组 (气=${group.liberties.length})`
              );
            }
          }
        }
      }
      if (!foundAtari && result.captured.length === 0) {
        // 对于"征吃"类题目，第一步可能只是开始追击，不一定是直接打吃
        if (p.title === '征吃') {
          warn('征吃题第一步未直接打吃，请人工确认征吃路径是否正确');
        } else {
          error('吃子题落子后未打吃也未提子');
        }
      }
    }
  }

  if (p.category === '规则') {
    // 规则题（如打劫）：落子后应形成劫形
    if (result.captured.length === 1) {
      // 检查提子后落子方是否也只有一口气（劫的特征）
      const selfGroup = getGroupAndLiberties(
        result.newBoard,
        x,
        y,
        p.boardSize
      );
      if (selfGroup.liberties.length === 1) {
        ok(`形成劫形：提1子后自身也只有1气`);
      } else {
        warn(`提1子但自身有 ${selfGroup.liberties.length} 气，非典型劫形`);
      }
    } else {
      warn(`规则题未提子或提子数≠1，请人工确认`);
    }
  }

  if (p.category === '死活') {
    // 做活题：落子后己方应形成两个独立的眼
    const selfGroup = getGroupAndLiberties(
      result.newBoard,
      x,
      y,
      p.boardSize
    );
    // 检查眼：己方棋子围住的空点
    const internalEmpties: Position[] = [];
    for (const s of selfGroup.stones) {
      for (const n of getNeighbors(s.x, s.y, p.boardSize)) {
        if (result.newBoard[n.y][n.x] === 0) {
          internalEmpties.push(n);
        }
      }
    }
    // 去重
    const emptySet = new Set(internalEmpties.map((e) => `${e.x},${e.y}`));
    const uniqueEmpties = Array.from(emptySet).map((k) => {
      const [ex, ey] = k.split(',').map(Number);
      return { x: ex, y: ey };
    });

    if (uniqueEmpties.length >= 2) {
      // 检查空点是否属于不同的眼（不被己方棋子连通）
      // 简单检查：空点数量>=2且这些空点互不相邻
      let separate = true;
      for (let i = 0; i < uniqueEmpties.length; i++) {
        for (let j = i + 1; j < uniqueEmpties.length; j++) {
          const dx = Math.abs(uniqueEmpties[i].x - uniqueEmpties[j].x);
          const dy = Math.abs(uniqueEmpties[i].y - uniqueEmpties[j].y);
          if (dx + dy === 1) {
            separate = false;
          }
        }
      }
      if (separate) {
        ok(`做活成功：形成 ${uniqueEmpties.length} 个独立空点（潜在眼位）`);
      } else {
        warn(`空点数量 ${uniqueEmpties.length} 但部分相邻，可能不是独立眼`);
      }
    } else if (uniqueEmpties.length === 1) {
      error(`落子后只有1个空点，无法形成两只眼`);
    } else {
      warn(`落子后无内部空点，请人工确认做活逻辑`);
    }
  }

  // 7. 棋子数量合理性检查
  let blackCount = 0;
  let whiteCount = 0;
  for (let row = 0; row < p.boardSize; row++) {
    for (let col = 0; col < p.boardSize; col++) {
      if (p.board[row][col] === 1) blackCount++;
      if (p.board[row][col] === 2) whiteCount++;
    }
  }
  ok(`黑子: ${blackCount}, 白子: ${whiteCount}`);

  if (blackCount === 0 && p.nextPlayer === 1) {
    warn('黑先但棋盘无黑子');
  }
  if (whiteCount === 0) {
    warn('棋盘无白子，无对手棋可吃');
  }
}

// ==================== 总结 ====================

console.log('\n' + '='.repeat(50));
console.log(`\n📊 验证总结：${problems.length} 道题`);
console.log(`   ❌ 错误: ${totalErrors}`);
console.log(`   ⚠️  警告: ${totalWarnings}`);

if (totalErrors === 0 && totalWarnings === 0) {
  console.log(`\n🎉 所有题目验证通过！\n`);
} else if (totalErrors === 0) {
  console.log(`\n✅ 无错误，但有 ${totalWarnings} 条警告需要人工确认\n`);
} else {
  console.log(`\n🚨 发现 ${totalErrors} 个错误，必须修复！\n`);
  process.exit(1);
}
