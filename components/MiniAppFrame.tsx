'use client';

import { MiniAppFrameProps } from '@/lib/types';
import { cn } from '@/lib/utils';

export function MiniAppFrame({ variant = 'default', children }: MiniAppFrameProps) {
  return (
    <div className={cn(
      'min-h-screen w-full max-w-lg mx-auto',
      variant === 'default' && 'bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900'
    )}>
      <div className="relative">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 p-4">
          {children}
        </div>
      </div>
    </div>
  );
}
