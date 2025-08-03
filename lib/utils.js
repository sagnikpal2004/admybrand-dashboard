import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatNumber(number) {
  return new Intl.NumberFormat('en-US').format(number);
}

export function formatPercentage(percentage) {
  return `${percentage > 0 ? '+' : ''}${percentage.toFixed(1)}%`;
}

export function generateMockData() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return {
    metrics: {
      revenue: 847250,
      users: 128436,
      conversions: 15847,
      growth: 12.5
    },
    chartData: {
      revenue: months.map((month, index) => ({
        month,
        revenue: Math.floor(Math.random() * 100000) + 50000,
        users: Math.floor(Math.random() * 15000) + 8000,
        conversions: Math.floor(Math.random() * 2000) + 1000
      })),
      channelData: [
        { name: 'Organic Search', value: 35, color: '#3b82f6' },
        { name: 'Social Media', value: 28, color: '#8b5cf6' },
        { name: 'Direct', value: 20, color: '#10b981' },
        { name: 'Email', value: 12, color: '#f59e0b' },
        { name: 'Paid Ads', value: 5, color: '#ef4444' }
      ],
      deviceData: [
        { device: 'Desktop', sessions: 45, conversions: 8.2 },
        { device: 'Mobile', sessions: 42, conversions: 6.8 },
        { device: 'Tablet', sessions: 13, conversions: 5.4 }
      ]
    },
    tableData: [
      { id: 1, campaign: 'Summer Sale 2024', channel: 'Google Ads', impressions: 125000, clicks: 3250, conversions: 284, cost: 5420, roi: '+425%' },
      { id: 2, campaign: 'Brand Awareness Q3', channel: 'Facebook', impressions: 89000, clicks: 2100, conversions: 156, cost: 3200, roi: '+312%' },
      { id: 3, campaign: 'Holiday Promotion', channel: 'Instagram', impressions: 67000, clicks: 1890, conversions: 198, cost: 2800, roi: '+567%' },
      { id: 4, campaign: 'Product Launch', channel: 'LinkedIn', impressions: 45000, clicks: 980, conversions: 87, cost: 2100, roi: '+245%' },
      { id: 5, campaign: 'Retargeting Campaign', channel: 'Google Display', impressions: 156000, clicks: 4200, conversions: 367, cost: 6800, roi: '+489%' },
      { id: 6, campaign: 'Email Newsletter', channel: 'Email', impressions: 23000, clicks: 1250, conversions: 145, cost: 450, roi: '+623%' },
      { id: 7, campaign: 'SEO Content Push', channel: 'Organic', impressions: 89000, clicks: 5600, conversions: 420, cost: 1200, roi: '+891%' },
      { id: 8, campaign: 'Influencer Collab', channel: 'Social', impressions: 34000, clicks: 890, conversions: 67, cost: 1800, roi: '+178%' }
    ]
  };
}
