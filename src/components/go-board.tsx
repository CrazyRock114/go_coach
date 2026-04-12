'use client';

import React, { useMemo, useCallback } from 'react';
import { Position, Board, Player } from '@/lib/types';
import { getStarPoints, isLegalMove } from '@/lib/go-engine';

interface GoBoardProps {
  board: Board;
  boardSize: 9 | 13 | 19;
  onMove?: (position: Position) => void;
  lastMove?: Position | null;
  highlightPositions?: Position[];
  koPoint?: Position | null;
  currentPlayer?: Player;
  interactive?: boolean;
  showCoordinates?: boolean;
  className?: string;
}

export default function GoBoard({
  board,
  boardSize,
  onMove,
  lastMove,
  highlightPositions = [],
  koPoint,
  currentPlayer = 1,
  interactive = true,
  showCoordinates = true,
  className = '',
}: GoBoardProps) {
  const starPoints = useMemo(() => getStarPoints(boardSize), [boardSize]);
  const size = boardSize;

  const isHighlighted = useCallback(
    (pos: Position) => {
      return highlightPositions.some((h) => h.x === pos.x && h.y === pos.y);
    },
    [highlightPositions]
  );

  const handleClick = useCallback(
    (x: number, y: number) => {
      if (!interactive || !onMove) return;
      onMove({ x, y });
    },
    [interactive, onMove]
  );

  // 坐标标签
  const letters = 'ABCDEFGHJKLMNOPQRSTUVWXYZ'.slice(0, size);

  // 交叉点在 inset-8px 容器中的百分比位置
  // 同样用于坐标标签定位，因为标签容器与棋盘同宽/同高
  const getPct = (i: number) => `${(i / (size - 1)) * 100}%`;

  // 坐标标签定位公式（与网格线完全一致）
  // grid 区域 inset = 8px，交叉点 i 的位置 = 8px + (i/(size-1)) * (100% - 16px)
  const gridInset = 8;
  const getCoordLeft = (i: number) =>
    `calc(${gridInset}px + ${getPct(i)} * (100% - ${gridInset * 2}px) / 100%)`;
  const getCoordTop = (i: number) =>
    `calc(${gridInset}px + ${getPct(i)} * (100% - ${gridInset * 2}px) / 100%)`;

  return (
    <div className={`relative select-none ${className}`}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: showCoordinates ? '24px 1fr 24px' : '1fr',
          gridTemplateRows: showCoordinates ? '20px 1fr 16px' : '1fr',
          width: '100%',
          maxWidth: '600px',
        }}
      >
        {/* ===== 顶栏 ===== */}
        {showCoordinates && (
          <>
            {/* 左上角空白 */}
            <div />
            {/* 顶部字母 */}
            <div className="relative">
              {letters.split('').map((letter, i) => (
                <span
                  key={`top-${i}`}
                  className="absolute text-[11px] text-[var(--color-text-muted)] font-mono leading-none"
                  style={{
                    left: getCoordLeft(i),
                    top: '4px',
                    transform: 'translateX(-50%)',
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>
            {/* 右上角空白 */}
            <div />
          </>
        )}

        {/* ===== 中间行 ===== */}
        <>
          {/* 左侧数字 */}
          {showCoordinates && (
            <div className="relative">
              {Array.from({ length: size }, (_, i) => size - i).map((num, i) => (
                <span
                  key={`left-${i}`}
                  className="absolute text-[11px] text-[var(--color-text-muted)] font-mono leading-none text-right"
                  style={{
                    top: getCoordTop(i),
                    right: '4px',
                    transform: 'translateY(-50%)',
                  }}
                >
                  {num}
                </span>
              ))}
            </div>
          )}

          {/* 棋盘主体 */}
          <div
            className="relative bg-[var(--color-board)] rounded shadow-lg overflow-hidden"
            style={{ aspectRatio: '1', width: '100%' }}
          >
            {/* 木纹背景 */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    90deg,
                    transparent,
                    transparent 2px,
                    rgba(139, 115, 85, 0.1) 2px,
                    rgba(139, 115, 85, 0.1) 4px
                  )
                `,
              }}
            />

            {/* 棋盘网格 (inset 8px) */}
            <div className="absolute" style={{ inset: `${gridInset}px` }}>
              {/* 水平线 */}
              {Array.from({ length: size }, (_, i) => (
                <div
                  key={`h-${i}`}
                  className="absolute left-0 right-0 h-[1px] bg-[var(--color-board-lines)]"
                  style={{ top: getPct(i) }}
                />
              ))}

              {/* 垂直线 */}
              {Array.from({ length: size }, (_, i) => (
                <div
                  key={`v-${i}`}
                  className="absolute top-0 bottom-0 w-[1px] bg-[var(--color-board-lines)]"
                  style={{ left: getPct(i) }}
                />
              ))}

              {/* 星位点 */}
              {starPoints.map((point, i) => (
                <div
                  key={`star-${i}`}
                  className="absolute bg-[var(--color-board-lines)] rounded-full"
                  style={{
                    left: getPct(point.x),
                    top: getPct(point.y),
                    width: size === 9 ? '8px' : '6px',
                    height: size === 9 ? '8px' : '6px',
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              ))}
            </div>

            {/* 可点击区域 + 棋子 */}
            {interactive && (
              <div className="absolute" style={{ inset: `${gridInset}px` }}>
                {Array.from({ length: size }, (_, y) =>
                  Array.from({ length: size }, (_, x) => {
                    const pos = { x, y };
                    const cellEmpty = board[y][x] === 0;
                    const isHighlight = isHighlighted(pos);
                    const isLastMove = lastMove?.x === x && lastMove?.y === y;
                    const isKO = koPoint?.x === x && koPoint?.y === y;
                    const canPlace =
                      cellEmpty &&
                      (onMove ? isLegalMove(board, pos, currentPlayer, koPoint ?? null) : true);

                    return (
                      <button
                        key={`cell-${x}-${y}`}
                        onClick={() => handleClick(x, y)}
                        disabled={!canPlace}
                        className={`
                          absolute
                          transition-all duration-150
                          ${canPlace ? 'cursor-pointer' : 'cursor-default'}
                          hover:scale-110
                        `}
                        style={{
                          left: getPct(x),
                          top: getPct(y),
                          width: `${100 / size}%`,
                          height: `${100 / size}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        {/* 预览棋子（悬停时） */}
                        {cellEmpty && canPlace && (
                          <span
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 rounded-full opacity-0 hover:opacity-20 transition-opacity"
                            style={{
                              background:
                                currentPlayer === 1
                                  ? 'var(--color-stone-black)'
                                  : 'var(--color-stone-white)',
                              boxShadow:
                                currentPlayer === 1
                                  ? 'var(--color-stone-black-shadow)'
                                  : 'var(--color-stone-white-shadow)',
                            }}
                          />
                        )}

                        {/* 棋子 */}
                        {board[y][x] !== 0 && (
                          <Stone
                            player={board[y][x] as Player}
                            isLastMove={isLastMove}
                            size={size}
                          />
                        )}

                        {/* 高亮标记 */}
                        {isHighlight && (
                          <span
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full animate-pulse"
                            style={{
                              width: '50%',
                              height: '50%',
                              backgroundColor: 'rgba(198, 93, 59, 0.5)',
                              border: '2px solid var(--color-accent)',
                            }}
                          />
                        )}

                        {/* KO 点标记 */}
                        {isKO && (
                          <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-red-500 opacity-60" />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            )}

            {/* 非交互模式的棋子显示 */}
            {!interactive && (
              <div className="absolute" style={{ inset: `${gridInset}px` }}>
                {Array.from({ length: size }, (_, y) =>
                  Array.from({ length: size }, (_, x) => {
                    if (board[y][x] === 0) return null;
                    const isHighlight = isHighlighted({ x, y });
                    const isLastMove = lastMove?.x === x && lastMove?.y === y;

                    return (
                      <span
                        key={`stone-${x}-${y}`}
                        className="absolute"
                        style={{
                          left: getPct(x),
                          top: getPct(y),
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        <Stone
                          player={board[y][x] as Player}
                          isLastMove={isLastMove}
                          size={size}
                        />
                        {isHighlight && (
                          <span
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full animate-pulse"
                            style={{
                              width: '50%',
                              height: '50%',
                              backgroundColor: 'rgba(198, 93, 59, 0.5)',
                              border: '2px solid var(--color-accent)',
                            }}
                          />
                        )}
                      </span>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {/* 右侧数字 */}
          {showCoordinates && (
            <div className="relative">
              {Array.from({ length: size }, (_, i) => size - i).map((num, i) => (
                <span
                  key={`right-${i}`}
                  className="absolute text-[11px] text-[var(--color-text-muted)] font-mono leading-none text-left"
                  style={{
                    top: getCoordTop(i),
                    left: '4px',
                    transform: 'translateY(-50%)',
                  }}
                >
                  {num}
                </span>
              ))}
            </div>
          )}
        </>

        {/* ===== 底栏 ===== */}
        {showCoordinates && (
          <>
            {/* 左下角空白 */}
            <div />
            {/* 底部字母 */}
            <div className="relative">
              {letters.split('').map((letter, i) => (
                <span
                  key={`bottom-${i}`}
                  className="absolute text-[11px] text-[var(--color-text-muted)] font-mono leading-none"
                  style={{
                    left: getCoordLeft(i),
                    bottom: '2px',
                    transform: 'translateX(-50%)',
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>
            {/* 右下角空白 */}
            <div />
          </>
        )}
      </div>
    </div>
  );
}

// 棋子组件
interface StoneProps {
  player: Player;
  isLastMove?: boolean;
  size?: number;
}

function Stone({ player, isLastMove = false, size = 19 }: StoneProps) {
  const isBlack = player === 1;
  const stoneSize = size === 9 ? '90%' : size === 13 ? '85%' : '80%';

  return (
    <span
      className={`inline-block rounded-full ${isLastMove ? 'ring-2 ring-[var(--color-accent)] ring-offset-1 ring-offset-[var(--color-board)]' : ''}`}
      style={{
        width: stoneSize,
        height: stoneSize,
        background: isBlack
          ? 'radial-gradient(circle at 30% 30%, #4a4a4a, #1a1a1a 60%)'
          : 'radial-gradient(circle at 30% 30%, #ffffff, #f5f5f0 60%)',
        boxShadow: isBlack
          ? '2px 2px 4px rgba(0, 0, 0, 0.4), inset -1px -1px 2px rgba(0, 0, 0, 0.3), inset 1px 1px 2px rgba(255, 255, 255, 0.1)'
          : '2px 2px 4px rgba(0, 0, 0, 0.2), inset -1px -1px 2px rgba(0, 0, 0, 0.1), inset 1px 1px 2px rgba(255, 255, 255, 0.8)',
      }}
    />
  );
}

// 导出棋盘尺寸类型
export type { GoBoardProps };
