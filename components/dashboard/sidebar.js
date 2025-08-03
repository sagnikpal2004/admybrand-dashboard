'use client'

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  BarChartIcon,
  HomeIcon,
  TrendingUpIcon,
  UsersIcon,
  SettingsIcon,
  MenuIcon,
  XIcon,
  PieChartIcon,
  FileTextIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navigation = [
  { name: 'Overview', icon: HomeIcon, current: true },
  { name: 'Analytics', icon: BarChartIcon, current: false },
  { name: 'Reports', icon: FileTextIcon, current: false },
  { name: 'Campaigns', icon: TrendingUpIcon, current: false },
  { name: 'Audience', icon: UsersIcon, current: false },
  { name: 'Performance', icon: PieChartIcon, current: false },
  { name: 'Settings', icon: SettingsIcon, current: false },
];

export function Sidebar({ isOpen, onClose }) {
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {isOpen && !isLargeScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          x: (isOpen || isLargeScreen) ? 0 : -280 
        }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-72 bg-white border-r",
          "lg:static lg:translate-x-0"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex items-center gap-2 px-6 py-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
              <BarChartIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ADmyBRAND
              </h1>
              <p className="text-xs text-muted-foreground">Insights</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Button
                  variant={item.current ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 mb-1",
                    item.current && "bg-primary/10 text-primary"
                  )}
                  onClick={onClose}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Button>
              </motion.div>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-6 border-t">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-medium">
                SA
              </div>
              <div>
                <p className="text-sm font-medium">Sagnik Admin</p>
                <p className="text-xs text-muted-foreground">admin@admybrand.com</p>
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
