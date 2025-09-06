// User and Alert Types
export interface User {
  userId: string;
  farcasterId?: string;
  baseWalletAddress?: string;
  subscribedTier: 'free' | 'premium';
  alertPreferences: Record<string, any>;
}

export interface Alert {
  alertId: string;
  userId: string;
  symbol: string;
  triggerCondition: 'price_PCT_change' | 'sentiment_threshold';
  thresholdValue: number;
  status: 'active' | 'triggered' | 'disabled';
  createdAt: Date;
  triggeredAt?: Date;
}

// Crypto Data Types
export interface CryptoData {
  symbol: string;
  timestamp: Date;
  price: number;
  volume: number;
  priceChange24h: number;
  priceChangePercentage24h: number;
  marketCap: number;
  image?: string;
}

export interface SentimentData {
  symbol: string;
  timestamp: Date;
  sentimentScore: number;
  source: 'twitter' | 'news' | 'reddit';
  label: 'Bullish' | 'Bearish' | 'Neutral';
}

// Component Props Types
export interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  variant?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
  loading?: boolean;
}

export interface AlertConfiguratorProps {
  onCreateAlert: (alert: Partial<Alert>) => void;
  variant?: 'priceChange' | 'sentiment';
  cryptoOptions: CryptoData[];
}

export interface MiniAppFrameProps {
  variant?: 'default';
  children: React.ReactNode;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface CoinGeckoResponse {
  [key: string]: {
    usd: number;
    usd_24h_change: number;
    usd_market_cap: number;
    usd_24h_vol: number;
  };
}

export interface TrendIndicator {
  symbol: string;
  trend: 'bullish' | 'bearish' | 'neutral';
  confidence: number;
  timeframe: '1h' | '4h' | '24h';
  indicators: {
    rsi: number;
    macd: 'bullish' | 'bearish' | 'neutral';
    volume: 'high' | 'medium' | 'low';
  };
}
