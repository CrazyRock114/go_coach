'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lesson, Problem } from '@/lib/types';
import { BookOpen, Brain, ChevronRight } from 'lucide-react';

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
}

export function ProblemCard({ problem, onSelect, isActive = false }: ProblemCardProps) {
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
            </div>
            <h4 className="font-medium text-[var(--color-text-primary)] mb-1">
              {problem.title}
            </h4>
            <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">
              {problem.description}
            </p>
          </div>

          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--color-bg-secondary)] flex items-center justify-center">
            <Icon className="w-5 h-5 text-[var(--color-text-muted)]" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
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
