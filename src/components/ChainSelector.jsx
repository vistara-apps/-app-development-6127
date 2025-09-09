import React from 'react';
import { ChevronDown } from 'lucide-react';

const chains = [
  { id: 'ethereum', name: 'Ethereum', icon: '⟠' },
  { id: 'polygon', name: 'Polygon', icon: '⬟' },
  { id: 'arbitrum', name: 'Arbitrum', icon: '🔷' },
  { id: 'optimism', name: 'Optimism', icon: '🔴' },
  { id: 'base', name: 'Base', icon: '🔵' },
];

export default function ChainSelector({ selectedChain, onChainChange }) {
  const selectedChainData = chains.find(chain => chain.id === selectedChain);

  return (
    <div className="glass-card p-4">
      <label className="block text-sm font-medium mb-3">Select Chain</label>
      <div className="relative">
        <select
          value={selectedChain}
          onChange={(e) => onChainChange(e.target.value)}
          className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 pr-10 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
        >
          {chains.map(chain => (
            <option key={chain.id} value={chain.id} className="bg-gray-800 text-white">
              {chain.icon} {chain.name}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}