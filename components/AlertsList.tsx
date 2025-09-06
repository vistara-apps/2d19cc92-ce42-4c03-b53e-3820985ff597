'use client';

import { Alert } from '@/lib/types';
import { Bell, Clock, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AlertsListProps {
  alerts: Alert[];
  onToggleAlert: (alertId: string) => void;
  onDeleteAlert: (alertId: string) => void;
}

export function AlertsList({ alerts, onToggleAlert, onDeleteAlert }: AlertsListProps) {
  const getStatusIcon = (status: Alert['status']) => {
    switch (status) {
      case 'active':
        return <Bell className="w-4 h-4 text-green-400" />;
      case 'triggered':
        return <CheckCircle className="w-4 h-4 text-orange-400" />;
      case 'disabled':
        return <XCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: Alert['status']) => {
    switch (status) {
      case 'active':
        return 'border-green-400 bg-green-400 bg-opacity-10';
      case 'triggered':
        return 'border-orange-400 bg-orange-400 bg-opacity-10';
      case 'disabled':
        return 'border-gray-400 bg-gray-400 bg-opacity-10';
    }
  };

  if (alerts.length === 0) {
    return (
      <div className="glass-card p-6 text-center">
        <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-white mb-2">No Alerts Set</h3>
        <p className="text-gray-400">Create your first alert to get started with real-time notifications.</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <Bell className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold text-white">Active Alerts</h3>
        <span className="bg-purple-400 bg-opacity-20 text-purple-400 text-xs px-2 py-1 rounded-full">
          {alerts.filter(a => a.status === 'active').length}
        </span>
      </div>
      
      <div className="space-y-3">
        {alerts.map((alert) => (
          <div 
            key={alert.alertId} 
            className={cn(
              'p-4 rounded-lg border transition-all duration-200',
              getStatusColor(alert.status)
            )}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                {getStatusIcon(alert.status)}
                <div>
                  <p className="font-medium text-white">{alert.symbol}</p>
                  <p className="text-sm text-gray-400 capitalize">
                    {alert.triggerCondition.replace('_', ' ')}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onToggleAlert(alert.alertId)}
                  className="text-sm px-3 py-1 rounded-md bg-white bg-opacity-10 hover:bg-opacity-20 transition-all duration-200"
                >
                  {alert.status === 'active' ? 'Pause' : 'Resume'}
                </button>
                <button
                  onClick={() => onDeleteAlert(alert.alertId)}
                  className="text-sm px-3 py-1 rounded-md bg-red-500 bg-opacity-20 text-red-400 hover:bg-opacity-30 transition-all duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">
                Threshold: {alert.thresholdValue}
                {alert.triggerCondition === 'price_PCT_change' ? '%' : ''}
              </span>
              <div className="flex items-center gap-1 text-gray-400">
                <Clock className="w-3 h-3" />
                <span>{new Date(alert.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
