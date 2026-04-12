'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import GoBoard from '@/components/go-board';
import {
  LevelCard,
  CourseLessonItem,
  LessonObjectivesCard,
  SectionTypeIcon,
  SectionTypeTitle,
} from '@/components/lesson-card';
import {
  COURSE_LEVELS,
  getLessonsByLevel,
  getNextLesson,
  getPreviousLesson,
} from '@/lib/lessons';
import { CourseLesson, LearningLevel, LessonSection, BoardExample } from '@/lib/types';
import {
  ChevronLeft,
  ChevronRight,
  Home,
  BookOpen,
  Trophy,
  Clock,
  Star,
  ArrowLeft,
  CheckCircle,
  Lightbulb,
} from 'lucide-react';

// 视图类型
type ViewType = 'levels' | 'level-detail' | 'lesson';

// 课程阶段详情页
function LevelDetailView({
  level,
  onBack,
  onSelectLesson,
}: {
  level: LearningLevel;
  onBack: () => void;
  onSelectLesson: (lesson: CourseLesson) => void;
}) {
  // 模拟完成状态（实际应该从用户数据获取）
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  const toggleComplete = (lessonId: string) => {
    setCompletedLessons((prev) => {
      const next = new Set(prev);
      if (next.has(lessonId)) {
        next.delete(lessonId);
      } else {
        next.add(lessonId);
      }
      return next;
    });
  };

  const completedCount = completedLessons.size;
  const totalCount = level.lessons.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen">
      {/* 顶部导航 */}
      <div className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-wood-medium)]/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              返回课程列表
            </button>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{level.icon}</span>
              <span className="font-serif text-lg font-medium text-[var(--color-text-primary)]">
                {level.name}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 阶段头部信息 */}
      <div
        className="py-8 px-4 text-white relative overflow-hidden"
        style={{ backgroundColor: level.color }}
      >
        <div className="absolute top-0 right-0 opacity-10 text-[200px] font-bold transform translate-x-1/4 -translate-y-1/4">
          {level.shortName}
        </div>
        <div className="container mx-auto relative z-10 max-w-4xl">
          <p className="text-white/90 text-lg mb-4">{level.description}</p>
          <div className="flex items-center gap-6 text-white/80 text-sm">
            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {totalCount} 课
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              已完成 {completedCount} 课
            </span>
            <span className="flex items-center gap-1">
              <Trophy className="w-4 h-4" />
              进度 {progress}%
            </span>
          </div>
        </div>
      </div>

      {/* 课程列表 */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-3">
          {level.lessons.map((lesson, index) => (
            <CourseLessonItem
              key={lesson.id}
              lesson={lesson}
              index={index}
              isCompleted={completedLessons.has(lesson.id)}
              isLocked={false}
              onClick={() => onSelectLesson(lesson)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// 课程详情页
function LessonView({
  lesson,
  level,
  onBack,
  onNext,
  onPrevious,
  onComplete,
}: {
  lesson: CourseLesson;
  level: LearningLevel | undefined;
  onBack: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onComplete: () => void;
}) {
  const [currentSection, setCurrentSection] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentContent = lesson.content[currentSection];
  const totalSections = lesson.content.length;

  // 棋盘数据
  const boardData = currentContent.board;
  const boardSize = boardData?.boardSize || 9;
  const stones = boardData?.stones || [];
  const highlights = boardData?.highlights || [];

  // 构建棋盘
  const board = Array(boardSize)
    .fill(null)
    .map(() => Array(boardSize).fill(0));
  stones.forEach((stone) => {
    board[stone.position.y][stone.position.x] = stone.player;
  });

  const handleNext = () => {
    if (currentSection < totalSections - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      setIsCompleted(true);
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    } else {
      onPrevious();
    }
  };

  return (
    <div className="min-h-screen">
      {/* 顶部导航 */}
      <div className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-wood-medium)]/20 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              返回课程
            </button>
            <div className="flex items-center gap-2">
              {level && (
                <Badge
                  className="text-white"
                  style={{ backgroundColor: level.color }}
                >
                  {level.name}
                </Badge>
              )}
              <Badge variant="outline">
                第{currentSection + 1}/{totalSections}节
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* 课程头部 */}
      <div className="bg-gradient-to-b from-[var(--color-bg-secondary)] to-transparent py-6">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl font-serif text-[var(--color-text-muted)]">
              第{lesson.number}课
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-serif font-medium text-[var(--color-text-primary)] mb-4">
            {lesson.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--color-text-secondary)]">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {lesson.duration}
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500" />
              难度 {lesson.difficulty}/5
            </span>
          </div>
        </div>
      </div>

      {/* 课程内容 */}
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* 文字内容 */}
          <div className="space-y-4">
            <Card className="border-[var(--color-wood-medium)]/20">
              <CardContent className="p-6">
                {/* 章节类型标识 */}
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[var(--color-wood-medium)]/20">
                  <SectionTypeIcon type={currentContent.type} />
                  <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                    <SectionTypeTitle type={currentContent.type} />
                  </span>
                </div>

                <h2 className="font-serif text-xl font-medium text-[var(--color-text-primary)] mb-4">
                  {currentContent.title}
                </h2>
                <div className="text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-line">
                  {currentContent.content.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-3">{paragraph}</p>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 小贴士 */}
            {lesson.tip && currentSection === 0 && (
              <Card className="border-yellow-500/30 bg-yellow-50/50">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-800 mb-1">学习小贴士</h4>
                      <p className="text-sm text-yellow-700">{lesson.tip}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* 练习题 */}
            {lesson.practice && lesson.practice.length > 0 && currentSection === totalSections - 1 && (
              <Card className="border-green-500/30 bg-green-50/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <h4 className="font-medium text-green-800">课后练习</h4>
                  </div>
                  <ul className="space-y-2">
                    {lesson.practice.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-green-700 text-sm">
                        <span className="w-5 h-5 rounded-full bg-green-200 text-green-800 flex items-center justify-center text-xs font-medium flex-shrink-0">
                          {index + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          {/* 棋盘演示 */}
          {boardData && (
            <div>
              <Card className="border-[var(--color-wood-medium)]/20">
                <CardContent className="p-6">
                  <GoBoard
                    board={board}
                    boardSize={boardSize}
                    interactive={false}
                    highlightPositions={highlights}
                    className="w-full max-w-md mx-auto"
                  />
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* 导航按钮 */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-[var(--color-wood-medium)]/20">
          <Button
            variant="outline"
            onClick={handlePrevious}
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            {currentSection > 0 ? '上一节' : '返回课程'}
          </Button>

          {/* 步骤指示器 */}
          <div className="flex items-center gap-2">
            {lesson.content.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSection(index)}
                className={`
                  w-2 h-2 rounded-full transition-all
                  ${index === currentSection
                    ? 'bg-[var(--color-accent)] w-6'
                    : 'bg-[var(--color-wood-medium)] hover:bg-[var(--color-wood-dark)]'
                  }
                `}
              />
            ))}
          </div>

          <Button
            onClick={handleNext}
            className="bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90 gap-2"
          >
            {currentSection < totalSections - 1 ? '下一节' : '完成课程'}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* 完成弹窗 */}
      {isCompleted && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="max-w-sm mx-4 text-center p-8">
            <CardContent className="p-0">
              <div className="w-16 h-16 rounded-full bg-green-500 text-white flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-serif font-medium text-[var(--color-text-primary)] mb-2">
                恭喜完成！
              </h2>
              <p className="text-[var(--color-text-secondary)] mb-6">
                你已完成「{lesson.title}」
              </p>
              <div className="flex flex-col gap-2">
                <Button
                  onClick={() => {
                    if (onNext) onNext();
                    else setIsCompleted(false);
                  }}
                  className="w-full bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90"
                >
                  {onNext !== undefined ? '下一课' : '返回课程列表'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsCompleted(false)}
                  className="w-full"
                >
                  再看一遍
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// 课程列表主页
function LevelsView({ onSelectLevel }: { onSelectLevel: (level: LearningLevel) => void }) {
  // 模拟进度数据（实际应该从用户数据获取）
  const progressData = COURSE_LEVELS.map((level) => ({
    levelId: level.id,
    completed: 0,
    total: level.lessons.length,
  }));

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* 页面标题 */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-serif font-medium text-[var(--color-text-primary)] mb-4">
            围棋学习体系
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            从入门到实战，18个阶段系统学习围棋
          </p>
        </div>

        {/* 学习路径总览 */}
        <div className="max-w-3xl mx-auto mb-12">
          <Card className="border-[var(--color-wood-medium)]/20 bg-gradient-to-r from-[var(--color-bg-secondary)] to-transparent">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <h2 className="font-serif text-lg font-medium text-[var(--color-text-primary)]">
                  学习路径
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {COURSE_LEVELS.slice(0, 9).map((level) => (
                  <Badge
                    key={level.id}
                    variant="outline"
                    className="text-xs cursor-pointer hover:bg-[var(--color-accent)]/10"
                    onClick={() => onSelectLevel(level)}
                  >
                    {level.shortName}
                  </Badge>
                ))}
                <span className="text-xs text-[var(--color-text-muted)] px-2">...</span>
              </div>
              <p className="text-sm text-[var(--color-text-muted)] mt-4">
                共 {COURSE_LEVELS.length} 个学习阶段，{COURSE_LEVELS.reduce((sum, l) => sum + l.lessons.length, 0)} 课程
              </p>
            </CardContent>
          </Card>
        </div>

        {/* 课程列表 */}
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="w-full justify-start mb-6 bg-transparent">
              <TabsTrigger value="all" className="data-[state=active]:bg-[var(--color-accent)] data-[state=active]:text-white">
                全部阶段
              </TabsTrigger>
              <TabsTrigger value="in-progress" className="data-[state=active]:bg-[var(--color-accent)] data-[state=active]:text-white">
                进行中
              </TabsTrigger>
              <TabsTrigger value="not-started" className="data-[state=active]:bg-[var(--color-accent)] data-[state=active]:text-white">
                未开始
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              {COURSE_LEVELS.map((level) => {
                const progress = progressData.find((p) => p.levelId === level.id);
                return (
                  <LevelCard
                    key={level.id}
                    level={level}
                    progress={progress ? Math.round((progress.completed / Math.max(progress.total, 1)) * 100) : 0}
                    completedCount={progress?.completed || 0}
                    totalCount={progress?.total || 0}
                    onClick={() => onSelectLevel(level)}
                  />
                );
              })}
            </TabsContent>

            <TabsContent value="in-progress" className="space-y-6">
              {COURSE_LEVELS.filter((level) => {
                const progress = progressData.find((p) => p.levelId === level.id);
                return progress && progress.completed > 0 && progress.completed < progress.total;
              }).map((level) => {
                const progress = progressData.find((p) => p.levelId === level.id);
                return (
                  <LevelCard
                    key={level.id}
                    level={level}
                    progress={progress ? Math.round((progress.completed / Math.max(progress.total, 1)) * 100) : 0}
                    completedCount={progress?.completed || 0}
                    totalCount={progress?.total || 0}
                    onClick={() => onSelectLevel(level)}
                  />
                );
              })}
            </TabsContent>

            <TabsContent value="not-started" className="space-y-6">
              {COURSE_LEVELS.filter((level) => {
                const progress = progressData.find((p) => p.levelId === level.id);
                return !progress || progress.completed === 0;
              }).map((level) => {
                const progress = progressData.find((p) => p.levelId === level.id);
                return (
                  <LevelCard
                    key={level.id}
                    level={level}
                    progress={0}
                    completedCount={0}
                    totalCount={progress?.total || 0}
                    onClick={() => onSelectLevel(level)}
                  />
                );
              })}
            </TabsContent>
          </Tabs>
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

// 主内容组件
function LearnContent() {
  const searchParams = useSearchParams();
  const lessonParam = searchParams.get('lesson');
  const levelParam = searchParams.get('level');

  const [view, setView] = useState<ViewType>('levels');
  const [selectedLevel, setSelectedLevel] = useState<LearningLevel | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<CourseLesson | null>(null);

  // 根据URL参数初始化视图
  useEffect(() => {
    if (lessonParam) {
      // 查找课程
      for (const level of COURSE_LEVELS) {
        const lesson = level.lessons.find((l) => l.id === lessonParam);
        if (lesson) {
          setSelectedLevel(level);
          setSelectedLesson(lesson);
          setView('lesson');
          return;
        }
      }
    } else if (levelParam) {
      const level = COURSE_LEVELS.find((l) => l.id === levelParam);
      if (level) {
        setSelectedLevel(level);
        setView('level-detail');
      }
    }
  }, [lessonParam, levelParam]);

  const handleSelectLevel = (level: LearningLevel) => {
    setSelectedLevel(level);
    setView('level-detail');
  };

  const handleBackFromLevel = () => {
    setSelectedLevel(null);
    setView('levels');
  };

  const handleSelectLesson = (lesson: CourseLesson) => {
    setSelectedLesson(lesson);
    setView('lesson');
  };

  const handleBackFromLesson = () => {
    setSelectedLesson(null);
    setView('level-detail');
  };

  const handleNextLesson = () => {
    if (selectedLesson) {
      const next = getNextLesson(selectedLesson.id);
      if (next) {
        const nextLevel = COURSE_LEVELS.find((l) => l.id === next.level);
        setSelectedLesson(next);
        if (nextLevel) {
          setSelectedLevel(nextLevel);
        }
      } else {
        handleBackFromLesson();
      }
    }
  };

  const handlePreviousLesson = () => {
    if (selectedLesson) {
      const prev = getPreviousLesson(selectedLesson.id);
      if (prev) {
        const prevLevel = COURSE_LEVELS.find((l) => l.id === prev.level);
        setSelectedLesson(prev);
        if (prevLevel) {
          setSelectedLevel(prevLevel);
        }
      }
    }
  };

  // 渲染当前视图
  if (view === 'lesson' && selectedLesson) {
    return (
      <LessonView
        lesson={selectedLesson}
        level={selectedLevel || undefined}
        onBack={handleBackFromLesson}
        onNext={handleNextLesson}
        onPrevious={handlePreviousLesson}
        onComplete={handleNextLesson}
      />
    );
  }

  if (view === 'level-detail' && selectedLevel) {
    return (
      <LevelDetailView
        level={selectedLevel}
        onBack={handleBackFromLevel}
        onSelectLesson={handleSelectLesson}
      />
    );
  }

  return <LevelsView onSelectLevel={handleSelectLevel} />;
}

// 导出页面组件
export default function LearnPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-[var(--color-text-muted)]">加载中...</div>
        </div>
      }
    >
      <LearnContent />
    </Suspense>
  );
}
