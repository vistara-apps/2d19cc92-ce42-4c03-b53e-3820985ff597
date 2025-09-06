import { CryptoData, SentimentData, TrendIndicator, CoinGeckoResponse } from './types';

// CoinGecko API functions
export async function fetchCryptoData(symbols: string[]): Promise<CryptoData[]> {
  try {
    const ids = symbols.map(s => s.toLowerCase()).join(',');
    const response = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`);
    }

    const data: CoinGeckoResponse = await response.json();
    
    return Object.entries(data).map(([id, values]) => ({
      symbol: id.toUpperCase(),
      timestamp: new Date(),
      price: values.usd,
      volume: values.usd_24h_vol || 0,
      priceChange24h: values.usd_24h_change || 0,
      priceChangePercentage24h: values.usd_24h_change || 0,
      marketCap: values.usd_market_cap || 0,
    }));
  } catch (error) {
    console.error('Error fetching crypto data:', error);
    throw error;
  }
}

export async function fetchSingleCryptoData(symbol: string): Promise<CryptoData | null> {
  try {
    const data = await fetchCryptoData([symbol]);
    return data[0] || null;
  } catch (error) {
    console.error(`Error fetching data for ${symbol}:`, error);
    return null;
  }
}

// Mock sentiment analysis (replace with actual OpenAI integration)
export async function analyzeSentiment(symbol: string): Promise<SentimentData> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock sentiment data
  const sentimentScore = Math.random() * 2 - 1; // -1 to 1
  let label: 'Bullish' | 'Bearish' | 'Neutral';
  
  if (sentimentScore > 0.2) label = 'Bullish';
  else if (sentimentScore < -0.2) label = 'Bearish';
  else label = 'Neutral';

  return {
    symbol,
    timestamp: new Date(),
    sentimentScore,
    source: 'twitter',
    label,
  };
}

// Mock trend analysis
export async function analyzeTrend(symbol: string): Promise<TrendIndicator> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const rsi = Math.random() * 100;
  const confidence = Math.random() * 100;
  
  let trend: 'bullish' | 'bearish' | 'neutral';
  if (rsi > 70) trend = 'bearish';
  else if (rsi < 30) trend = 'bullish';
  else trend = 'neutral';

  return {
    symbol,
    trend,
    confidence,
    timeframe: '24h',
    indicators: {
      rsi,
      macd: trend,
      volume: confidence > 50 ? 'high' : 'medium',
    },
  };
}

// Popular cryptocurrencies for the app
export const POPULAR_CRYPTOS = [
  'bitcoin',
  'ethereum',
  'binancecoin',
  'cardano',
  'solana',
  'polkadot',
  'dogecoin',
  'avalanche-2',
  'chainlink',
  'polygon',
];

export const CRYPTO_SYMBOLS_MAP: Record<string, string> = {
  'bitcoin': 'BTC',
  'ethereum': 'ETH',
  'binancecoin': 'BNB',
  'cardano': 'ADA',
  'solana': 'SOL',
  'polkadot': 'DOT',
  'dogecoin': 'DOGE',
  'avalanche-2': 'AVAX',
  'chainlink': 'LINK',
  'polygon': 'MATIC',
};
