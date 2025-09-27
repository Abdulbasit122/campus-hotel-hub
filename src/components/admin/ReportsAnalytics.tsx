import React, { useState } from 'react';
import { BarChart3, Download, Calendar, TrendingUp, Users, Home, DollarSign, MessageSquare } from 'lucide-react';

const ReportsAnalytics: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // Mock data for charts - in a real app, this would come from an API
  const occupancyData = [
    { month: 'Aug', occupied: 1420, available: 80 },
    { month: 'Sep', occupied: 1435, available: 65 },
    { month: 'Oct', occupied: 1445, available: 55 },
    { month: 'Nov', occupied: 1420, available: 80 },
    { month: 'Dec', occupied: 1438, available: 62 },
    { month: 'Jan', occupied: 1450, available: 50 }
  ];

  const revenueData = [
    { month: 'Aug', revenue: 6420000 },
    { month: 'Sep', revenue: 6580000 },
    { month: 'Oct', revenue: 6640000 },
    { month: 'Nov', revenue: 6520000 },
    { month: 'Dec', revenue: 6600000 },
    { month: 'Jan', revenue: 6670000 }
  ];

  const complaintsByType = [
    { type: 'Room Issues', count: 45, percentage: 35 },
    { type: 'Mess Issues', count: 32, percentage: 25 },
    { type: 'Facilities', count: 28, percentage: 22 },
    { type: 'Other', count: 23, percentage: 18 }
  ];

  const keyMetrics = [
    {
      title: 'Total Revenue',
      value: '₹66.7L',
      change: '+8.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Occupancy Rate',
      value: '96.7%',
      change: '+2.1%',
      trend: 'up',
      icon: Home,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Student Satisfaction',
      value: '87%',
      change: '+5.3%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Resolution Rate',
      value: '92%',
      change: '+1.8%',
      trend: 'up',
      icon: MessageSquare,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <div className="bg-purple-600 p-3 rounded-lg">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
              <p className="text-gray-600">Comprehensive insights and data analysis</p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
              <Download className="h-5 w-5" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {keyMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className={`${metric.bgColor} p-6 rounded-xl border border-gray-100`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                  <p className={`text-2xl font-bold ${metric.color} mt-1`}>{metric.value}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    <span className="text-sm font-medium text-green-600">{metric.change}</span>
                    <span className="text-sm text-gray-500 ml-1">vs last {selectedPeriod}</span>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <Icon className={`h-6 w-6 ${metric.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Room Occupancy Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-800">Room Occupancy Trend</h2>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span className="text-sm text-gray-600">Occupied</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-gray-300 rounded"></div>
                <span className="text-sm text-gray-600">Available</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            {occupancyData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-gray-600">{data.month}</div>
                <div className="flex-1 flex bg-gray-200 rounded-full h-6 overflow-hidden">
                  <div
                    className="bg-blue-500 flex items-center justify-center text-xs text-white font-medium"
                    style={{ width: `${(data.occupied / 1500) * 100}%` }}
                  >
                    {data.occupied}
                  </div>
                  <div
                    className="bg-gray-300 flex items-center justify-center text-xs text-gray-700 font-medium"
                    style={{ width: `${(data.available / 1500) * 100}%` }}
                  >
                    {data.available}
                  </div>
                </div>
                <div className="text-sm font-medium text-gray-800">
                  {((data.occupied / (data.occupied + data.available)) * 100).toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-6">Revenue Trend</h2>
          <div className="space-y-4">
            {revenueData.map((data, index) => {
              const maxRevenue = Math.max(...revenueData.map(d => d.revenue));
              const percentage = (data.revenue / maxRevenue) * 100;
              
              return (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-12 text-sm font-medium text-gray-600">{data.month}</div>
                  <div className="flex-1 relative">
                    <div className="bg-gray-200 rounded-full h-6">
                      <div
                        className="bg-green-500 h-6 rounded-full flex items-center justify-end pr-3"
                        style={{ width: `${percentage}%` }}
                      >
                        <span className="text-xs text-white font-medium">
                          ₹{(data.revenue / 100000).toFixed(1)}L
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-800 w-16 text-right">
                    +{index > 0 ? ((data.revenue - revenueData[index - 1].revenue) / revenueData[index - 1].revenue * 100).toFixed(1) : '0'}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Complaints by Type */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-6">Complaints by Category</h2>
          <div className="space-y-4">
            {complaintsByType.map((complaint, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded ${
                    index === 0 ? 'bg-red-500' :
                    index === 1 ? 'bg-orange-500' :
                    index === 2 ? 'bg-blue-500' : 'bg-gray-500'
                  }`}></div>
                  <span className="font-medium text-gray-700">{complaint.type}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        index === 0 ? 'bg-red-500' :
                        index === 1 ? 'bg-orange-500' :
                        index === 2 ? 'bg-blue-500' : 'bg-gray-500'
                      }`}
                      style={{ width: `${complaint.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12">{complaint.count}</span>
                  <span className="text-sm text-gray-500 w-8">{complaint.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Insights */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-6">Key Insights</h2>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
              <div className="flex items-center space-x-2 mb-1">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-800">Revenue Growth</span>
              </div>
              <p className="text-sm text-green-700">
                Monthly revenue increased by 8.2% compared to last month, primarily due to improved occupancy rates.
              </p>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
              <div className="flex items-center space-x-2 mb-1">
                <Home className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-blue-800">High Occupancy</span>
              </div>
              <p className="text-sm text-blue-700">
                Occupancy rate reached 96.7%, the highest in the past 6 months. Consider room expansion plans.
              </p>
            </div>

            <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-orange-400">
              <div className="flex items-center space-x-2 mb-1">
                <MessageSquare className="h-5 w-5 text-orange-600" />
                <span className="font-medium text-orange-800">Complaint Resolution</span>
              </div>
              <p className="text-sm text-orange-700">
                Room-related complaints decreased by 15% after implementing the new maintenance schedule.
              </p>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-400">
              <div className="flex items-center space-x-2 mb-1">
                <Calendar className="h-5 w-5 text-purple-600" />
                <span className="font-medium text-purple-800">Seasonal Trends</span>
              </div>
              <p className="text-sm text-purple-700">
                Mess complaints typically peak during exam periods. Plan additional quality checks accordingly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsAnalytics;