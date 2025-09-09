import React, { useState } from 'react';
import { X, Bell, Lock } from 'lucide-react';
import ActionButton from './ActionButton';

export default function AlertConfig({ onClose, isPremium, onUpgrade }) {
  const [threshold, setThreshold] = useState(20);
  const [enabled, setEnabled] = useState(false);

  const handleSave = () => {
    if (!isPremium) {
      onUpgrade();
      return;
    }
    // Save alert configuration
    console.log('Alert saved:', { threshold, enabled });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass-card p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Gas Price Alerts
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isPremium && (
          <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 text-yellow-400 mb-2">
              <Lock className="w-4 h-4" />
              <span className="font-semibold">Premium Feature</span>
            </div>
            <p className="text-sm text-gray-300">
              Upgrade to set custom gas price alerts and get notified when prices drop.
            </p>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Alert when gas price drops below:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="5"
                max="100"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="flex-1"
                disabled={!isPremium}
              />
              <span className="text-sm font-semibold w-16">
                {threshold} Gwei
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm">Enable notifications</span>
            <button
              onClick={() => setEnabled(!enabled)}
              disabled={!isPremium}
              className={`w-12 h-6 rounded-full transition-colors ${
                enabled ? 'bg-blue-500' : 'bg-gray-600'
              } ${!isPremium ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                enabled ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <ActionButton variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </ActionButton>
          <ActionButton variant="primary" onClick={handleSave} className="flex-1">
            {isPremium ? 'Save Alert' : 'Upgrade & Save'}
          </ActionButton>
        </div>
      </div>
    </div>
  );
}