import React from 'react';
import { Home, Users, Wifi, AirVent, Lightbulb, DollarSign, Calendar } from 'lucide-react';
import { User } from '../../types/user';

interface RoomStatusProps {
  user: User;
}

const RoomStatus: React.FC<RoomStatusProps> = ({ user }) => {
  const roomDetails = {
    number: user.roomNumber || 'A-101',
    floor: '1st Floor',
    type: 'Double Sharing',
    capacity: 2,
    occupied: 2,
    facilities: ['WiFi', 'AC', 'Study Table', 'Wardrobe', 'Balcony']
  };

  const roommates = [
    {
      id: '1',
      name: user.name,
      rollNumber: user.rollNumber,
      department: user.department,
      year: '3rd Year',
      isCurrentUser: true
    },
    {
      id: '2',
      name: 'Michael Johnson',
      rollNumber: '2023CS002',
      department: 'Computer Science',
      year: '3rd Year',
      isCurrentUser: false
    }
  ];

  const feeDetails = {
    roomFee: 15000,
    messFee: 8000,
    totalAmount: 23000,
    paidAmount: 23000,
    dueDate: '2025-01-31',
    status: 'paid'
  };

  const facilityIcons = {
    'WiFi': Wifi,
    'AC': AirVent,
    'Study Table': Lightbulb,
    'Wardrobe': Home,
    'Balcony': Home
  };

  return (
    <div className="space-y-8">
      {/* Room Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-3 rounded-lg">
              <Home className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Room {roomDetails.number}</h1>
              <p className="text-gray-600">{roomDetails.floor} • {roomDetails.type}</p>
            </div>
          </div>
          <div className={`px-4 py-2 rounded-full text-sm font-medium ${
            feeDetails.status === 'paid' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {feeDetails.status === 'paid' ? 'Fees Paid' : 'Payment Due'}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-800">Occupancy</span>
            </div>
            <p className="text-2xl font-bold text-blue-600 mt-1">
              {roomDetails.occupied}/{roomDetails.capacity}
            </p>
          </div>

          <div className="bg-teal-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-teal-600" />
              <span className="font-medium text-teal-800">Monthly Fees</span>
            </div>
            <p className="text-2xl font-bold text-teal-600 mt-1">₹{feeDetails.totalAmount.toLocaleString()}</p>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-green-600" />
              <span className="font-medium text-green-800">Next Due</span>
            </div>
            <p className="text-sm font-bold text-green-600 mt-1">
              {new Date(feeDetails.dueDate).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Room Facilities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Room Facilities</h2>
          <div className="grid grid-cols-2 gap-4">
            {roomDetails.facilities.map((facility, index) => {
              const Icon = facilityIcons[facility as keyof typeof facilityIcons] || Home;
              return (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="font-medium text-gray-700">{facility}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Roommates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Roommates</h2>
          <div className="space-y-4">
            {roommates.map((roommate) => (
              <div key={roommate.id} className={`p-4 rounded-lg border ${
                roommate.isCurrentUser 
                  ? 'border-blue-200 bg-blue-50' 
                  : 'border-gray-200 bg-white'
              }`}>
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                    roommate.isCurrentUser ? 'bg-blue-600' : 'bg-gray-600'
                  }`}>
                    {roommate.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800">
                      {roommate.name}
                      {roommate.isCurrentUser && (
                        <span className="ml-2 text-sm text-blue-600">(You)</span>
                      )}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {roommate.rollNumber} • {roommate.department}
                    </p>
                  </div>
                  <div className="text-sm text-gray-500">
                    {roommate.year}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fee Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Fee Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-gray-600">Room Fee</span>
              <span className="font-semibold">₹{feeDetails.roomFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-gray-600">Mess Fee</span>
              <span className="font-semibold">₹{feeDetails.messFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b-2 border-gray-300">
              <span className="text-lg font-semibold text-gray-800">Total Amount</span>
              <span className="text-lg font-bold text-blue-600">₹{feeDetails.totalAmount.toLocaleString()}</span>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-800 mb-2">Payment Status</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Paid Amount</span>
                <span className="text-sm font-semibold text-green-600">
                  ₹{feeDetails.paidAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Due Amount</span>
                <span className="text-sm font-semibold text-red-600">
                  ₹{(feeDetails.totalAmount - feeDetails.paidAmount).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Due Date</span>
                <span className="text-sm font-semibold">
                  {new Date(feeDetails.dueDate).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomStatus;