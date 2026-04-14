'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import GoBoard from '@/components/go-board';
import ControlPanel from '@/components/control-panel';
import { useGame } from '@/context/game-context';
import { BookOpen, Brain, Gamepad2, ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  const { state, playMove, dispatch } = useGame();

  // 首页默认开启 AI 对弈
  useEffect(() => {
    dispatch({ type: 'SET_AI_PLAYER', player: 2 });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[var(--color-wood-light)] blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 rounded-full bg-[var(--color-accent)] blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-[var(--color-text-primary)] mb-6 animate-fade-in">
              奕境
            </h1>
            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-4 font-serif animate-fade-in" style={{ animationDelay: '100ms' }}>
              在方寸之间，悟人生之道
            </p>
            <p className="text-base text-[var(--color-text-muted)] mb-8 max-w-xl mx-auto animate-fade-in" style={{ animationDelay: '200ms' }}>
              沉浸式的围棋学习平台，将古老的围棋智慧与现代交互设计融合。在宁静中品味棋道，从入门到进阶的完整学习路径。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '300ms' }}>
              <Link href="/learn">
                <Button size="lg" className="bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90 gap-2">
                  <BookOpen className="w-5 h-5" />
                  开始学习
                </Button>
              </Link>
              <Link href="/practice">
                <Button size="lg" variant="outline" className="gap-2 border-[var(--color-wood-dark)] text-[var(--color-wood-dark)] hover:bg-[var(--color-wood-light)]">
                  <Brain className="w-5 h-5" />
                  练习题目
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 功能展示区 */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {/* 功能卡片 1 */}
          <Card className="group border-[var(--color-wood-medium)]/20 hover:border-[var(--color-accent)]/50 transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-full bg-[var(--color-wood-light)] flex items-center justify-center mb-4 group-hover:bg-[var(--color-accent)] transition-colors">
                <BookOpen className="w-6 h-6 text-[var(--color-wood-dark)] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[var(--color-text-primary)] mb-2">
                系统教程
              </h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                从认识棋盘到胜负判定，循序渐进的五课入门教程，配有交互式棋盘演示。
              </p>
              <Link href="/learn" className="inline-flex items-center text-[var(--color-accent)] hover:gap-2 gap-1 transition-all">
                查看教程 <ArrowRight className="w-4 h-4" />
              </Link>
            </CardContent>
          </Card>

          {/* 功能卡片 2 */}
          <Card className="group border-[var(--color-wood-medium)]/20 hover:border-[var(--color-accent)]/50 transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-full bg-[var(--color-wood-light)] flex items-center justify-center mb-4 group-hover:bg-[var(--color-accent)] transition-colors">
                <Brain className="w-6 h-6 text-[var(--color-wood-dark)] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[var(--color-text-primary)] mb-2">
                练习题目
              </h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                精心设计的吃子与死活练习题，从入门到中级，附带提示与解析。
              </p>
              <Link href="/practice" className="inline-flex items-center text-[var(--color-accent)] hover:gap-2 gap-1 transition-all">
                开始练习 <ArrowRight className="w-4 h-4" />
              </Link>
            </CardContent>
          </Card>

          {/* 功能卡片 3 */}
          <Card className="group border-[var(--color-wood-medium)]/20 hover:border-[var(--color-accent)]/50 transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-full bg-[var(--color-wood-light)] flex items-center justify-center mb-4 group-hover:bg-[var(--color-accent)] transition-colors">
                <Gamepad2 className="w-6 h-6 text-[var(--color-wood-dark)] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[var(--color-text-primary)] mb-2">
                AI 对弈
              </h3>
              <p className="text-[var(--color-text-secondary)] mb-4">
                与 AI 进行对弈练习，检验你的棋艺。支持 9 路、13 路、19 路棋盘。
              </p>
              <Button
                variant="link"
                className="p-0 text-[var(--color-accent)] hover:gap-2 gap-1 transition-all"
                onClick={() => {
                  document.getElementById('demo-board')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                体验对弈 <ArrowRight className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 交互式演示区 */}
      <section id="demo-board" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-serif font-medium text-[var(--color-text-primary)] mb-4">
            亲身体验
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            黑棋先行，AI 执白自动应棋。控制面板中可调节 AI 难度。
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-[var(--color-wood-medium)]/20">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* 棋盘 */}
                <div className="flex-1 flex justify-center">
                  <GoBoard
                    board={state.gameState.board}
                    boardSize={state.gameState.boardSize}
                    onMove={playMove}
                    lastMove={state.gameState.lastMove}
                    koPoint={state.gameState.koPoint}
                    currentPlayer={state.gameState.currentPlayer}
                    highlightPositions={state.highlightPositions}
                    className="w-full max-w-md"
                  />
                </div>

                {/* 控制面板 */}
                <div className="lg:w-64">
                  <ControlPanel />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 特色说明 */}
      <section className="bg-[var(--color-bg-secondary)] py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-6 h-6 text-[var(--color-accent)]" />
                  <h3 className="font-serif text-lg font-medium text-[var(--color-text-primary)]">
                    优雅的界面设计
                  </h3>
                </div>
                <p className="text-[var(--color-text-secondary)]">
                  以日式枯山水为灵感，大量留白与细腻纹理营造禅意氛围。每一处细节都经过精心打磨。
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Gamepad2 className="w-6 h-6 text-[var(--color-accent)]" />
                  <h3 className="font-serif text-lg font-medium text-[var(--color-text-primary)]">
                    流畅的交互体验
                  </h3>
                </div>
                <p className="text-[var(--color-text-secondary)]">
                  落子动画、实时反馈、悔棋功能...每一个交互都追求流畅自然，让学习成为一种享受。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
