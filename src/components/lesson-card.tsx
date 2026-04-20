'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Lesson, Problem } from '@/lib/types';
import { CourseLesson, LearningLevel } from '@/lib/types';
import { BookOpen, Brain, ChevronRight, Clock, Star, CheckCircle, Play } from 'lucide-react';

// ==================== 原有组件 ====================

interface LessonCardProps {
  lesson: Lesson;
  index: number;
}

export function LessonCard({ lesson, index }: LessonCardProps) {
  return (
    <Link href={`/learn?lesson=${lesson.id}`}>
      <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-[var(--color-wood-medium)]/20 hover:border-[var(--color-accent)]/50">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            {/* 序号 */}
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--color-wood-light)] flex items-center justify-center text-[var(--color-wood-dark)] font-serif text-xl group-hover:bg-[var(--color-accent)] group-hover:text-white transition-colors">
              {index + 1}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-serif text-lg font-medium text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-accent)] transition-colors">
                {lesson.title}
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">
                {lesson.description}
              </p>
            </div>

            <ChevronRight className="flex-shrink-0 w-5 h-5 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] group-hover:translate-x-1 transition-all" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

interface ProblemCardProps {
  problem: Problem;
  onSelect: (problem: Problem) => void;
  isActive?: boolean;
  isSolved?: boolean;
}

