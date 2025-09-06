'use client';

import { StatCardProps } from '@/lib/types';
import { cn, getChangeColor, formatPercentage } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function StatCard({ 
  title, 
  value, 
  change, 
  variant = 'neutral', 
  icon, 
  loading = false 
}: StatCardProps) {
  if (loading) {
    return (
      <div className="metric-card animate-pulse">
        <div className="h-4 bg-white bg-opacity-20 rounded mb-2"></div>
        <div className="h-8 bg-white bg-opacity-20 rounded mb-1"></div>
        <div className="h-3 bg-white bg-opacity-20 rounded w-16"></div>
      </div>
    );
  }

  const getTrendIcon = () => {
    if (change === undefined) return null;
    if (change > 0) return <TrendingUp className="w-4 h-4" />;
    if (change < 0) return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  return (
    <div className={cn(
      'metric-card',
      variant === 'positive' && 'border-green-400 border-opacity-50',
      variant === 'negative' && 'border-red-400 border-opacity-50'
    )}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm text-gray-300 font-medium">{title}</h3>
        {icon && <div className="text-gray-400">{icon}</div>}
      </div>
      
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-white mb-1">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
          
          {change !== undefined && (
            <div className={cn(
              'flex items-center gap-1 text-sm font-medium',
              getChangeColor(change)
            )}>
              {getTrendIcon()}
              <span>{formatPercentage(change)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
