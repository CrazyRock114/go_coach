'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useGame } from '@/context/game-context';
import { Position } from '@/lib/types';
import { positionToCoordinate, countScore } from '@/lib/go-engine';
import { 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Trash2, 
  Lightbulb, 
  Check, 
  X,
  Flag,
  SkipForward,
  Trophy,
  Brain
} from 'lucide-react';

interface ControlPanelProps {
  className?: string;
}

export default function ControlPanel({ className = '' }: ControlPanelProps) {
  const { state, pass, resign, undoMove, reset, setBoardSize, setAIPlayer, setAIDifficulty } = useGame();
  const { gameState, mode, aiPlayer, aiDifficulty, isAIThinking, currentProblem, showExplanation, problemAnswer, gameResult } = state;
  const [showResignConfirm, setShowResignConfirm] = useState(false);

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

  const handleDifficultyChange = (diff: 'easy' | 'medium' | 'hard') => {
    setAIDifficulty(diff);
  };

  const handleResign = () => {
    if (showResignConfirm) {
      resign();
      setShowResignConfirm(false);
    } else {
      setShowResignConfirm(true);
      setTimeout(() => setShowResignConfirm(false), 3000);
    }
  };

  const handlePass = () => {
    pass();
  };

  const isProblemMode = mode === 'problem';
  const isAIMode = mode === 'ai';
  const isGameOver = gameState.isOver || gameResult !== null;
  const isCorrect = currentProblem && problemAnswer
    ? problemAnswer.x === currentProblem.correctMove.x && problemAnswer.y === currentProblem.correctMove.y
    : false;

  // 对局中统计棋子与提子数；终局时使用中国规则计分
  const blackStones = gameState.board.flat().filter((c: number) => c === 1).length;
  const whiteStones = gameState.board.flat().filter((c: number) => c === 2).length;
  const blackCaptures = gameState.history.reduce((sum: number, m) => m.player === 1 ? sum + m.capturedStones.length : sum, 0);
  const whiteCaptures = gameState.history.reduce((sum: number, m) => m.player === 2 ? sum + m.capturedStones.length : sum, 0);
  const finalScore = isGameOver ? countScore(gameState.board) : null;

  // 胜负结果文本
  const getResultText = () => {
    if (!gameResult) return '';
    
    let winnerText: string;
    if (gameResult.reason === 'resign') {
      // 投降：winner 是投降方的对手
      winnerText = gameResult.winner === 1 ? '黑棋' : '白棋';
    } else {
      // 数子：根据 margin 判断
      if (gameResult.margin > 0) {
        winnerText = '黑棋';
      } else if (gameResult.margin < 0) {
        winnerText = '白棋';
      } else {
        return '和棋';
      }
    }
    
    const reason = gameResult.reason === 'resign' ? '投降' : 
                   gameResult.reason === 'two_passes' ? '双方连续PASS' : '数子';
    return `${winnerText}胜 (${reason})`;
  };

  return (
    <div className={`bg-[var(--color-bg-secondary)] rounded-lg p-4 ${className}`}>
      {/* 游戏结果展示 */}
      {gameResult && (
        <div className="mb-4 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg border border-amber-200">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="w-6 h-6 text-amber-600" />
            <span className="font-serif text-lg font-medium text-amber-800">
              对局结束
            </span>
          </div>
          <div className="text-2xl font-bold text-amber-900 mb-2">
            {getResultText()}
          </div>
          <div className="text-sm text-amber-700">
            <div>黑棋: {gameResult.blackScore.toFixed(1)} 目</div>
            <div>白棋: {gameResult.whiteScore.toFixed(1)} 目</div>
            <div className="mt-1 font-medium">
              {gameResult.margin > 0 ? `${gameResult.winner === 1 ? '黑' : '白'}胜 ${gameResult.margin.toFixed(1)} 目` : 
               gameResult.margin < 0 ? `${gameResult.winner === 1 ? '黑' : '白'}胜 ${Math.abs(gameResult.margin).toFixed(1)} 目` : '和棋'}
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={reset}
            className="mt-3 w-full border-amber-300 text-amber-700 hover:bg-amber-100"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            开始新对局
          </Button>
        </div>
      )}

      {/* 当前状态 */}
      {!gameResult && (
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
              <span className="ml-2 text-sm text-[var(--color-text-muted)] animate-pulse flex items-center gap-1">
                <Brain className="w-4 h-4" />
                思考中...
              </span>
            )}
          </div>
        </div>
      )}

      {/* 对局中：棋子与提子统计 */}
      {!isGameOver && !gameResult && (
        <div className="mb-4 p-3 bg-white/50 rounded-lg">
          <div className="text-sm text-[var(--color-text-secondary)] mb-2">对局信息</div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-[var(--color-text-secondary)]">
              黑子: {blackStones}　提子: {blackCaptures}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[var(--color-text-secondary)]">
              白子: {whiteStones}　提子: {whiteCaptures}
            </span>
          </div>
          <div className="text-xs text-center mt-2 text-[var(--color-text-muted)]">
            终局后显示中国规则计分
          </div>
        </div>
      )}

      {/* 终局得分 */}
      {isGameOver && finalScore && (
        <div className="mb-4 p-3 bg-amber-50/80 rounded-lg border border-amber-200">
          <div className="text-sm text-[var(--color-text-secondary)] mb-1">终局得分（中国规则）</div>
          <div className="text-xs text-[var(--color-text-muted)] mb-2">子+地，白贴6.5目</div>
          <div className="flex justify-between text-sm">
            <span className={finalScore.black >= finalScore.white ? 'text-green-600 font-medium' : 'text-[var(--color-text-secondary)]'}>
              黑: {finalScore.black.toFixed(1)}
            </span>
            <span className={finalScore.white >= finalScore.black ? 'text-green-600 font-medium' : 'text-[var(--color-text-secondary)]'}>
              白: {finalScore.white.toFixed(1)}
            </span>
          </div>
          <div className="text-xs text-center mt-1 text-[var(--color-text-muted)]">
            {finalScore.black > finalScore.white ? '黑胜' : finalScore.white > finalScore.black ? '白胜' : '和棋'}
          </div>
        </div>
      )}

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
      {!isProblemMode && !gameResult && (
        <div className="mb-4">
          <div className="text-sm text-[var(--color-text-secondary)] mb-2">棋盘大小</div>
          <div className="flex gap-2">
            {([9, 13, 19] as const).map((size) => (
              <Button
                key={size}
                variant={gameState.boardSize === size ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleSizeChange(size)}
                disabled={isAIMode && gameState.history.length > 0}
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

      {/* AI 对弈开关和难度 */}
      {!isProblemMode && !gameResult && (
        <div className="mb-4 p-3 bg-amber-50/60 rounded-lg border border-amber-200">
          <div className="flex items-center gap-3 mb-3">
            <Switch
              id="ai-mode"
              checked={!!aiPlayer}
              onCheckedChange={handleAIModeToggle}
            />
            <Label htmlFor="ai-mode" className="cursor-pointer font-medium">
              AI 对弈
            </Label>
          </div>
          
          {/* AI 难度选择 */}
          {aiPlayer && (
            <div className="pl-8">
              <div className="text-xs text-[var(--color-text-muted)] mb-2">AI 难度</div>
              <div className="flex gap-1">
                {(['easy', 'medium', 'hard'] as const).map((diff) => (
                  <Button
                    key={diff}
                    variant={aiDifficulty === diff ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleDifficultyChange(diff)}
                    className={`flex-1 text-xs ${
                      aiDifficulty === diff ? 'bg-[var(--color-accent)]' : ''
                    }`}
                  >
                    {diff === 'easy' ? '简单' : diff === 'medium' ? '中等' : '困难'}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* AI 未开启时的提示 */}
          {!aiPlayer && (
            <div className="pl-8 text-xs text-[var(--color-text-muted)]">
              开启后，执白方由 AI 扮演
            </div>
          )}
        </div>
      )}

      {/* 提示按钮 */}
      {isProblemMode && currentProblem?.hint && !showExplanation && (
        <div className="mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              // 触发 hint 显示
              const hintEl = document.getElementById('hint-text');
              if (hintEl) hintEl.style.display = 'block';
            }}
            className="w-full gap-2"
          >
            <Lightbulb className="w-4 h-4" />
            显示提示
          </Button>
          <p id="hint-text" className="mt-2 text-xs text-[var(--color-text-muted)] hidden">
            {currentProblem.hint}
          </p>
        </div>
      )}

      {/* PASS 和投降按钮 */}
      {!isProblemMode && !gameResult && (
        <div className="mb-4">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePass}
              disabled={isAIThinking || (aiPlayer === gameState.currentPlayer)}
              className="flex-1 gap-1 text-blue-600 border-blue-200 hover:bg-blue-50"
            >
              <SkipForward className="w-4 h-4" />
              停一手
            </Button>
            <Button
              variant={showResignConfirm ? 'destructive' : 'outline'}
              size="sm"
              onClick={handleResign}
              disabled={isAIThinking || gameState.history.length < 5}
              className={`flex-1 gap-1 ${
                showResignConfirm ? '' : 'text-red-600 border-red-200 hover:bg-red-50'
              }`}
            >
              <Flag className="w-4 h-4" />
              {showResignConfirm ? '确认投降' : '投降'}
            </Button>
          </div>
          {showResignConfirm && (
            <p className="mt-2 text-xs text-red-500 text-center">
              点击确认投降，再次点击取消
            </p>
          )}
        </div>
      )}

      {/* 操作按钮 */}
      {!isProblemMode && !gameResult && (
        <div className="flex gap-2 mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={undoMove}
            disabled={gameState.history.length === 0 || isAIThinking}
            className="flex-1 gap-1"
          >
            <RotateCcw className="w-4 h-4" />
            悔棋
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={reset}
            disabled={isAIThinking}
            className="flex-1 gap-1"
          >
            <Trash2 className="w-4 h-4" />
            清空
          </Button>
        </div>
      )}

      {/* 落子统计 */}
      <div className="mb-2">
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

      {/* 最后落子提示 */}
      {gameState.lastMove && gameState.lastMove.x >= 0 && (
        <div className="mt-2 text-xs text-[var(--color-text-muted)]">
          最后落子: {positionToCoordinate(gameState.lastMove, gameState.boardSize)}
        </div>
      )}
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
      <div className={`p-4 text-center text-[var(--color-text-muted)] text-sm ${className}`}>
        暂无落子记录
      </div>
    );
  }

  return (
    <div className={`overflow-y-auto ${className}`} style={{ maxHeight }}>
      <div className="space-y-1">
        {history.map((move, index) => {
          const coord = move.position.x >= 0 
            ? positionToCoordinate(move.position, gameState.boardSize)
            : 'PASS';
          
          return (
            <div
              key={index}
              className={`flex items-center justify-between px-2 py-1 rounded text-sm ${
                index === history.length - 1 ? 'bg-[var(--color-accent)]/10' : ''
              }`}
            >
              <span className="text-[var(--color-text-muted)]">{index + 1}.</span>
              <span
                className="w-4 h-4 rounded-full"
                style={{
                  background:
                    move.player === 1
                      ? 'radial-gradient(circle at 30% 30%, #4a4a4a, #1a1a1a 60%)'
                      : 'radial-gradient(circle at 30% 30%, #ffffff, #f5f5f0 60%)',
                }}
              />
              <span className="font-mono text-[var(--color-text-primary)]">{coord}</span>
              {move.capturedStones.length > 0 && (
                <Badge variant="destructive" className="text-xs py-0">
                  吃{move.capturedStones.length}子
                </Badge>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
