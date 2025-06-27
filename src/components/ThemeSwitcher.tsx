'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/Button';

export function ThemeSwitcher() {
  const { setTheme, theme } = useTheme();

  return (
    <div className="fixed top-4 right-4 z-50">
      <Button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        variant="primary"
        className="p-2 rounded-full"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </Button>
    </div>
  );
} 