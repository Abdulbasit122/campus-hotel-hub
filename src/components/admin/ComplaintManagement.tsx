import React, { useState } from 'react';
import { MessageSquare, Search, Clock, CheckCircle, AlertTriangle, User } from 'lucide-react';
import { Complaint } from '../../types/user';

const ComplaintManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const complaints: Complaint[] = [
    {
      id: 'CH001',
      studentId: '1',
      studentName: 'John Doe',
      type: 'room',
      title: 'AC not working properly',
      description: 'The air conditioning unit in room A-101 has been making strange noises and not cooling effectively for the past 2 days. The issue started after the recent maintenance work.',
      status: 'resolved',
      createdAt: '2025-01-10T10:30:00Z',
      resolvedAt: '2025-01-12T15:45:00Z'
    },
    {
      id: 'CH002',
      studentId: '2',
      studentName: 'Sarah Wilson',
      type: 'mess',
      title: 'Food quality concern',
      description: 'The food served during lunch on January 8th seemed undercooked and many students complained about stomach issues afterward. This needs immediate attention.',
      status: 'in-progress',
      createdAt: '2025-01-08T14:20:00Z'
    },
    {
      id: 'CH003',
      studentId: '3',
      studentName: 'Mike Johnson',
      type: 'facilities',
      title: 'WiFi connectivity issues',
      description: 'Internet connection has been very slow and frequently disconnecting in the first floor common area for the past week.',
      status: 'pending',
      createdAt: '2025-01-09T09:15:00Z'
    },
    {
      id: 'CH004',
      studentId: '4',
      studentName: 'Emma Davis',
      type: 'other',
      title: 'Noise complaint',
      description: 'Loud music and noise from room B-202 during night hours (after 11 PM) disturbing other students.',
      status: 'pending',
      createdAt: '2025-01-11T22:30:00Z'
    }
  ];

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || complaint.status === filterStatus;
    const matchesType = filterType === 'all' || complaint.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-orange-500" />;
      case 'in-progress':
        return <AlertTriangle className="h-5 w-5 text-blue-500" />;
      case 'resolved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (type: string) => {
    switch (type) {
      case 'mess':
        return 'bg-red-100 text-red-800';
      case 'room':
        return 'bg-blue-100 text-blue-800';
      case 'facilities':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleUpdateStatus = (complaintId: string, newStatus: string) => {
    console.log(`Updating complaint ${complaintId} to ${newStatus}`);
    // In a real app, this would update the backend
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3">
          <div className="bg-orange-600 p-3 rounded-lg">
            <MessageSquare className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Complaint Management</h1>
            <p className="text-gray-600">Track and resolve student complaints</p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-100 p-2 rounded-lg">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-orange-600">
                {complaints.filter(c => c.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-blue-600">
                {complaints.filter(c => c.status === 'in-progress').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Resolved</p>
              <p className="text-2xl font-bold text-green-600">
                {complaints.filter(c => c.status === 'resolved').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-gray-100 p-2 rounded-lg">
              <MessageSquare className="h-6 w-6 text-gray-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-600">{complaints.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search complaints..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="room">Room Issues</option>
            <option value="mess">Mess Issues</option>
            <option value="facilities">Facilities</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      {/* Complaints List */}
      <div className="space-y-4">
        {filteredComplaints.map((complaint) => (
          <div key={complaint.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between">
              <div className="flex-1 mb-4 lg:mb-0 lg:pr-6">
                <div className="flex items-center space-x-3 mb-3">
                  {getStatusIcon(complaint.status)}
                  <h3 className="text-lg font-semibold text-gray-800">{complaint.title}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(complaint.status)}`}>
                    {complaint.status.replace('-', ' ').toUpperCase()}
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(complaint.type)}`}>
                    {complaint.type.toUpperCase()}
                  </span>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">{complaint.description}</p>

                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{complaint.studentName}</span>
                  </div>
                  <span>ID: {complaint.id}</span>
                  <span>Created: {new Date(complaint.createdAt).toLocaleDateString()}</span>
                  {complaint.resolvedAt && (
                    <span>Resolved: {new Date(complaint.resolvedAt).toLocaleDateString()}</span>
                  )}
                </div>
              </div>

              <div className="flex flex-col space-y-2 lg:w-48">
                {complaint.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleUpdateStatus(complaint.id, 'in-progress')}
                      className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Start Working
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(complaint.id, 'resolved')}
                      className="bg-green-50 hover:bg-green-100 text-green-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Mark Resolved
                    </button>
                  </>
                )}

                {complaint.status === 'in-progress' && (
                  <button
                    onClick={() => handleUpdateStatus(complaint.id, 'resolved')}
                    className="bg-green-50 hover:bg-green-100 text-green-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Mark Resolved
                  </button>
                )}

                <button className="bg-gray-50 hover:bg-gray-100 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  View Details
                </button>

                <button className="bg-orange-50 hover:bg-orange-100 text-orange-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Contact Student
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredComplaints.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-800 mb-2">No complaints found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintManagement;