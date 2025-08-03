'use client'

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ChevronUpIcon, 
  ChevronDownIcon,
  SearchIcon,
  DownloadIcon,
  FilterIcon
} from "lucide-react";
import { motion } from "framer-motion";

export function DataTable({ data, title = "Campaign Performance" }) {
  const [sortColumn, setSortColumn] = useState('');
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const filteredData = useMemo(() => {
    return data.filter(item =>
      Object.values(item).some(value =>
        value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [data, searchTerm]);

  const sortedData = useMemo(() => {
    if (!sortColumn) return filteredData;
    
    return [...filteredData].sort((a, b) => {
      let aVal = a[sortColumn];
      let bVal = b[sortColumn];
      
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      
      if (sortDirection === 'asc') {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      }
    });
  }, [filteredData, sortColumn, sortDirection]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedData, currentPage]);

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const SortIcon = ({ column }) => {
    if (sortColumn !== column) return null;
    return sortDirection === 'asc' ? 
      <ChevronUpIcon className="h-4 w-4" /> : 
      <ChevronDownIcon className="h-4 w-4" />;
  };

  const exportToCsv = () => {
    const headers = Object.keys(data[0]).join(',');
    const csv = [
      headers,
      ...data.map(row => Object.values(row).join(','))
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'campaign-data.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="col-span-full"
    >
      <Card>
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <CardTitle>{title}</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={exportToCsv}>
                <DownloadIcon className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              <Button variant="outline" size="sm">
                <FilterIcon className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search campaigns..."
              className="w-full pl-10 pr-4 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-medium">
                    <button
                      className="flex items-center space-x-1 hover:text-primary"
                      onClick={() => handleSort('campaign')}
                    >
                      <span>Campaign</span>
                      <SortIcon column="campaign" />
                    </button>
                  </th>
                  <th className="text-left p-3 font-medium">
                    <button
                      className="flex items-center space-x-1 hover:text-primary"
                      onClick={() => handleSort('channel')}
                    >
                      <span>Channel</span>
                      <SortIcon column="channel" />
                    </button>
                  </th>
                  <th className="text-right p-3 font-medium">
                    <button
                      className="flex items-center space-x-1 hover:text-primary ml-auto"
                      onClick={() => handleSort('impressions')}
                    >
                      <span>Impressions</span>
                      <SortIcon column="impressions" />
                    </button>
                  </th>
                  <th className="text-right p-3 font-medium">
                    <button
                      className="flex items-center space-x-1 hover:text-primary ml-auto"
                      onClick={() => handleSort('clicks')}
                    >
                      <span>Clicks</span>
                      <SortIcon column="clicks" />
                    </button>
                  </th>
                  <th className="text-right p-3 font-medium">
                    <button
                      className="flex items-center space-x-1 hover:text-primary ml-auto"
                      onClick={() => handleSort('conversions')}
                    >
                      <span>Conversions</span>
                      <SortIcon column="conversions" />
                    </button>
                  </th>
                  <th className="text-right p-3 font-medium">
                    <button
                      className="flex items-center space-x-1 hover:text-primary ml-auto"
                      onClick={() => handleSort('cost')}
                    >
                      <span>Cost</span>
                      <SortIcon column="cost" />
                    </button>
                  </th>
                  <th className="text-right p-3 font-medium">
                    <button
                      className="flex items-center space-x-1 hover:text-primary ml-auto"
                      onClick={() => handleSort('roi')}
                    >
                      <span>ROI</span>
                      <SortIcon column="roi" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((row) => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b hover:bg-muted/50 transition-colors"
                  >
                    <td className="p-3 font-medium">{row.campaign}</td>
                    <td className="p-3">
                      <span className="px-2 py-1 rounded-full text-xs bg-primary/10 text-primary">
                        {row.channel}
                      </span>
                    </td>
                    <td className="p-3 text-right">{row.impressions.toLocaleString()}</td>
                    <td className="p-3 text-right">{row.clicks.toLocaleString()}</td>
                    <td className="p-3 text-right">{row.conversions}</td>
                    <td className="p-3 text-right">${row.cost.toLocaleString()}</td>
                    <td className="p-3 text-right">
                      <span className="text-green-600 font-medium">{row.roi}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-muted-foreground">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length} results
              </p>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                {[...Array(totalPages)].map((_, i) => (
                  <Button
                    key={i + 1}
                    variant={currentPage === i + 1 ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
