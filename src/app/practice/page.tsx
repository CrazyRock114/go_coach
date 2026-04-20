'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import GoBoard from '@/components/go-board';
import { ProblemCard } from '@/components/lesson-card';
import { useGame } from '@/context/game-context';
import { PROBLEMS_DATA, Problem } from '@/lib/types';
import { RotateCcw, Lightbulb, ChevronRight, ChevronLeft, Check, X, Trophy, User, Pencil, LogOut } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';

export default function PracticePage() {
  const { state, dispatch, showHint, reset } = useGame();
  const { gameState, currentProblem, showExplanation, problemAnswer, highlightPositions } = state;

  // 持久化：昵称 + 已完成题目
  const [nickname, setNickname, nicknameLoaded] = useLocalStorage<string>('yijing-nickname', '');
  const [solvedIds, setSolvedIds, solvedLoaded] = useLocalStorage<string[]>('yijing-solved', []);

  const [nicknameInput, setNicknameInput] = useState('');
  const [isEditingNickname, setIsEditingNickname] = useState(false);
  const [solvedProblems, setSolvedProblems] = useState<Set<string>>(new Set());

  // 从 localStorage 恢复已完成的题目
  useEffect(() => {
    if (solvedLoaded) {
      setSolvedProblems(new Set(solvedIds));
    }
  }, [solvedLoaded, solvedIds]);

  // 同步 nicknameInput
  useEffect(() => {
    if (nicknameLoaded) {
      setNicknameInput(nickname);
      if (!nickname) {
        setIsEditingNickname(true);
      }
    }
  }, [nicknameLoaded, nickname]);

  // 标记完成题目
  const markSolved = useCallback((problemId: string) => {
    setSolvedProblems((prev) => {
      if (prev.has(problemId)) return prev;
      const next = new Set(prev);
      next.add(problemId);
      setSolvedIds(Array.from(next));
      return next;
    });
  }, [setSolvedIds]);

  // 昵称确认
  const handleNicknameConfirm = () => {
    const trimmed = nicknameInput.trim();
    if (trimmed) {
      setNickname(trimmed);
      setIsEditingNickname(false);
    }
  };

  // 退出（清除昵称和进度）
  const handleLogout = () => {
    setNickname('');
    setNicknameInput('');
    setSolvedIds([]);
    setSolvedProblems(new Set());
    setIsEditingNickname(true);
  };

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

  // 答对时自动记录
  useEffect(() => {
    if (showExplanation && isCorrect && currentProblem) {
      markSolved(currentProblem.id);
    }
  }, [showExplanation, isCorrect, currentProblem, markSolved]);

  // 标记正确答案（答题后）
  const displayHighlight = showExplanation && !isCorrect && currentProblem
    ? [currentProblem.correctMove]
    : highlightPositions;

  // 加载中
  if (!nicknameLoaded || !solvedLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[var(--color-text-muted)]">加载中...</div>
      </div>
    );
  }

  // 昵称输入界面（首次使用）
  if (!nickname || isEditingNickname) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <Card className="border-[var(--color-wood-medium)]/20">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <div className="w-16 h-16 rounded-full bg-[var(--color-wood-light)]/30 flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-[var(--color-accent)]" />
                </div>
                <h2 className="text-2xl font-serif font-medium text-[var(--color-text-primary)] mb-2">
                  欢迎来到奕境
                </h2>
                <p className="text-[var(--color-text-secondary)] text-sm">
                  输入你的昵称，开始围棋练习之旅
                </p>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  value={nicknameInput}
                  onChange={(e) => setNicknameInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleNicknameConfirm()}
                  placeholder="请输入昵称"
                  maxLength={12}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--color-wood-medium)]/30 bg-transparent text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 text-center text-lg"
                  autoFocus
                />
                <Button
                  onClick={handleNicknameConfirm}
                  disabled={!nicknameInput.trim()}
                  className="w-full bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90 text-white py-3"
                >
                  开始练习
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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
              <div className="flex items-center gap-3">
                <span className="text-sm text-[var(--color-text-muted)]">
                  {currentIndex + 1} / {PROBLEMS_DATA.length}
                </span>
                {solvedProblems.has(currentProblem.id) && (
                  <span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                    <Check className="w-3 h-3" />
                    已完成
                  </span>
                )}
              </div>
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
  const solvedCount = solvedProblems.size;
  const totalCount = PROBLEMS_DATA.length;
  const progressPercent = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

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

        {/* 用户信息 + 统计信息 */}
        <div className="max-w-3xl mx-auto mb-8 space-y-4">
          {/* 用户信息栏 */}
          <Card className="border-[var(--color-wood-medium)]/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-wood-light)]/40 flex items-center justify-center">
                    <User className="w-5 h-5 text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--color-text-primary)]">{nickname}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">棋手</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setNicknameInput(nickname);
                      setIsEditingNickname(true);
                    }}
                    className="gap-1 text-[var(--color-text-muted)] hover:text-[var(--color-accent)]"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    修改昵称
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="gap-1 text-[var(--color-text-muted)] hover:text-red-500"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    退出
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 统计信息 */}
          <Card className="border-[var(--color-wood-medium)]/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[var(--color-accent)]" />
                  <span className="text-[var(--color-text-secondary)]">
                    已完成 {solvedCount} / {totalCount} 题
                  </span>
                </div>
                <span className="text-sm font-medium text-[var(--color-accent)]">
                  {progressPercent}%
                </span>
              </div>
              {/* 进度条 */}
              <div className="w-full h-2.5 bg-[var(--color-wood-medium)]/30 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              {/* 题目圆点 - 自动换行 */}
              <div className="flex flex-wrap gap-[3px]">
                {PROBLEMS_DATA.map((problem) => (
                  <button
                    key={problem.id}
                    onClick={() => handleSelectProblem(problem)}
                    className={`
                      w-2 h-2 rounded-full transition-colors hover:ring-1 hover:ring-[var(--color-accent)]/50
                      ${solvedProblems.has(problem.id)
                        ? 'bg-green-500'
                        : 'bg-[var(--color-wood-medium)] hover:bg-[var(--color-wood-medium)]/70'
                      }
                    `}
                    title={`${problem.title}${solvedProblems.has(problem.id) ? ' (已完成)' : ''}`}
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
              isSolved={solvedProblems.has(problem.id)}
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
