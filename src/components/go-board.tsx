'use client';

import React, { useMemo, useCallback } from 'react';
import { Position, Board, Player } from '@/lib/types';
import { getStarPoints, isLegalMove, isEmpty } from '@/lib/go-engine';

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

  return (
    <div className={`relative ${className}`}>
      {/* 坐标标签 - 顶部 */}
      {showCoordinates && (
        <div
          className="absolute top-0 left-0 right-0 flex"
          style={{ marginLeft: '28px', marginRight: '28px' }}
        >
          {letters.split('').map((letter, i) => (
            <div
              key={`top-${i}`}
              className="flex-1 text-center text-xs text-[var(--color-text-muted)] font-mono"
            >
              {letter}
            </div>
          ))}
        </div>
      )}

      {/* 棋盘主体 */}
      <div className="flex pt-6">
        {/* 左侧坐标 */}
        {showCoordinates && (
          <div className="flex flex-col justify-around mr-2" style={{ height: '100%' }}>
            {Array.from({ length: size }, (_, i) => size - i).map((num, i) => (
              <div
                key={`left-${i}`}
                className="text-xs text-[var(--color-text-muted)] font-mono text-right w-5"
              >
                {num}
              </div>
            ))}
          </div>
        )}

        {/* 棋盘网格 */}
        <div
          className="relative bg-[var(--color-board)] rounded shadow-lg overflow-hidden"
          style={{
            aspectRatio: '1',
            width: '100%',
            maxWidth: '600px',
          }}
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

          {/* 棋盘网格 */}
          <div className="absolute inset-2">
            {/* 水平线 */}
            {Array.from({ length: size }, (_, i) => (
              <div
                key={`h-${i}`}
                className="absolute left-0 right-0 h-[1px] bg-[var(--color-board-lines)]"
                style={{
                  top: `${(i / (size - 1)) * 100}%`,
                }}
              />
            ))}

            {/* 垂直线 */}
            {Array.from({ length: size }, (_, i) => (
              <div
                key={`v-${i}`}
                className="absolute top-0 bottom-0 w-[1px] bg-[var(--color-board-lines)]"
                style={{
                  left: `${(i / (size - 1)) * 100}%`,
                }}
              />
            ))}

            {/* 星位点 */}
            {starPoints.map((point, i) => (
              <div
                key={`star-${i}`}
                className="absolute bg-[var(--color-board-lines)] rounded-full transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${(point.x / (size - 1)) * 100}%`,
                  top: `${(point.y / (size - 1)) * 100}%`,
                  width: size === 9 ? '8px' : '6px',
                  height: size === 9 ? '8px' : '6px',
                }}
              />
            ))}
          </div>

          {/* 可点击区域 */}
          {interactive && (
            <div className="absolute inset-2">
              {Array.from({ length: size }, (_, y) =>
                Array.from({ length: size }, (_, x) => {
                  const pos = { x, y };
                  const isEmpty = board[y][x] === 0;
                  const isHighlight = isHighlighted(pos);
                  const isLastMove = lastMove?.x === x && lastMove?.y === y;
                  const isKO = koPoint?.x === x && koPoint?.y === y;
                  const canPlace =
                    isEmpty &&
                    (onMove ? isLegalMove(board, pos, currentPlayer, koPoint ?? null) : true);

                  return (
                    <button
                      key={`cell-${x}-${y}`}
                      onClick={() => handleClick(x, y)}
                      disabled={!canPlace}
                      className={`
                        absolute transform -translate-x-1/2 -translate-y-1/2
                        transition-all duration-150
                        ${canPlace ? 'cursor-pointer' : 'cursor-default'}
                        hover:scale-110
                      `}
                      style={{
                        left: `${(x / (size - 1)) * 100}%`,
                        top: `${(y / (size - 1)) * 100}%`,
                        width: `${100 / size}%`,
                        height: `${100 / size}%`,
                      }}
                    >
                      {/* 预览棋子（悬停时） */}
                      {isEmpty && canPlace && (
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
                        <span
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-red-500 opacity-60"
                        />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          )}

          {/* 非交互模式的棋子显示 */}
          {!interactive && (
            <div className="absolute inset-2">
              {Array.from({ length: size }, (_, y) =>
                Array.from({ length: size }, (_, x) => {
                  if (board[y][x] === 0) return null;
                  const isHighlight = isHighlighted({ x, y });
                  const isLastMove = lastMove?.x === x && lastMove?.y === y;

                  return (
                    <span
                      key={`stone-${x}-${y}`}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: `${(x / (size - 1)) * 100}%`,
                        top: `${(y / (size - 1)) * 100}%`,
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

        {/* 右侧坐标 */}
        {showCoordinates && (
          <div className="flex flex-col justify-around ml-2" style={{ height: '100%' }}>
            {Array.from({ length: size }, (_, i) => size - i).map((num, i) => (
              <div
                key={`right-${i}`}
                className="text-xs text-[var(--color-text-muted)] font-mono text-left w-5"
              >
                {num}
              </div>
            ))}
          </div>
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
