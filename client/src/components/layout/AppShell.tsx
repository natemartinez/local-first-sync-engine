import type { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Outliner</h1>
      </header>
      {children}
    </main>
  );
}
