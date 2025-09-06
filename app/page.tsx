'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name } from '@coinbase/onchainkit/identity';
import { MiniAppFrame } from '@/components/MiniAppFrame';
import { StatCard } from '@/components/StatCard';
import { AlertConfigurator } from '@/components/AlertConfigurator';
import { AlertsList } from '@/components/AlertsList';
import { CryptoChart } from '@/components/CryptoChart';
import { TrendIndicators } from '@/components/TrendIndicators';
import { CryptoData, Alert } from '@/lib/types';
import { fetchCryptoData, POPULAR_CRYPTOS, CRYPTO_SYMBOLS_MAP } from '@/lib/api';
import { formatPrice, formatPercentage, formatMarketCap } from '@/lib/utils';
import { Zap, TrendingUp, Bell, BarChart3 } from 'lucide-react';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'alerts' | 'trends'>('overview');

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCryptoData(POPULAR_CRYPTOS.slice(0, 6));
        setCryptoData(data);
      } catch (error) {
        console.error('Error fetching crypto data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
    // Set up periodic data refresh
    const interval = setInterval(fetchData, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  const handleCreateAlert = async (alertData: Partial<Alert>) => {
    const newAlert: Alert = {
      alertId: alertData.alertId!,
      userId: 'demo-user', // In real app, get from auth
      symbol: alertData.symbol!,
      triggerCondition: alertData.triggerCondition!,
      thresholdValue: alertData.thresholdValue!,
      status: 'active',
      createdAt: new Date(),
    };
    
    setAlerts(prev => [...prev, newAlert]);
  };

  const handleToggleAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.alertId === alertId 
        ? { ...alert, status: alert.status === 'active' ? 'disabled' : 'active' as Alert['status'] }
        : alert
    ));
  };

  const handleDeleteAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.alertId !== alertId));
  };

  const topCryptos = cryptoData.slice(0, 6);
  const totalMarketCap = cryptoData.reduce((sum, crypto) => sum + crypto.marketCap, 0);
  const avgChange = cryptoData.length > 0 
    ? cryptoData.reduce((sum, crypto) => sum + crypto.priceChangePercentage24h, 0) / cryptoData.length 
    : 0;

  return (
    <MiniAppFrame>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-lg flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold gradient-text">CryptoPulse</h1>
            <p className="text-sm text-gray-400">Real-time crypto insights</p>
          </div>
        </div>
        
        <Wallet>
          <ConnectWallet>
            <Name />
          </ConnectWallet>
        </Wallet>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'alerts', label: 'Alerts', icon: Bell },
          { id: 'trends', label: 'Trends', icon: TrendingUp },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              activeTab === id
                ? 'bg-purple-500 bg-opacity-20 text-purple-400 border border-purple-400'
                : 'text-gray-400 hover:text-white hover:bg-white hover:bg-opacity-5'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </div>

      {/* Content based on active tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Market Overview Stats */}
          <div className="grid grid-cols-2 gap-4">
            <StatCard
              title="Total Market Cap"
              value={formatMarketCap(totalMarketCap)}
              change={avgChange}
              variant={avgChange >= 0 ? 'positive' : 'negative'}
              loading={loading}
            />
            <StatCard
              title="Active Alerts"
              value={alerts.filter(a => a.status === 'active').length}
              icon={<Bell className="w-4 h-4" />}
              loading={loading}
            />
          </div>

          {/* Top Cryptocurrencies */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Top Cryptocurrencies</h3>
            <div className="space-y-3">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-16 bg-white bg-opacity-10 rounded-lg"></div>
                  </div>
                ))
              ) : (
                topCryptos.map((crypto) => (
                  <div key={crypto.symbol} className="flex items-center justify-between p-3 bg-white bg-opacity-5 rounded-lg hover:bg-opacity-10 transition-all duration-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-white">
                          {crypto.symbol.slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-white">{crypto.symbol}</p>
                        <p className="text-sm text-gray-400">{formatMarketCap(crypto.marketCap)}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-medium text-white">{formatPrice(crypto.price)}</p>
                      <p className={`text-sm ${crypto.priceChangePercentage24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {formatPercentage(crypto.priceChangePercentage24h)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Chart */}
          <CryptoChart />
        </div>
      )}

      {activeTab === 'alerts' && (
        <div className="space-y-6">
          <AlertConfigurator
            onCreateAlert={handleCreateAlert}
            cryptoOptions={cryptoData}
          />
          <AlertsList
            alerts={alerts}
            onToggleAlert={handleToggleAlert}
            onDeleteAlert={handleDeleteAlert}
          />
        </div>
      )}

      {activeTab === 'trends' && (
        <div className="space-y-6">
          <TrendIndicators symbols={cryptoData.map(c => c.symbol)} />
          
          {/* Market Sentiment Overview */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Market Sentiment</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-green-400 text-xl">📈</span>
                </div>
                <p className="text-sm text-gray-400">Bullish</p>
                <p className="text-lg font-semibold text-green-400">45%</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gray-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-gray-400 text-xl">➡️</span>
                </div>
                <p className="text-sm text-gray-400">Neutral</p>
                <p className="text-lg font-semibold text-gray-400">30%</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-red-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-red-400 text-xl">📉</span>
                </div>
                <p className="text-sm text-gray-400">Bearish</p>
                <p className="text-lg font-semibold text-red-400">25%</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </MiniAppFrame>
  );
}
