'use client'

import { useState, useEffect } from 'react';
import { 
  DollarSignIcon, 
  UsersIcon, 
  TrendingUpIcon, 
  TargetIcon 
} from 'lucide-react';
import { Sidebar } from '@/components/dashboard/sidebar';
import { Header } from '@/components/dashboard/header';
import { MetricsCard } from '@/components/dashboard/metrics-card';
import { 
  RevenueChart, 
  UserTrafficChart, 
  ChannelDistributionChart, 
  ConversionsChart 
} from '@/components/dashboard/charts';
import { DataTable } from '@/components/dashboard/data-table';
import { InsightsPanel, QuickActions } from '@/components/dashboard/insights';
import { LoadingSkeleton } from '@/components/ui/skeleton';
import { generateMockData } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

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
    }, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, [data]);

  if (isLoading) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
        <div className="flex-1 flex flex-col">
          <Header onMenuClick={toggleSidebar} isMenuOpen={isSidebarOpen} />
          <main className="flex-1 p-6">
            <LoadingSkeleton />
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      
      <div className="flex-1 flex flex-col lg:ml-0 ml-0">
        <Header onMenuClick={toggleSidebar} isMenuOpen={isSidebarOpen} />
        
        <main className="flex-1 overflow-auto p-6 space-y-6">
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
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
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

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            
            {/* Charts Section - Takes up 3 columns */}
            <div className="xl:col-span-3 space-y-6">
              {/* Revenue Chart - Full Width */}
              <RevenueChart data={data.chartData.revenue} />
              
              {/* Two Charts Side by Side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <UserTrafficChart data={data.chartData.revenue} />
                <ChannelDistributionChart data={data.chartData.channelData} />
              </div>
              
              {/* Conversions Chart */}
              <ConversionsChart data={data.chartData.revenue} />
              
              {/* Data Table */}
              <DataTable data={data.tableData} />
            </div>

            {/* Sidebar Widgets - Takes up 1 column */}
            <div className="xl:col-span-1 space-y-6">
              <InsightsPanel />
              <QuickActions />
            </div>
          </div>

          {/* Additional Stats Overview */}
          <div className="grid grid-cols-1">
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3">
                  <div className="h-2"></div> {/* Spacer */}
                </div>
                <div className="lg:col-span-1">
                  <div className="h-2"></div> {/* Spacer */}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-center py-8 text-sm text-muted-foreground border-t"
          >
            <p>© 2024 ADmyBRAND Insights. Built with Next.js, Tailwind CSS, and Recharts.</p>
          </motion.footer>
        </main>
      </div>
    </div>
  );
}
