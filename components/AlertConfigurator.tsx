'use client';

import { useState } from 'react';
import { AlertConfiguratorProps, Alert } from '@/lib/types';
import { generateAlertId } from '@/lib/utils';
import { Bell, TrendingUp, MessageSquare } from 'lucide-react';

export function AlertConfigurator({ 
  onCreateAlert, 
  variant = 'priceChange', 
  cryptoOptions 
}: AlertConfiguratorProps) {
  const [selectedCrypto, setSelectedCrypto] = useState('');
  const [alertType, setAlertType] = useState<'price_PCT_change' | 'sentiment_threshold'>('price_PCT_change');
  const [threshold, setThreshold] = useState<number>(5);
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateAlert = async () => {
    if (!selectedCrypto || !threshold) return;

    setIsCreating(true);
    
    const newAlert: Partial<Alert> = {
      alertId: generateAlertId(),
      symbol: selectedCrypto,
      triggerCondition: alertType,
      thresholdValue: threshold,
      status: 'active',
      createdAt: new Date(),
    };

    try {
      await onCreateAlert(newAlert);
      // Reset form
      setSelectedCrypto('');
      setThreshold(5);
    } catch (error) {
      console.error('Error creating alert:', error);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Bell className="w-6 h-6 text-purple-400" />
        <h2 className="text-xl font-semibold text-white">Create Alert</h2>
      </div>

      {/* Alert Type Selection */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-300">Alert Type</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setAlertType('price_PCT_change')}
            className={`p-3 rounded-lg border transition-all duration-200 ${
              alertType === 'price_PCT_change'
                ? 'border-purple-400 bg-purple-400 bg-opacity-20'
                : 'border-gray-600 hover:border-gray-500'
            }`}
          >
            <TrendingUp className="w-5 h-5 mx-auto mb-2 text-purple-400" />
            <span className="text-sm text-white">Price Change</span>
          </button>
          
          <button
            onClick={() => setAlertType('sentiment_threshold')}
            className={`p-3 rounded-lg border transition-all duration-200 ${
              alertType === 'sentiment_threshold'
                ? 'border-purple-400 bg-purple-400 bg-opacity-20'
                : 'border-gray-600 hover:border-gray-500'
            }`}
          >
            <MessageSquare className="w-5 h-5 mx-auto mb-2 text-purple-400" />
            <span className="text-sm text-white">Sentiment</span>
          </button>
        </div>
      </div>

      {/* Cryptocurrency Selection */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-300">Cryptocurrency</label>
        <select
          value={selectedCrypto}
          onChange={(e) => setSelectedCrypto(e.target.value)}
          className="w-full p-3 bg-white bg-opacity-10 border border-gray-600 rounded-lg text-white focus:border-purple-400 focus:outline-none"
        >
          <option value="">Select a cryptocurrency</option>
          {cryptoOptions.map((crypto) => (
            <option key={crypto.symbol} value={crypto.symbol} className="bg-gray-800">
              {crypto.symbol}
            </option>
          ))}
        </select>
      </div>

      {/* Threshold Input */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-300">
          {alertType === 'price_PCT_change' ? 'Price Change Threshold (%)' : 'Sentiment Threshold'}
        </label>
        <input
          type="number"
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          min={alertType === 'price_PCT_change' ? 1 : -1}
          max={alertType === 'price_PCT_change' ? 100 : 1}
          step={alertType === 'price_PCT_change' ? 1 : 0.1}
          className="w-full p-3 bg-white bg-opacity-10 border border-gray-600 rounded-lg text-white focus:border-purple-400 focus:outline-none"
          placeholder={alertType === 'price_PCT_change' ? '5' : '0.5'}
        />
      </div>

      {/* Create Button */}
      <button
        onClick={handleCreateAlert}
        disabled={!selectedCrypto || !threshold || isCreating}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isCreating ? 'Creating Alert...' : 'Create Alert'}
      </button>
    </div>
  );
}
