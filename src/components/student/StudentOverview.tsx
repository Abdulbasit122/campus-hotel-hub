import React from 'react';
import { Home, Calendar, MessageSquare, DollarSign, CheckCircle, AlertCircle } from 'lucide-react';
import { User } from '../../types/user';

interface StudentOverviewProps {
  user: User;
}

const StudentOverview: React.FC<StudentOverviewProps> = ({ user }) => {
  const stats = [
    {
      title: 'Room Status',
      value: 'Active',
      icon: Home,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700'
    },
    {
      title: 'Pending Complaints',
      value: '2',
      icon: MessageSquare,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700'
    },
    {
      title: 'Fee Status',
      value: 'Paid',
      icon: DollarSign,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      title: 'Mess Enrolled',
      value: 'Yes',
      icon: Calendar,
      color: 'bg-teal-500',
      bgColor: 'bg-teal-50',
      textColor: 'text-teal-700'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      title: 'Room fee payment received',
      time: '2 hours ago',
      type: 'success',
      icon: CheckCircle
    },
    {
      id: 2,
      title: 'Complaint #CH001 resolved',
      time: '5 hours ago',
      type: 'success',
      icon: CheckCircle
    },
    {
      id: 3,
      title: 'New mess menu updated',
      time: '1 day ago',
      type: 'info',
      icon: Calendar
    },
    {
      id: 4,
      title: 'Maintenance scheduled for your floor',
      time: '2 days ago',
      type: 'warning',
      icon: AlertCircle
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Hostel Committee Meeting',
      date: '2025-01-15',
      time: '6:00 PM'
    },
    {
      id: 2,
      title: 'Mess Menu Feedback Session',
      date: '2025-01-18',
      time: '7:00 PM'
    },
    {
      id: 3,
      title: 'Monthly Room Inspection',
      date: '2025-01-20',
      time: '10:00 AM'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, {user.name}!</h1>
        <p className="text-blue-100">
          Room {user.roomNumber} • {user.department} • {user.rollNumber}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`${stat.bgColor} p-6 rounded-xl border border-gray-100`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.textColor} mt-1`}>{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activities</h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`p-2 rounded-full ${
                    activity.type === 'success' ? 'bg-green-100' :
                    activity.type === 'warning' ? 'bg-orange-100' : 'bg-blue-100'
                  }`}>
                    <Icon className={`h-4 w-4 ${
                      activity.type === 'success' ? 'text-green-600' :
                      activity.type === 'warning' ? 'text-orange-600' : 'text-blue-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Events</h2>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <h3 className="font-medium text-gray-800">{event.title}</h3>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                  <span>{event.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentOverview;