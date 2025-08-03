'use client'

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarIcon, RefreshCwIcon } from "lucide-react";
import { motion } from "framer-motion";

export function DateRangePicker() {
  const [selectedRange, setSelectedRange] = useState('7d');
  
  const ranges = [
    { label: '7 Days', value: '7d' },
    { label: '30 Days', value: '30d' },
    { label: '90 Days', value: '90d' },
    { label: 'This Year', value: '1y' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="flex items-center space-x-2"
    >
      <div className="flex items-center bg-muted rounded-lg p-1">
        {ranges.map((range) => (
          <Button
            key={range.value}
            variant={selectedRange === range.value ? "default" : "ghost"}
            size="sm"
            onClick={() => setSelectedRange(range.value)}
            className="text-xs"
          >
            {range.label}
          </Button>
        ))}
      </div>
      
      <Button variant="outline" size="icon" className="h-9 w-9">
        <CalendarIcon className="h-4 w-4" />
      </Button>
      
      <Button variant="outline" size="icon" className="h-9 w-9">
        <RefreshCwIcon className="h-4 w-4" />
      </Button>
    </motion.div>
  );
}

export function StatsOverview() {
  const stats = [
    { label: 'Total Campaigns', value: '24', change: '+3 this month' },
    { label: 'Active Users', value: '2,847', change: '+12% vs last week' },
    { label: 'Avg. Session Duration', value: '4:32', change: '+0:45 vs last week' },
    { label: 'Bounce Rate', value: '34.2%', change: '-2.1% vs last week' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.9 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Additional Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="p-3 rounded-lg bg-muted/50"
              >
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="text-xs text-green-600">{stat.change}</p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
