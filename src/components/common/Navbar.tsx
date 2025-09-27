import React from 'react';
import { Building2, LogOut } from 'lucide-react';
import { User, UserRole } from '../../types/user';

interface NavbarProps {
  user: User;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Campus Hostel Hub</h1>
              <p className="text-xs text-gray-600">
                {user.role === UserRole.STUDENT ? 'Student Portal' : 'Admin Dashboard'}
              </p>
            </div>
          </div>

          {/* User Info and Logout */}
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-800">{user.name}</p>
              <p className="text-xs text-gray-600">
                {user.role === UserRole.STUDENT 
                  ? `${user.rollNumber} • Room ${user.roomNumber}`
                  : 'Administrator'
                }
              </p>
            </div>
            <button
              onClick={onLogout}
              className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;