export function ProblemCard({ problem, onSelect, isActive = false, isSolved = false }: ProblemCardProps) {
  const difficultyColors = {
    '入门': 'bg-green-100 text-green-700',
    '初级': 'bg-blue-100 text-blue-700',
    '中级': 'bg-yellow-100 text-yellow-700',
    '高级': 'bg-red-100 text-red-700',
  };

  const categoryIcons = {
    '吃子': Brain,
    '死活': BookOpen,
    '对杀': Brain,
    '官子': BookOpen,
    '规则': BookOpen,
  };

  const Icon = categoryIcons[problem.category] || Brain;

  return (
    <Card
      className={`
        cursor-pointer transition-all duration-300
        ${isActive
          ? 'ring-2 ring-[var(--color-accent)] border-[var(--color-accent)]'
          : 'hover:shadow-md hover:-translate-y-0.5 border-[var(--color-wood-medium)]/20'
        }
        ${isSolved ? 'bg-green-50/30' : ''}
      `}
      onClick={() => onSelect(problem)}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge
                variant="secondary"
                className={`text-xs ${difficultyColors[problem.difficulty]}`}
              >
                {problem.difficulty}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {problem.category}
              </Badge>
              {isSolved && (
                <span className="flex items-center gap-0.5 text-xs text-green-600">
                  <CheckCircle className="w-3.5 h-3.5" />
                  已完成
                </span>
              )}
            </div>
            <h4 className="font-medium text-[var(--color-text-primary)] mb-1">
              {problem.title}
            </h4>
            <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">
              {problem.description}
            </p>
          </div>

          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--color-bg-secondary)] flex items-center justify-center">
            {isSolved ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <Icon className="w-5 h-5 text-[var(--color-text-muted)]" />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ==================== 新增：课程体系组件 ====================

// 难度星级组件
function DifficultyStars({ difficulty }: { difficulty: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3 h-3 ${star <= difficulty ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );
}

// 阶段卡片组件
interface LevelCardProps {
  level: LearningLevel;
  progress: number; // 0-100
  completedCount: number;
  totalCount: number;
  onClick: () => void;
}

export function LevelCard({ level, progress, completedCount, totalCount, onClick }: LevelCardProps) {
  return (
    <Card
      className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-[var(--color-wood-medium)]/20 hover:border-[var(--color-accent)]/50 overflow-hidden"
      onClick={onClick}
    >
      <CardContent className="p-0">
        {/* 阶段头部 */}
        <div
          className="p-6 text-white relative overflow-hidden"
          style={{ backgroundColor: level.color }}
        >
          <div className="absolute top-0 right-0 opacity-20 text-8xl font-bold transform translate-x-8 -translate-y-4">
            {level.shortName}
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{level.icon}</span>
              <h3 className="text-xl font-serif font-medium">{level.name}</h3>
            </div>
            <p className="text-white/90 text-sm">{level.description}</p>
          </div>
        </div>

        {/* 进度和课程信息 */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[var(--color-text-muted)]">
              {completedCount}/{totalCount} 课完成
            </span>
            <span className="text-sm font-medium" style={{ color: level.color }}>
              {progress}%
            </span>
          </div>
          <Progress
            value={progress}
            className="h-2 mb-4"
            style={{
              '--progress-color': level.color,
            } as React.CSSProperties}
          />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
              <Play className="w-4 h-4" />
              <span>{completedCount === 0 ? '开始学习' : completedCount < totalCount ? '继续学习' : '复习课程'}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[var(--color-text-muted)]" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// 课程项组件（用于阶段详情页）
interface CourseLessonItemProps {
  lesson: CourseLesson;
  index: number;
  isCompleted: boolean;
  isLocked: boolean;
  onClick: () => void;
}

export function CourseLessonItem({ lesson, index, isCompleted, isLocked, onClick }: CourseLessonItemProps) {
  return (
    <Card
      className={`
        transition-all duration-300
        ${isLocked
          ? 'opacity-50 cursor-not-allowed'
          : 'cursor-pointer hover:shadow-md hover:-translate-y-0.5'
        }
        ${isCompleted ? 'border-green-500/50 bg-green-50/30' : ''}
        border-[var(--color-wood-medium)]/20
      `}
      onClick={isLocked ? undefined : onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          {/* 状态图标 */}
          <div className={`
            flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
            ${isCompleted
              ? 'bg-green-500 text-white'
              : isLocked
                ? 'bg-gray-200 text-gray-400'
                : 'bg-[var(--color-accent)] text-white'
            }
          `}>
            {isCompleted ? (
              <CheckCircle className="w-5 h-5" />
            ) : isLocked ? (
              <span className="text-sm font-medium">{index + 1}</span>
            ) : (
              <Play className="w-5 h-5" />
            )}
          </div>

          {/* 课程信息 */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-medium text-[var(--color-text-primary)]">
                第{lesson.number}课：{lesson.title}
              </h4>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] line-clamp-1 mb-2">
              {lesson.description}
            </p>
            <div className="flex items-center gap-4 text-xs text-[var(--color-text-muted)]">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {lesson.duration}
              </span>
              <span className="flex items-center gap-1">
                <DifficultyStars difficulty={lesson.difficulty} />
              </span>
            </div>
          </div>

          {/* 箭头 */}
          {!isLocked && (
            <ChevronRight className="flex-shrink-0 w-5 h-5 text-[var(--color-text-muted)]" />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// 课程目标卡片
interface LessonObjectivesCardProps {
  objectives: string[];
  keyPoints: string[];
}

export function LessonObjectivesCard({ objectives, keyPoints }: LessonObjectivesCardProps) {
  return (
    <Card className="border-[var(--color-wood-medium)]/20">
      <CardContent className="p-6">
        {/* 学习目标 */}
        <div className="mb-6">
          <h3 className="font-serif text-lg font-medium text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
            <Brain className="w-5 h-5 text-[var(--color-accent)]" />
            学习目标
          </h3>
          <ul className="space-y-2">
            {objectives.map((obj, index) => (
              <li key={index} className="flex items-start gap-2 text-[var(--color-text-secondary)]">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 核心要点 */}
        <div>
          <h3 className="font-serif text-lg font-medium text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            核心要点
          </h3>
          <ul className="space-y-2">
            {keyPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-2 text-[var(--color-text-secondary)]">
                <div className="w-5 h-5 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center text-xs font-medium flex-shrink-0">
                  {index + 1}
                </div>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

// 章节类型图标
export function SectionTypeIcon({ type }: { type: string }) {
  switch (type) {
    case 'theory':
      return <BookOpen className="w-5 h-5 text-blue-500" />;
    case 'example':
      return <Brain className="w-5 h-5 text-purple-500" />;
    case 'tip':
      return <Star className="w-5 h-5 text-yellow-500" />;
    case 'practice':
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    case 'summary':
      return <Brain className="w-5 h-5 text-orange-500" />;
    default:
      return <BookOpen className="w-5 h-5 text-gray-500" />;
  }
}

// 章节标题
export function SectionTypeTitle({ type }: { type: string }) {
  switch (type) {
    case 'theory':
      return '理论讲解';
    case 'example':
      return '图解示例';
    case 'tip':
      return '技巧提示';
    case 'practice':
      return '练习思考';
    case 'summary':
      return '章节小结';
    default:
      return '内容';
  }
}

// 教程内容卡片（用于教程页面）
interface LessonContentCardProps {
  content: {
    title: string;
    text: string;
    board?: {
      stones: Array<{ position: { x: number; y: number }; player: 1 | 2 }>;
      boardSize: 9 | 13 | 19;
      highlight?: { x: number; y: number }[];
    };
  };
}

export function LessonContentCard({ content }: LessonContentCardProps) {
  return (
    <div className="bg-[var(--color-bg-secondary)] rounded-lg p-6 mb-4">
      <h3 className="font-serif text-lg font-medium text-[var(--color-text-primary)] mb-3">
        {content.title}
      </h3>
      <p className="text-[var(--color-text-secondary)] leading-relaxed">
        {content.text}
      </p>
    </div>
  );
}
