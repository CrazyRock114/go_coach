'use client';

import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/auth-context';
import { Eye, EyeOff, UserPlus, LogIn } from 'lucide-react';
import { getLastUsername } from '@/lib/auth';

export default function AuthDialog() {
  const { user, loading, register, login } = useAuth();
  const [open, setOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // 首次加载且未登录时弹出一次，并预填上次账户名
  useEffect(() => {
    if (!loading && !user && !hasShown) {
      const lastUser = getLastUsername();
      if (lastUser) {
        setUsername(lastUser);
      }
      setOpen(true);
      setHasShown(true);
    }
  }, [loading, user, hasShown]);

  // 登录后关闭
  useEffect(() => {
    if (user) {
      setOpen(false);
    }
  }, [user]);

  // 监听显示弹窗事件
  useEffect(() => {
    const handler = () => {
      if (!user) setOpen(true);
    };
    window.addEventListener('show-auth-dialog', handler);
    return () => window.removeEventListener('show-auth-dialog', handler);
  }, [user]);

  if (loading || user) return null;

  const handleRegister = () => {
    setError('');
    if (!username.trim()) { setError('请输入账户名'); return; }
    if (username.trim().length < 2) { setError('账户名至少2个字符'); return; }
    if (password.length < 4) { setError('密码至少4位'); return; }
    if (password !== confirmPassword) { setError('两次密码不一致'); return; }
    if (!nickname.trim()) { setError('请输入昵称'); return; }

    const result = register(username, password, nickname.trim());
    if (!result.success) {
      setError(result.error || '注册失败');
    }
  };

  const handleLogin = () => {
    setError('');
    if (!username.trim()) { setError('请输入账户名'); return; }
    if (!password) { setError('请输入密码'); return; }

    const result = login(username, password);
    if (!result.success) {
      setError(result.error || '登录失败');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (mode === 'login') handleLogin();
      else handleRegister();
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="sm:max-w-md border-[var(--color-wood-medium)]/30 bg-[var(--color-bg-primary)]"
      >
        {/* 标题 */}
        <DialogTitle className="text-center mb-6">
          <span className="text-2xl font-serif font-bold text-[var(--color-text-primary)] block mb-2">
            奕境
          </span>
          <span className="text-sm text-[var(--color-text-muted)]">
            {mode === 'login' ? '登录你的账户，继续围棋之旅' : '创建账户，开始围棋之旅'}
          </span>
        </DialogTitle>

        {/* 切换标签 */}
        <div className="flex border-b border-[var(--color-wood-medium)]/20 mb-6">
          <button
            onClick={() => { setMode('login'); setError(''); }}
            className={`flex-1 pb-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              mode === 'login'
                ? 'text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
            }`}
          >
            <LogIn className="w-4 h-4" />
            登录
          </button>
          <button
            onClick={() => { setMode('register'); setError(''); }}
            className={`flex-1 pb-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              mode === 'register'
                ? 'text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            注册
          </button>
        </div>

        {/* 表单 */}
        <div className="space-y-4" onKeyDown={handleKeyDown}>
          {/* 账户名 */}
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
              账户名
            </label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="输入账户名"
              className="w-full px-3 py-2 rounded-md border border-[var(--color-wood-medium)]/30 bg-transparent text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)] text-sm"
              autoComplete="username"
            />
            {getLastUsername() && mode === 'login' && (
              <p className="text-xs text-[var(--color-text-muted)] mt-1">
                上次登录：{getLastUsername()}
              </p>
            )}
          </div>

          {/* 昵称（仅注册） */}
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                昵称
              </label>
              <input
                type="text"
                value={nickname}
                onChange={e => setNickname(e.target.value)}
                placeholder="你在奕境的名字"
                className="w-full px-3 py-2 rounded-md border border-[var(--color-wood-medium)]/30 bg-transparent text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)] text-sm"
              />
            </div>
          )}

          {/* 密码 */}
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
              密码
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder={mode === 'register' ? '至少4位密码' : '输入密码'}
                className="w-full px-3 py-2 rounded-md border border-[var(--color-wood-medium)]/30 bg-transparent text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)] text-sm pr-10"
                autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* 确认密码（仅注册） */}
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-[var(--color-text-secondary)] mb-1.5">
                确认密码
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="再次输入密码"
                className="w-full px-3 py-2 rounded-md border border-[var(--color-wood-medium)]/30 bg-transparent text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)] text-sm"
                autoComplete="new-password"
              />
            </div>
          )}

          {/* 错误提示 */}
          {error && (
            <p className="text-xs text-red-500 text-center">{error}</p>
          )}

          {/* 提交按钮 */}
          <Button
            onClick={mode === 'login' ? handleLogin : handleRegister}
            className="w-full bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90 text-white"
          >
            {mode === 'login' ? '登录' : '注册'}
          </Button>

          {/* 切换提示 */}
          <p className="text-xs text-center text-[var(--color-text-muted)]">
            {mode === 'login' ? (
              <>
                还没有账户？
                <button
                  onClick={() => { setMode('register'); setError(''); }}
                  className="text-[var(--color-accent)] hover:underline ml-1"
                >
                  立即注册
                </button>
              </>
            ) : (
              <>
                已有账户？
                <button
                  onClick={() => { setMode('login'); setError(''); }}
                  className="text-[var(--color-accent)] hover:underline ml-1"
                >
                  去登录
                </button>
              </>
            )}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
