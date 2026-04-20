'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import GoBoard from '@/components/go-board';
import { ProblemCard } from '@/components/lesson-card';
import { useGame } from '@/context/game-context';
import { PROBLEMS_DATA, Problem } from '@/lib/types';
import { RotateCcw, Lightbulb, ChevronRight, ChevronLeft, Check, X, Trophy } from 'lucide-react';

export default function PracticePage() {
  const { state, dispatch, showHint, reset } = useGame();
  const { gameState, currentProblem, showExplanation, problemAnswer, highlightPositions } = state;
  const [solvedProblems, setSolvedProblems] = useState<Set<string>>(new Set());

  const handleSelectProblem = (problem: Problem) => {
    dispatch({ type: 'LOAD_PROBLEM', problem });
  };

  const handleNextProblem = () => {
    const currentIndex = PROBLEMS_DATA.findIndex((p) => p.id === currentProblem?.id);
    if (currentIndex < PROBLEMS_DATA.length - 1) {
      handleSelectProblem(PROBLEMS_DATA[currentIndex + 1]);
    } else {
      reset();
    }
  };

  const handlePrevProblem = () => {
    const currentIndex = PROBLEMS_DATA.findIndex((p) => p.id === currentProblem?.id);
    if (currentIndex > 0) {
      handleSelectProblem(PROBLEMS_DATA[currentIndex - 1]);
    }
  };

  const isCorrect = currentProblem && problemAnswer
    ? problemAnswer.x === currentProblem.correctMove.x && problemAnswer.y === currentProblem.correctMove.y
    : false;

  // 标记正确答案（答题后）
  const displayHighlight = showExplanation && !isCorrect && currentProblem
    ? [currentProblem.correctMove]
    : highlightPositions;

  // 如果有选中的题目，显示题目详情
  if (currentProblem) {
    const currentIndex = PROBLEMS_DATA.findIndex((p) => p.id === currentProblem.id);

    return (
      <div className="min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* 顶部导航 */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => reset()}
                className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                返回题目列表
              </button>
              <span className="text-sm text-[var(--color-text-muted)]">
                {currentIndex + 1} / {PROBLEMS_DATA.length}
              </span>
            </div>

            {/* 题目信息 */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className={`
                  px-2 py-1 rounded text-xs font-medium
                  ${currentProblem.difficulty === '入门' ? 'bg-green-100 text-green-700' : ''}
                  ${currentProblem.difficulty === '初级' ? 'bg-blue-100 text-blue-700' : ''}
                  ${currentProblem.difficulty === '中级' ? 'bg-yellow-100 text-yellow-700' : ''}
                  ${currentProblem.difficulty === '高级' ? 'bg-red-100 text-red-700' : ''}
                `}>
                  {currentProblem.difficulty}
                </span>
                <span className="px-2 py-1 rounded text-xs bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]">
                  {currentProblem.category}
                </span>
              </div>
              <h1 className="text-2xl font-serif font-medium text-[var(--color-text-primary)]">
                {currentProblem.title}
              </h1>
              <p className="text-[var(--color-text-secondary)] mt-2">
                {currentProblem.description}
              </p>
            </div>

            {/* 棋盘与反馈 */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* 棋盘 */}
              <Card className="border-[var(--color-wood-medium)]/20">
                <CardContent className="p-6">
                  <GoBoard
                    board={gameState.board}
                    boardSize={gameState.boardSize}
                    lastMove={gameState.lastMove}
                    highlightPositions={displayHighlight}
                    currentPlayer={gameState.currentPlayer}
                    koPoint={gameState.koPoint}
                    interactive={!showExplanation}
                    className="w-full max-w-sm mx-auto"
                    onMove={(pos) => {
                      if (!showExplanation) {
                        dispatch({ type: 'PLAY_MOVE', position: pos });
                      }
                    }}
                  />
                </CardContent>
              </Card>

              {/* 反馈与操作 */}
              <div className="space-y-4">
                {/* 结果反馈 */}
                {showExplanation && (
                  <Card className={`border-2 ${isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        {isCorrect ? (
                          <Check className="w-8 h-8 text-green-600" />
                        ) : (
                          <X className="w-8 h-8 text-red-600" />
                        )}
                        <div>
                          <h3 className={`font-medium text-lg ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                            {isCorrect ? '正确！' : '错误'}
                          </h3>
                          {isCorrect && (
                            <p className="text-sm text-green-600">你已经解决了这道题！</p>
                          )}
                        </div>
                      </div>
                      {currentProblem.explanation && (
                        <p className="text-[var(--color-text-secondary)]">
                          {currentProblem.explanation}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* 操作按钮 */}
                <div className="space-y-3">
                  {!showExplanation && currentProblem.hint && (
                    <Button
                      variant="outline"
                      onClick={showHint}
                      className="w-full gap-2"
                    >
                      <Lightbulb className="w-4 h-4" />
                      显示提示
                    </Button>
                  )}

                  <Button
                    onClick={handleNextProblem}
                    className="w-full gap-2 bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90"
                  >
                    {currentIndex < PROBLEMS_DATA.length - 1 ? (
                      <>
                        下一题
                        <ChevronRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        完成练习
                        <Trophy className="w-4 h-4" />
                      </>
                    )}
                  </Button>

                  {currentIndex > 0 && (
                    <Button
                      variant="outline"
                      onClick={handlePrevProblem}
                      className="w-full gap-2"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      上一题
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    onClick={reset}
                    className="w-full gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    重置棋盘
                  </Button>
                </div>

                {/* 当前玩家提示 */}
                {!showExplanation && (
                  <div className="bg-[var(--color-bg-secondary)] rounded-lg p-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-5 h-5 rounded-full"
                        style={{
                          background:
                            gameState.currentPlayer === 1
                              ? 'radial-gradient(circle at 30% 30%, #4a4a4a, #1a1a1a 60%)'
                              : 'radial-gradient(circle at 30% 30%, #ffffff, #f5f5f0 60%)',
                          boxShadow:
                            gameState.currentPlayer === 1
                              ? '1px 1px 2px rgba(0, 0, 0, 0.4)'
                              : '1px 1px 2px rgba(0, 0, 0, 0.2)',
                        }}
                      />
                      <span className="text-[var(--color-text-secondary)]">
                        轮到 {gameState.currentPlayer === 1 ? '黑棋' : '白棋'} 落子
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 题目列表
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* 页面标题 */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-serif font-medium text-[var(--color-text-primary)] mb-4">
            围棋练习
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            通过实战练习巩固围棋技巧，从吃子到死活逐步提升
          </p>
        </div>

        {/* 统计信息 */}
        <div className="max-w-3xl mx-auto mb-8">
          <Card className="border-[var(--color-wood-medium)]/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[var(--color-accent)]" />
                  <span className="text-[var(--color-text-secondary)]">
                    已完成 {solvedProblems.size} / {PROBLEMS_DATA.length} 题
                  </span>
                </div>
                <span className="text-sm text-[var(--color-text-muted)]">
                  {PROBLEMS_DATA.length > 0
                    ? Math.round((solvedProblems.size / PROBLEMS_DATA.length) * 100)
                    : 0}%
                </span>
              </div>
              {/* 进度条 */}
              <div className="w-full h-2 bg-[var(--color-wood-medium)]/30 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-green-500 rounded-full transition-all duration-300"
                  style={{
                    width: `${PROBLEMS_DATA.length > 0
                      ? (solvedProblems.size / PROBLEMS_DATA.length) * 100
                      : 0}%`
                  }}
                />
              </div>
              {/* 题目圆点 - 自动换行 */}
              <div className="flex flex-wrap gap-[3px]">
                {PROBLEMS_DATA.map((problem) => (
                  <span
                    key={problem.id}
                    className={`
                      w-1.5 h-1.5 rounded-full
                      ${solvedProblems.has(problem.id)
                        ? 'bg-green-500'
                        : 'bg-[var(--color-wood-medium)]'
                      }
                    `}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 题目列表 */}
        <div className="max-w-3xl mx-auto grid gap-4 md:grid-cols-2">
          {PROBLEMS_DATA.map((problem) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              onSelect={handleSelectProblem}
              isActive={false}
            />
          ))}
        </div>

        {/* 底部提示 */}
        <div className="max-w-3xl mx-auto mt-12 text-center">
          <p className="text-sm text-[var(--color-text-muted)]">
            先从 <Link href="/learn" className="text-[var(--color-accent)] hover:underline">教程</Link> 开始学习基础知识
          </p>
        </div>
      </div>
    </div>
  );
}
