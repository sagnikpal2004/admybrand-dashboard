'use client'

import { useState, useEffect } from 'react';
import { 
  DollarSignIcon, 
  UsersIcon, 
  TrendingUpIcon, 
  TargetIcon 
} from 'lucide-react';
import { Header } from '@/components/dashboard/header';
import { MetricsCard } from '@/components/dashboard/metrics-card';
import { 
  RevenueChart, 
  UserTrafficChart, 
  ChannelDistributionChart, 
  ConversionsChart 
} from '@/components/dashboard/charts';
import { DataTable } from '@/components/dashboard/data-table';
import { LoadingSkeleton } from '@/components/ui/skeleton';
import { generateMockData } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setData(generateMockData());
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Real-time updates simulation
  useEffect(() => {
    if (!data) return;

    const interval = setInterval(() => {
      setData(prev => ({
        ...prev,
        metrics: {
          ...prev.metrics,
          revenue: prev.metrics.revenue + Math.floor(Math.random() * 1000),
          users: prev.metrics.users + Math.floor(Math.random() * 10),
          conversions: prev.metrics.conversions + Math.floor(Math.random() * 5),
        }
      }));
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [data]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="p-6">
          <LoadingSkeleton />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="p-6 space-y-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-2"
        >
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back! 👋
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your campaigns today.
          </p>
        </motion.div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricsCard
            title="Total Revenue"
            value={data.metrics.revenue}
            change={data.metrics.growth}
            icon={DollarSignIcon}
            format="currency"
          />
          <MetricsCard
            title="Total Users"
            value={data.metrics.users}
            change={8.2}
            icon={UsersIcon}
          />
          <MetricsCard
            title="Conversions"
            value={data.metrics.conversions}
            change={15.3}
            icon={TargetIcon}
          />
          <MetricsCard
            title="Growth Rate"
            value={data.metrics.growth}
            change={2.1}
            icon={TrendingUpIcon}
            format="percentage"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <RevenueChart data={data.chartData.revenue} />
          <UserTrafficChart data={data.chartData.revenue} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ConversionsChart data={data.chartData.revenue} />
          <ChannelDistributionChart data={data.chartData.channelData} />
        </div>

        {/* Data Table */}
        <DataTable data={data.tableData} />

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center py-8 text-sm text-muted-foreground"
        >
          <p>© 2024 ADmyBRAND Insights. Built with Next.js and Tailwind CSS.</p>
        </motion.footer>
      </main>
    </div>
  );
}
