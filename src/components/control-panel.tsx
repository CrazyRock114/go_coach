'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useGame } from '@/context/game-context';
import { Position } from '@/lib/types';
import { positionToCoordinate } from '@/lib/go-engine';
import { RotateCcw, ChevronLeft, ChevronRight, Trash2, Lightbulb, Check, X } from 'lucide-react';

interface ControlPanelProps {
  className?: string;
}

export default function ControlPanel({ className = '' }: ControlPanelProps) {
  const { state, dispatch, undoMove, reset, setBoardSize, setAIPlayer, showHint } = useGame();
  const { gameState, mode, aiPlayer, isAIThinking, currentProblem, showExplanation, problemAnswer } = state;

  const handleSizeChange = (size: 9 | 13 | 19) => {
    setBoardSize(size);
  };

  const handleAIModeToggle = (enabled: boolean) => {
    if (enabled) {
      setAIPlayer(2); // AI 执白
    } else {
      setAIPlayer(null);
    }
  };

  const isProblemMode = mode === 'problem';
  const isCorrect = currentProblem && problemAnswer
    ? problemAnswer.x === currentProblem.correctMove.x && problemAnswer.y === currentProblem.correctMove.y
    : false;

  return (
    <div className={`bg-[var(--color-bg-secondary)] rounded-lg p-4 ${className}`}>
      {/* 当前状态 */}
      <div className="mb-4">
        <div className="text-sm text-[var(--color-text-secondary)] mb-2">当前回合</div>
        <div className="flex items-center gap-2">
          <span
            className="w-6 h-6 rounded-full"
            style={{
              background:
                gameState.currentPlayer === 1
                  ? 'radial-gradient(circle at 30% 30%, #4a4a4a, #1a1a1a 60%)'
                  : 'radial-gradient(circle at 30% 30%, #ffffff, #f5f5f0 60%)',
              boxShadow: gameState.currentPlayer === 1
                ? '1px 1px 2px rgba(0, 0, 0, 0.4)'
                : '1px 1px 2px rgba(0, 0, 0, 0.2)',
            }}
          />
          <span className="font-medium text-[var(--color-text-primary)]">
            {gameState.currentPlayer === 1 ? '黑棋' : '白棋'}
            {aiPlayer && gameState.currentPlayer === aiPlayer && (
              <span className="ml-2 text-sm text-[var(--color-text-muted)]">(AI)</span>
            )}
          </span>
          {isAIThinking && (
            <span className="ml-2 text-sm text-[var(--color-text-muted)] animate-pulse">
              思考中...
            </span>
          )}
        </div>
      </div>

      {/* 题目反馈 */}
      {isProblemMode && showExplanation && (
        <div className={`mb-4 p-3 rounded-lg ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
          <div className="flex items-center gap-2 mb-1">
            {isCorrect ? (
              <Check className="w-5 h-5 text-green-600" />
            ) : (
              <X className="w-5 h-5 text-red-600" />
            )}
            <span className={`font-medium ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
              {isCorrect ? '正确！' : '错误'}
            </span>
          </div>
          {currentProblem?.explanation && (
            <p className="text-sm text-[var(--color-text-secondary)]">
              {currentProblem.explanation}
            </p>
          )}
        </div>
      )}

      {/* 棋盘尺寸选择 */}
      {!isProblemMode && (
        <div className="mb-4">
          <div className="text-sm text-[var(--color-text-secondary)] mb-2">棋盘大小</div>
          <div className="flex gap-2">
            {([9, 13, 19] as const).map((size) => (
              <Button
                key={size}
                variant={gameState.boardSize === size ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleSizeChange(size)}
                className={
                  gameState.boardSize === size
                    ? 'bg-[var(--color-wood-dark)] hover:bg-[var(--color-wood-dark)]'
                    : ''
                }
              >
                {size}路
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* AI 对弈开关 */}
      {!isProblemMode && (
        <div className="mb-4">
          <div className="flex items-center gap-3">
            <Switch
              id="ai-mode"
              checked={!!aiPlayer}
              onCheckedChange={handleAIModeToggle}
            />
            <Label htmlFor="ai-mode" className="cursor-pointer">
              AI 对弈 (白棋)
            </Label>
          </div>
        </div>
      )}

      {/* 提示按钮 */}
      {isProblemMode && currentProblem?.hint && !showExplanation && (
        <div className="mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={showHint}
            className="w-full gap-2"
          >
            <Lightbulb className="w-4 h-4" />
            显示提示
          </Button>
          <p className="mt-2 text-xs text-[var(--color-text-muted)]">
            {currentProblem.hint}
          </p>
        </div>
      )}

      {/* 操作按钮 */}
      {!isProblemMode && (
        <div className="flex gap-2 mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={undoMove}
            disabled={gameState.history.length === 0}
            className="flex-1 gap-1"
          >
            <RotateCcw className="w-4 h-4" />
            悔棋
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={reset}
            className="flex-1 gap-1"
          >
            <Trash2 className="w-4 h-4" />
            清空
          </Button>
        </div>
      )}

      {/* 落子统计 */}
      <div className="mb-4">
        <div className="text-sm text-[var(--color-text-secondary)] mb-2">落子统计</div>
        <div className="flex justify-between text-sm">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-gray-900" />
            黑: {gameState.history.filter((m) => m.player === 1).length}
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-gray-100 border border-gray-300" />
            白: {gameState.history.filter((m) => m.player === 2).length}
          </span>
        </div>
      </div>
    </div>
  );
}

// 落子记录组件
interface MoveHistoryProps {
  maxHeight?: string;
  className?: string;
}

export function MoveHistory({ maxHeight = '300px', className = '' }: MoveHistoryProps) {
  const { state } = useGame();
  const { gameState } = state;
  const history = gameState.history;

  if (history.length === 0) {
    return (
      <div className={`p-4 text-center text-[var(--color-text-muted)] ${className}`}>
        <p className="text-sm">暂无落子记录</p>
        <p className="text-xs mt-1">开始你的第一手棋吧</p>
      </div>
    );
  }

  // 分成两列显示
  const leftColumn = history.filter((_, i) => i % 2 === 0);
  const rightColumn = history.filter((_, i) => i % 2 === 1);

  return (
    <div className={`bg-[var(--color-bg-secondary)] rounded-lg p-4 ${className}`}>
      <div className="text-sm text-[var(--color-text-secondary)] mb-2">落子记录</div>
      <div
        className="overflow-y-auto"
        style={{ maxHeight }}
      >
        <div className="flex gap-4">
          {/* 黑棋 */}
          <div className="flex-1">
            <div className="text-xs text-[var(--color-text-muted)] mb-1 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-gray-900" />
              黑棋
            </div>
            {leftColumn.map((move, i) => (
              <div
                key={i}
                className={`
                  text-sm py-1 px-2 rounded
                  ${gameState.lastMove?.x === move.position.x && gameState.lastMove?.y === move.position.y
                    ? 'bg-[var(--color-highlight)]'
                    : ''}
                `}
              >
                {i * 2 + 1}. {positionToCoordinate(move.position, gameState.boardSize)}
                {move.capturedStones.length > 0 && (
                  <span className="ml-1 text-xs text-[var(--color-error)]">
                    提{move.capturedStones.length}子
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* 白棋 */}
          <div className="flex-1">
            <div className="text-xs text-[var(--color-text-muted)] mb-1 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-gray-100 border border-gray-300" />
              白棋
            </div>
            {rightColumn.map((move, i) => (
              <div
                key={i}
                className={`
                  text-sm py-1 px-2 rounded
                  ${gameState.lastMove?.x === move.position.x && gameState.lastMove?.y === move.position.y
                    ? 'bg-[var(--color-highlight)]'
                    : ''}
                `}
              >
                {i * 2 + 2}. {positionToCoordinate(move.position, gameState.boardSize)}
                {move.capturedStones.length > 0 && (
                  <span className="ml-1 text-xs text-[var(--color-error)]">
                    提{move.capturedStones.length}子
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
