'use client';

import { GameProvider } from '@/context/game-context';
import { AuthProvider } from '@/context/auth-context';
import AuthDialog from '@/components/auth-dialog';

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <GameProvider>
        {children}
        <AuthDialog />
      </GameProvider>
    </AuthProvider>
  );
}
