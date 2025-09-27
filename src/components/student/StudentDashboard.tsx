import React, { useState } from 'react';
import { Home, Calendar, MessageSquare, User as UserIcon, CreditCard } from 'lucide-react';
import Navbar from '../common/Navbar';
import StudentOverview from './StudentOverview';
import RoomStatus from './RoomStatus';
import MessMenu from './MessMenu';
import ComplaintSystem from './ComplaintSystem';
import StudentProfile from './StudentProfile';
import { User } from '../../types/user';

interface StudentDashboardProps {
  user: User;
  onLogout: () => void;
}

type TabType = 'overview' | 'room' | 'mess' | 'complaints' | 'profile';

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const tabs = [
    { id: 'overview', name: 'Dashboard', icon: Home },
    { id: 'room', name: 'Room Status', icon: CreditCard },
    { id: 'mess', name: 'Mess Menu', icon: Calendar },
    { id: 'complaints', name: 'Complaints', icon: MessageSquare },
    { id: 'profile', name: 'Profile', icon: UserIcon },
  ] as const;

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <StudentOverview user={user} />;
      case 'room':
        return <RoomStatus user={user} />;
      case 'mess':
        return <MessMenu />;
      case 'complaints':
        return <ComplaintSystem user={user} />;
      case 'profile':
        return <StudentProfile user={user} />;
      default:
        return <StudentOverview user={user} />;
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

export default StudentDashboard;