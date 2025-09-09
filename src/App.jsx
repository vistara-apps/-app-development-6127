import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, TrendingUp, Clock, Settings, Bell } from 'lucide-react';
import ChainSelector from './components/ChainSelector';
import GasPriceDisplay from './components/GasPriceDisplay';
import Chart from './components/Chart';
import AlertConfig from './components/AlertConfig';
import ActionButton from './components/ActionButton';
import { usePaymentContext } from './hooks/usePaymentContext';
import { mockGasData, generateHistoricalData } from './utils/mockData';

function App() {
  const [selectedChain, setSelectedChain] = useState('ethereum');
  const [gasData, setGasData] = useState(mockGasData.ethereum);
  const [historicalData, setHistoricalData] = useState([]);
  const [timePeriod, setTimePeriod] = useState('24h');
  const [showAlerts, setShowAlerts] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const { createSession } = usePaymentContext();

  useEffect(() => {
    setGasData(mockGasData[selectedChain]);
    setHistoricalData(generateHistoricalData(timePeriod));
  }, [selectedChain, timePeriod]);

  useEffect(() => {
    const interval = setInterval(() => {
      setGasData(prev => ({
        ...prev,
        low: Math.max(1, prev.low + (Math.random() - 0.5) * 2),
        average: Math.max(1, prev.average + (Math.random() - 0.5) * 3),
        high: Math.max(1, prev.high + (Math.random() - 0.5) * 5),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleUpgrade = async () => {
    try {
      await createSession();
      setIsPremium(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const getRecommendation = () => {
    const avg = gasData.average;
    if (avg < 20) return { level: 'Low', color: 'text-green-400', advice: 'Great time to transact!' };
    if (avg < 50) return { level: 'Medium', color: 'text-yellow-400', advice: 'Moderate fees expected' };
    return { level: 'High', color: 'text-red-400', advice: 'Consider waiting for lower fees' };
  };

  const recommendation = getRecommendation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold gradient-text">GasWise</h1>
              <p className="text-gray-300 text-sm">Transact cheaper and smarter</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowAlerts(!showAlerts)}
              className="p-2 glass-card hover:bg-white/20 transition-colors rounded-lg"
            >
              <Bell className="w-5 h-5" />
            </button>
            <ConnectButton />
          </div>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Gas Price Cards */}
          <div className="lg:col-span-1 space-y-4">
            <ChainSelector 
              selectedChain={selectedChain} 
              onChainChange={setSelectedChain} 
            />
            
            <GasPriceDisplay 
              gasData={gasData} 
              selectedChain={selectedChain}
              recommendation={recommendation}
            />

            {/* Premium Features Card */}
            {!isPremium && (
              <div className="glass-card p-4">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Premium Features
                </h3>
                <ul className="text-sm text-gray-300 space-y-1 mb-3">
                  <li>• Cross-chain comparisons</li>
                  <li>• Custom alerts</li>
                  <li>• Advanced analytics</li>
                </ul>
                <ActionButton 
                  variant="primary"
                  onClick={handleUpgrade}
                  className="w-full"
                >
                  Upgrade - $0.001
                </ActionButton>
              </div>
            )}
          </div>

          {/* Right Column - Chart and Analysis */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass-card p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Gas Fee Trends
                </h2>
                <div className="flex gap-2">
                  {['24h', '7d', '30d'].map(period => (
                    <button
                      key={period}
                      onClick={() => setTimePeriod(period)}
                      className={`px-3 py-1 rounded-md text-sm transition-colors ${
                        timePeriod === period 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
              <Chart data={historicalData} />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="glass-card p-4 text-center">
                <Clock className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                <div className="text-lg font-bold">{gasData.average.toFixed(1)}</div>
                <div className="text-xs text-gray-400">Avg Gas (Gwei)</div>
              </div>
              <div className="glass-card p-4 text-center">
                <TrendingUp className="w-6 h-6 mx-auto mb-2 text-green-400" />
                <div className="text-lg font-bold">{gasData.low.toFixed(1)}</div>
                <div className="text-xs text-gray-400">Low (Gwei)</div>
              </div>
              <div className="glass-card p-4 text-center">
                <Zap className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
                <div className="text-lg font-bold">{gasData.high.toFixed(1)}</div>
                <div className="text-xs text-gray-400">High (Gwei)</div>
              </div>
              <div className="glass-card p-4 text-center">
                <div className={`w-6 h-6 mx-auto mb-2 rounded-full ${
                  recommendation.level === 'Low' ? 'bg-green-400' :
                  recommendation.level === 'Medium' ? 'bg-yellow-400' : 'bg-red-400'
                }`}></div>
                <div className="text-lg font-bold">{recommendation.level}</div>
                <div className="text-xs text-gray-400">Network Load</div>
              </div>
            </div>
          </div>
        </div>

        {/* Alert Configuration */}
        {showAlerts && (
          <AlertConfig 
            onClose={() => setShowAlerts(false)}
            isPremium={isPremium}
            onUpgrade={handleUpgrade}
          />
        )}
      </div>
    </div>
  );
}

export default App;