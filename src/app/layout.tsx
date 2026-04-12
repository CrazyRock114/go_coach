import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/navigation';
import ClientWrapper from '@/components/client-wrapper';

export const metadata: Metadata = {
  title: {
    default: '奕境 - 围棋教学与练习平台',
    template: '%s | 奕境',
  },
  description:
    '奕境是一个沉浸式的围棋学习平台，在宁静中品味棋道。从入门到进阶的完整学习路径，配合交互式棋盘练习，让围棋学习变得优雅而高效。',
  keywords: [
    '围棋',
    '围棋教学',
    '围棋练习',
    '围棋入门',
    '围棋学习',
    '围棋题库',
    'AI围棋',
    '弈境',
  ],
  authors: [{ name: '奕境团队' }],
  openGraph: {
    title: '奕境 - 围棋教学与练习平台',
    description: '在方寸之间，悟人生之道',
    url: '/',
    siteName: '奕境',
    locale: 'zh_CN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased min-h-screen bg-[var(--color-bg-primary)]">
        <ClientWrapper>
          <Navigation />
          <main>{children}</main>
          <footer className="py-8 border-t border-[var(--color-wood-medium)]/20">
            <div className="container mx-auto px-4 text-center text-sm text-[var(--color-text-muted)]">
              <p className="mb-2">奕境 — 在方寸之间，悟人生之道</p>
              <p>围棋教学与练习平台</p>
            </div>
          </footer>
        </ClientWrapper>
      </body>
    </html>
  );
}
