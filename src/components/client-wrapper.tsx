'use client';

import { GameProvider } from '@/context/game-context';

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <GameProvider>{children}</GameProvider>;
}
