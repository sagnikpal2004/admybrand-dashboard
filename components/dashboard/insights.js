'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { TrendingUpIcon, TrendingDownIcon } from "lucide-react";

export function InsightsPanel() {
  const insights = [
    {
      title: "Top Performing Channel",
      value: "Organic Search",
      change: "+35%",
      trend: "up",
      description: "Driving most of your qualified traffic"
    },
    {
      title: "Best Converting Campaign",
      value: "Holiday Promotion",
      change: "+567%",
      trend: "up",
      description: "Highest ROI this quarter"
    },
    {
      title: "Optimization Opportunity",
      value: "Mobile Experience",
      change: "-12%",
      trend: "down",
      description: "Mobile conversion rate needs attention"
    },
    {
      title: "Recommended Action",
      value: "Increase Budget",
      change: "+25%",
      trend: "up",
      description: "For Social Media campaigns"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>AI Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {insights.map((insight, index) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="p-3 rounded-lg bg-muted/50 space-y-2"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{insight.title}</p>
                <div className={`flex items-center space-x-1 text-xs ${
                  insight.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {insight.trend === 'up' ? (
                    <TrendingUpIcon className="h-3 w-3" />
                  ) : (
                    <TrendingDownIcon className="h-3 w-3" />
                  )}
                  <span>{insight.change}</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-primary">{insight.value}</p>
              <p className="text-xs text-muted-foreground">{insight.description}</p>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function QuickActions() {
  const actions = [
    { label: "Export Report", icon: "📊" },
    { label: "Create Campaign", icon: "🚀" },
    { label: "Schedule Report", icon: "📅" },
    { label: "View Alerts", icon: "🔔" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {actions.map((action, index) => (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full p-3 text-left rounded-lg hover:bg-muted/50 transition-colors flex items-center space-x-3"
            >
              <span className="text-lg">{action.icon}</span>
              <span className="text-sm font-medium">{action.label}</span>
            </motion.button>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}
