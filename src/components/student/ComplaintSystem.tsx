import React, { useState } from 'react';
import { MessageSquare, Plus, Clock, CheckCircle, AlertTriangle, Filter } from 'lucide-react';
import { User, Complaint } from '../../types/user';

interface ComplaintSystemProps {
  user: User;
}

const ComplaintSystem: React.FC<ComplaintSystemProps> = ({ user }) => {
  const [showNewComplaint, setShowNewComplaint] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [newComplaint, setNewComplaint] = useState({
    type: 'room',
    title: '',
    description: ''
  });

  const complaints: Complaint[] = [
    {
      id: 'CH001',
      studentId: user.id,
      studentName: user.name,
      type: 'room',
      title: 'AC not working properly',
      description: 'The air conditioning unit in room A-101 has been making strange noises and not cooling effectively for the past 2 days.',
      status: 'resolved',
      createdAt: '2025-01-10T10:30:00Z',
      resolvedAt: '2025-01-12T15:45:00Z'
    },
    {
      id: 'CH002',
      studentId: user.id,
      studentName: user.name,
      type: 'mess',
      title: 'Food quality concern',
      description: 'The food served during lunch on January 8th seemed undercooked and many students complained about stomach issues.',
      status: 'in-progress',
      createdAt: '2025-01-08T14:20:00Z'
    },
    {
      id: 'CH003',
      studentId: user.id,
      studentName: user.name,
      type: 'facilities',
      title: 'WiFi connectivity issues',
      description: 'Internet connection has been very slow and frequently disconnecting in the first floor common area.',
      status: 'pending',
      createdAt: '2025-01-09T09:15:00Z'
    }
  ];

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to backend
    console.log('New complaint:', newComplaint);
    setShowNewComplaint(false);
    setNewComplaint({ type: 'room', title: '', description: '' });
  };

  const filteredComplaints = complaints.filter(complaint => 
    filterStatus === 'all' || complaint.status === filterStatus
  );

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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <div className="bg-orange-600 p-3 rounded-lg">
              <MessageSquare className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Complaints</h1>
              <p className="text-gray-600">Manage and track your complaints</p>
            </div>
          </div>
          
          <button
            onClick={() => setShowNewComplaint(true)}
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>New Complaint</span>
          </button>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <span className="font-medium text-gray-700">Filter by status:</span>
          </div>
          <div className="flex space-x-2">
            {[
              { value: 'all', label: 'All' },
              { value: 'pending', label: 'Pending' },
              { value: 'in-progress', label: 'In Progress' },
              { value: 'resolved', label: 'Resolved' }
            ].map(option => (
              <button
                key={option.value}
                onClick={() => setFilterStatus(option.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === option.value
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* New Complaint Modal */}
      {showNewComplaint && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">New Complaint</h2>
            <form onSubmit={handleSubmitComplaint} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={newComplaint.type}
                  onChange={(e) => setNewComplaint({...newComplaint, type: e.target.value as any})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                >
                  <option value="room">Room Issues</option>
                  <option value="mess">Mess Issues</option>
                  <option value="facilities">Facilities</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={newComplaint.title}
                  onChange={(e) => setNewComplaint({...newComplaint, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                  placeholder="Brief description of the issue"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  required
                  rows={4}
                  value={newComplaint.description}
                  onChange={(e) => setNewComplaint({...newComplaint, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                  placeholder="Detailed description of the issue"
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Submit Complaint
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewComplaint(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Complaints List */}
      <div className="space-y-4">
        {filteredComplaints.map((complaint) => (
          <div key={complaint.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                {getStatusIcon(complaint.status)}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">{complaint.title}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(complaint.status)}`}>
                      {complaint.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{complaint.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>ID: {complaint.id}</span>
                    <span>Category: {complaint.type}</span>
                    <span>Created: {new Date(complaint.createdAt).toLocaleDateString()}</span>
                    {complaint.resolvedAt && (
                      <span>Resolved: {new Date(complaint.resolvedAt).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {filteredComplaints.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-800 mb-2">No complaints found</h3>
            <p className="text-gray-600">
              {filterStatus === 'all' 
                ? "You haven't submitted any complaints yet."
                : `No ${filterStatus} complaints found.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintSystem;