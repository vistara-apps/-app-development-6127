// Mock gas data for different chains
export const mockGasData = {
  ethereum: {
    low: 15.2,
    average: 25.8,
    high: 45.6,
    median: 23.1,
    estimated_base_fee: 18.4,
    priority_fee_high: 2.5,
    priority_fee_low: 1.0
  },
  polygon: {
    low: 1.2,
    average: 2.5,
    high: 4.8,
    median: 2.1,
    estimated_base_fee: 1.8,
    priority_fee_high: 0.5,
    priority_fee_low: 0.1
  },
  arbitrum: {
    low: 0.8,
    average: 1.5,
    high: 3.2,
    median: 1.3,
    estimated_base_fee: 1.1,
    priority_fee_high: 0.3,
    priority_fee_low: 0.05
  },
  optimism: {
    low: 0.5,
    average: 1.2,
    high: 2.8,
    median: 1.0,
    estimated_base_fee: 0.8,
    priority_fee_high: 0.2,
    priority_fee_low: 0.03
  },
  base: {
    low: 0.3,
    average: 0.8,
    high: 1.9,
    median: 0.7,
    estimated_base_fee: 0.5,
    priority_fee_high: 0.15,
    priority_fee_low: 0.02
  }
};

// Generate mock historical data
export function generateHistoricalData(period) {
  const dataPoints = period === '24h' ? 24 : period === '7d' ? 7 : 30;
  const timeUnit = period === '24h' ? 'hour' : 'day';
  
  const data = [];
  const basePrice = 25;
  
  for (let i = dataPoints - 1; i >= 0; i--) {
    const variation = (Math.random() - 0.5) * 20;
    const price = Math.max(5, basePrice + variation + Math.sin(i / 3) * 10);
    
    let timeLabel;
    if (period === '24h') {
      const hour = new Date().getHours() - i;
      timeLabel = `${((hour + 24) % 24).toString().padStart(2, '0')}:00`;
    } else if (period === '7d') {
      const date = new Date();
      date.setDate(date.getDate() - i);
      timeLabel = date.toLocaleDateString('en', { weekday: 'short' });
    } else {
      const date = new Date();
      date.setDate(date.getDate() - i);
      timeLabel = date.toLocaleDateString('en', { month: 'short', day: 'numeric' });
    }
    
    data.push({
      time: timeLabel,
      price: price
    });
  }
  
  return data.reverse();
}