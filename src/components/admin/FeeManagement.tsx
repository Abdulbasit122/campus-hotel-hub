import React, { useState } from 'react';
import { DollarSign, Search, Filter, Download, Calendar, CreditCard } from 'lucide-react';
import { Fee } from '../../types/user';

const FeeManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const fees: Fee[] = [
    {
      id: 'F001',
      studentId: '1',
      studentName: 'John Doe',
      rollNumber: '2023CS001',
      roomFee: 15000,
      messFee: 8000,
      totalAmount: 23000,
      dueDate: '2025-01-31',
      status: 'paid',
      paidAt: '2025-01-15T10:30:00Z'
    },
    {
      id: 'F002',
      studentId: '2',
      studentName: 'Sarah Wilson',
      rollNumber: '2023ME002',
      roomFee: 15000,
      messFee: 8000,
      totalAmount: 23000,
      dueDate: '2025-01-31',
      status: 'pending'
    },
    {
      id: 'F003',
      studentId: '3',
      studentName: 'Mike Johnson',
      rollNumber: '2023CS003',
      roomFee: 15000,
      messFee: 8000,
      totalAmount: 23000,
      dueDate: '2025-01-31',
      status: 'paid',
      paidAt: '2025-01-14T14:20:00Z'
    },
    {
      id: 'F004',
      studentId: '4',
      studentName: 'Emma Davis',
      rollNumber: '2023EE004',
      roomFee: 15000,
      messFee: 8000,
      totalAmount: 23000,
      dueDate: '2024-12-31',
      status: 'overdue'
    }
  ];

  const filteredFees = fees.filter(fee => {
    const matchesSearch = fee.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fee.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fee.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || fee.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'overdue':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const totalRevenue = fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.totalAmount, 0);
  const pendingAmount = fees.filter(f => f.status === 'pending' || f.status === 'overdue').reduce((sum, f) => sum + f.totalAmount, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <div className="bg-teal-600 p-3 rounded-lg">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Fee Management</h1>
              <p className="text-gray-600">Track payments and manage student fees</p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
              <Download className="h-5 w-5" />
              <span>Export</span>
            </button>
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>Process Payment</span>
            </button>
          </div>
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">₹{totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-100 p-2 rounded-lg">
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Amount</p>
              <p className="text-2xl font-bold text-orange-600">₹{pendingAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <CreditCard className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Paid Students</p>
              <p className="text-2xl font-bold text-blue-600">
                {fees.filter(f => f.status === 'paid').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-red-100 p-2 rounded-lg">
              <Calendar className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Overdue</p>
              <p className="text-2xl font-bold text-red-600">
                {fees.filter(f => f.status === 'overdue').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by student name, roll number, or fee ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>
      </div>

      {/* Fee Records */}
      <div className="space-y-4">
        {filteredFees.map((fee) => (
          <div key={fee.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between">
              <div className="flex items-start space-x-4 mb-4 lg:mb-0">
                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-white">
                    {fee.studentName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-800">{fee.studentName}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(fee.status)}`}>
                      {fee.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <span>Roll: {fee.rollNumber}</span>
                    <span>Fee ID: {fee.id}</span>
                    <span>Due: {new Date(fee.dueDate).toLocaleDateString()}</span>
                    {fee.paidAt && (
                      <span>Paid: {new Date(fee.paidAt).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <div className="grid grid-cols-2 gap-4 mb-2">
                    <div>
                      <p className="text-xs text-gray-500">Room Fee</p>
                      <p className="font-medium">₹{fee.roomFee.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Mess Fee</p>
                      <p className="font-medium">₹{fee.messFee.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="border-t pt-2">
                    <p className="text-xs text-gray-500">Total Amount</p>
                    <p className="text-lg font-bold text-teal-600">₹{fee.totalAmount.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <button className="bg-teal-50 hover:bg-teal-100 text-teal-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    View Details
                  </button>
                  {fee.status !== 'paid' && (
                    <button className="bg-green-50 hover:bg-green-100 text-green-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Mark Paid
                    </button>
                  )}
                  <button className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Send Reminder
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredFees.length === 0 && (
          <div className="text-center py-12">
            <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-800 mb-2">No fee records found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeeManagement;