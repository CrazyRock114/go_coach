'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Layers, LogIn, LogOut, User } from 'lucide-react';
import { useAuth } from '@/context/auth-context';

const navLinks = [
  { href: '/', label: '首页' },
  { href: '/learn', label: '学习' },
  { href: '/practice', label: '练习' },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, loading, showAuthDialog } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-wood-medium)]/20 bg-[var(--color-bg-primary)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-bg-primary)]/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-8 h-8">
              {/* 棋盘图标 */}
              <svg viewBox="0 0 32 32" className="w-full h-full">
                <rect
                  x="4"
                  y="4"
                  width="24"
                  height="24"
                  fill="var(--color-board)"
                  stroke="var(--color-board-lines)"
                  strokeWidth="1"
                  rx="2"
                />
                {/* 网格线 */}
                <line x1="8" y1="4" x2="8" y2="28" stroke="var(--color-board-lines)" strokeWidth="0.5" />
                <line x1="12" y1="4" x2="12" y2="28" stroke="var(--color-board-lines)" strokeWidth="0.5" />
                <line x1="16" y1="4" x2="16" y2="28" stroke="var(--color-board-lines)" strokeWidth="0.5" />
                <line x1="20" y1="4" x2="20" y2="28" stroke="var(--color-board-lines)" strokeWidth="0.5" />
                <line x1="24" y1="4" x2="24" y2="28" stroke="var(--color-board-lines)" strokeWidth="0.5" />
                <line x1="4" y1="8" x2="28" y2="8" stroke="var(--color-board-lines)" strokeWidth="0.5" />
                <line x1="4" y1="12" x2="28" y2="12" stroke="var(--color-board-lines)" strokeWidth="0.5" />
                <line x1="4" y1="16" x2="28" y2="16" stroke="var(--color-board-lines)" strokeWidth="0.5" />
                <line x1="4" y1="20" x2="28" y2="20" stroke="var(--color-board-lines)" strokeWidth="0.5" />
                <line x1="4" y1="24" x2="28" y2="24" stroke="var(--color-board-lines)" strokeWidth="0.5" />
                {/* 棋子 */}
                <circle cx="12" cy="12" r="3" fill="#1a1a1a" />
                <circle cx="20" cy="20" r="3" fill="#f5f5f0" stroke="#ddd" strokeWidth="0.5" />
                {/* 星位 */}
                <circle cx="16" cy="16" r="1" fill="var(--color-board-lines)" />
              </svg>
            </div>
            <span className="text-xl font-serif font-bold text-[var(--color-text-primary)]">
              奕境
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  text-sm font-medium transition-colors hover:text-[var(--color-accent)]
                  ${pathname === link.href
                    ? 'text-[var(--color-accent)]'
                    : 'text-[var(--color-text-secondary)]'
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* User / Login */}
          <div className="flex items-center gap-3">
            {!loading && (
              user ? (
                <div className="flex items-center gap-2">
                  <span className="hidden md:inline text-sm text-[var(--color-text-secondary)]">
                    <User className="w-3.5 h-3.5 inline mr-1" />
                    {user.nickname}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={logout}
                    className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-accent)]"
                  >
                    <LogOut className="w-3.5 h-3.5 mr-1" />
                    <span className="hidden md:inline">退出</span>
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={showAuthDialog}
                  className="text-xs border-[var(--color-wood-medium)]/30 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/50"
                >
                  <LogIn className="w-3.5 h-3.5 mr-1" />
                  <span className="hidden md:inline">登录</span>
                </Button>
              )
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">菜单</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`
                      text-lg font-medium transition-colors
                      ${pathname === link.href
                        ? 'text-[var(--color-accent)]'
                        : 'text-[var(--color-text-secondary)]'
                      }
                    `}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
