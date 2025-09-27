import React, { useState } from 'react';
import { LayoutDashboard, Home, Users, DollarSign, MessageSquare, BarChart3, Settings } from 'lucide-react';
import Navbar from '../common/Navbar';
import AdminOverview from './AdminOverview';
import RoomManagement from './RoomManagement';
import StudentManagement from './StudentManagement';
import FeeManagement from './FeeManagement';
import ComplaintManagement from './ComplaintManagement';
import ReportsAnalytics from './ReportsAnalytics';
import { User } from '../../types/user';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

type TabType = 'overview' | 'rooms' | 'students' | 'fees' | 'complaints' | 'reports' | 'settings';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const tabs = [
    { id: 'overview', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'rooms', name: 'Rooms', icon: Home },
    { id: 'students', name: 'Students', icon: Users },
    { id: 'fees', name: 'Fee Management', icon: DollarSign },
    { id: 'complaints', name: 'Complaints', icon: MessageSquare },
    { id: 'reports', name: 'Reports', icon: BarChart3 },
    { id: 'settings', name: 'Settings', icon: Settings },
  ] as const;

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <AdminOverview />;
      case 'rooms':
        return <RoomManagement />;
      case 'students':
        return <StudentManagement />;
      case 'fees':
        return <FeeManagement />;
      case 'complaints':
        return <ComplaintManagement />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'settings':
        return <div className="text-center py-12"><h2 className="text-xl text-gray-600">Settings panel coming soon...</h2></div>;
      default:
        return <AdminOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Navbar user={user} onLogout={onLogout} />

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white/8 backdrop-blur-sm shadow-lg min-h-screen border-r border-white/10">
          <div className="p-6">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === tab.id
                        ? 'bg-white text-gray-800'
                        : 'text-gray-700 hover:bg-white/10'
                      }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="rounded-2xl p-6 bg-white/6 backdrop-blur-md border border-white/10 shadow-sm">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;