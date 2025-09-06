'use client';

import { useState, useEffect } from 'react';
import { TrendIndicator } from '@/lib/types';
import { analyzeTrend } from '@/lib/api';
import { TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TrendIndicatorsProps {
  symbols: string[];
}

export function TrendIndicators({ symbols }: TrendIndicatorsProps) {
  const [trends, setTrends] = useState<TrendIndicator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      setLoading(true);
      try {
        const trendPromises = symbols.slice(0, 4).map(symbol => analyzeTrend(symbol));
        const trendResults = await Promise.all(trendPromises);
        setTrends(trendResults);
      } catch (error) {
        console.error('Error fetching trends:', error);
      } finally {
        setLoading(false);
      }
    };

    if (symbols.length > 0) {
      fetchTrends();
    }
  }, [symbols]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'bullish':
        return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'bearish':
        return <TrendingDown className="w-4 h-4 text-red-400" />;
      default:
        return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'bullish':
        return 'text-green-400';
      case 'bearish':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Activity className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-semibold text-white">Trend Indicators</h3>
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-12 bg-white bg-opacity-10 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <Activity className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold text-white">Trend Indicators</h3>
      </div>
      
      <div className="space-y-3">
        {trends.map((trend) => (
          <div key={trend.symbol} className="flex items-center justify-between p-3 bg-white bg-opacity-5 rounded-lg">
            <div className="flex items-center gap-3">
              {getTrendIcon(trend.trend)}
              <div>
                <p className="font-medium text-white">{trend.symbol}</p>
                <p className="text-sm text-gray-400">{trend.timeframe} timeframe</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className={cn('font-medium capitalize', getTrendColor(trend.trend))}>
                {trend.trend}
              </p>
              <p className="text-sm text-gray-400">
                {trend.confidence.toFixed(0)}% confidence
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
