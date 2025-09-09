import React from 'react';
import { Activity, Zap, Clock } from 'lucide-react';

export default function GasPriceDisplay({ gasData, selectedChain, recommendation }) {
  const formatPrice = (price) => `${price.toFixed(1)} Gwei`;

  return (
    <div className="space-y-4">
      {/* Current Gas Price */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Current Gas Price</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-400">Live</span>
          </div>
        </div>
        
        <div className="text-center mb-4">
          <div className="text-3xl font-bold text-blue-400 mb-1">
            {formatPrice(gasData.average)}
          </div>
          <div className="text-sm text-gray-400 capitalize">{selectedChain}</div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-sm">
          <div>
            <div className="text-green-400 font-semibold">{formatPrice(gasData.low)}</div>
            <div className="text-gray-400">Slow</div>
          </div>
          <div>
            <div className="text-yellow-400 font-semibold">{formatPrice(gasData.average)}</div>
            <div className="text-gray-400">Standard</div>
          </div>
          <div>
            <div className="text-red-400 font-semibold">{formatPrice(gasData.high)}</div>
            <div className="text-gray-400">Fast</div>
          </div>
        </div>
      </div>

      {/* Recommendation */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-3">
          <Activity className="w-5 h-5 text-blue-400" />
          <div>
            <div className={`font-semibold ${recommendation.color}`}>
              {recommendation.level} Network Activity
            </div>
            <div className="text-sm text-gray-400">{recommendation.advice}</div>
          </div>
        </div>
      </div>

      {/* Transaction Cost Estimate */}
      <div className="glass-card p-4">
        <h4 className="font-semibold mb-3 flex items-center gap-2">
          <Zap className="w-4 h-4" />
          Estimated Costs
        </h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Simple Transfer</span>
            <span>${(gasData.average * 21000 * 0.000000001 * 2000).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Token Swap</span>
            <span>${(gasData.average * 150000 * 0.000000001 * 2000).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">NFT Mint</span>
            <span>${(gasData.average * 100000 * 0.000000001 * 2000).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}