'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import GoBoard from '@/components/go-board';
import { LessonCard } from '@/components/lesson-card';
import { LESSONS_DATA, Lesson, LessonContent } from '@/lib/types';
import { ChevronLeft, ChevronRight, Home, BookOpen } from 'lucide-react';

function LearnContent() {
  const searchParams = useSearchParams();
  const selectedLessonId = searchParams.get('lesson');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (selectedLessonId) {
      const lesson = LESSONS_DATA.find((l) => l.id === selectedLessonId);
      setSelectedLesson(lesson || null);
      setCurrentStep(0);
    } else {
      setSelectedLesson(null);
    }
  }, [selectedLessonId]);

  const currentContent = selectedLesson?.content[currentStep];

  if (selectedLesson && currentContent) {
    const hasBoard = currentContent.board;
    const boardSize = currentContent.board?.boardSize || 9;
    const stones = currentContent.board?.stones || [];
    const highlight = currentContent.board?.highlight || [];

    // 构建棋盘
    const board = Array(boardSize)
      .fill(null)
      .map(() => Array(boardSize).fill(0));
    stones.forEach((stone) => {
      board[stone.position.y][stone.position.x] = stone.player;
    });

    return (
      <div className="min-h-screen">
        {/* 顶部导航 */}
        <div className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-wood-medium)]/20">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link
                href="/learn"
                className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                返回课程列表
              </Link>
              <span className="text-sm text-[var(--color-text-muted)]">
                {currentStep + 1} / {selectedLesson.content.length}
              </span>
            </div>
          </div>
        </div>

        {/* 课程内容 */}
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* 课程标题 */}
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-serif font-medium text-[var(--color-text-primary)] mb-2">
                {selectedLesson.title}
              </h1>
              <div className="flex items-center gap-4 text-[var(--color-text-secondary)]">
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  第 {currentStep + 1} 节
                </span>
              </div>
            </div>

            {/* 内容区域 */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* 文字内容 */}
              <div>
                <Card className="border-[var(--color-wood-medium)]/20">
                  <CardContent className="p-6">
                    <h2 className="font-serif text-xl font-medium text-[var(--color-text-primary)] mb-4">
                      {currentContent.title}
                    </h2>
                    <p className="text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-line">
                      {currentContent.text}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* 棋盘演示 */}
              {hasBoard && (
                <div>
                  <Card className="border-[var(--color-wood-medium)]/20">
                    <CardContent className="p-6">
                      <GoBoard
                        board={board}
                        boardSize={boardSize}
                        interactive={false}
                        highlightPositions={highlight}
                        className="w-full max-w-sm mx-auto"
                      />
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>

            {/* 导航按钮 */}
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className="gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                上一节
              </Button>
              <Button
                onClick={() =>
                  setCurrentStep(Math.min(selectedLesson.content.length - 1, currentStep + 1))
                }
                disabled={currentStep === selectedLesson.content.length - 1}
                className="bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90 gap-2"
              >
                下一节
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* 步骤指示器 */}
            <div className="flex justify-center gap-2 mt-6">
              {selectedLesson.content.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`
                    w-2 h-2 rounded-full transition-all
                    ${index === currentStep
                      ? 'bg-[var(--color-accent)] w-6'
                      : 'bg-[var(--color-wood-medium)] hover:bg-[var(--color-wood-dark)]'
                    }
                  `}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 课程列表
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* 页面标题 */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-serif font-medium text-[var(--color-text-primary)] mb-4">
            围棋入门教程
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            从认识棋盘到胜负判定，五节课带你入门围棋
          </p>
        </div>

        {/* 课程列表 */}
        <div className="max-w-3xl mx-auto space-y-4">
          {LESSONS_DATA.map((lesson, index) => (
            <LessonCard key={lesson.id} lesson={lesson} index={index} />
          ))}
        </div>

        {/* 底部提示 */}
        <div className="max-w-3xl mx-auto mt-12 text-center">
          <p className="text-sm text-[var(--color-text-muted)]">
            学完教程后来 <Link href="/practice" className="text-[var(--color-accent)] hover:underline">练习题目</Link> 巩固所学知识吧
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LearnPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[var(--color-text-muted)]">加载中...</div>
      </div>
    }>
      <LearnContent />
    </Suspense>
  );
}
