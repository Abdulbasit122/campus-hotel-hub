import React, { useState } from 'react';
import { Calendar, ChefHat, Clock, Star } from 'lucide-react';

const MessMenu: React.FC = () => {
  const [selectedWeek, setSelectedWeek] = useState('current');

  const messMenu = [
    {
      day: 'Monday',
      date: '2025-01-13',
      breakfast: ['Poha', 'Idli Sambhar', 'Toast', 'Tea/Coffee', 'Banana'],
      lunch: ['Rice', 'Dal Tadka', 'Aloo Gobi', 'Roti', 'Raita', 'Pickle'],
      dinner: ['Jeera Rice', 'Paneer Curry', 'Mixed Dal', 'Roti', 'Ice Cream']
    },
    {
      day: 'Tuesday',
      date: '2025-01-14',
      breakfast: ['Upma', 'Paratha', 'Curd', 'Tea/Coffee', 'Apple'],
      lunch: ['Rice', 'Rajma', 'Bhindi Fry', 'Roti', 'Salad', 'Papad'],
      dinner: ['Pulao', 'Chicken Curry', 'Dal Fry', 'Naan', 'Gulab Jamun']
    },
    {
      day: 'Wednesday',
      date: '2025-01-15',
      breakfast: ['Dosa', 'Coconut Chutney', 'Sambhar', 'Tea/Coffee', 'Orange'],
      lunch: ['Rice', 'Chole', 'Cabbage Sabji', 'Roti', 'Buttermilk', 'Pickle'],
      dinner: ['Fried Rice', 'Palak Paneer', 'Dal Makhani', 'Roti', 'Kulfi']
    },
    {
      day: 'Thursday',
      date: '2025-01-16',
      breakfast: ['Aloo Paratha', 'Curd', 'Pickle', 'Tea/Coffee', 'Banana'],
      lunch: ['Rice', 'Dal Palak', 'Aloo Baingan', 'Roti', 'Raita', 'Papad'],
      dinner: ['Biryani', 'Mutton Curry', 'Dal Yellow', 'Roti', 'Rasgulla']
    },
    {
      day: 'Friday',
      date: '2025-01-17',
      breakfast: ['Puri Bhaji', 'Curd', 'Tea/Coffee', 'Mixed Fruit'],
      lunch: ['Rice', 'Fish Curry', 'Bhindi Masala', 'Roti', 'Salad', 'Pickle'],
      dinner: ['Lemon Rice', 'Egg Curry', 'Dal Tadka', 'Roti', 'Ice Cream']
    },
    {
      day: 'Saturday',
      date: '2025-01-18',
      breakfast: ['Bread Omelet', 'Jam', 'Butter', 'Tea/Coffee', 'Apple'],
      lunch: ['Rice', 'Kadhi Pakora', 'Aloo Matar', 'Roti', 'Buttermilk', 'Papad'],
      dinner: ['Pasta', 'Paneer Tikka', 'Dal Makhani', 'Garlic Bread', 'Brownie']
    },
    {
      day: 'Sunday',
      date: '2025-01-19',
      breakfast: ['Special Breakfast', 'Pav Bhaji', 'Tea/Coffee', 'Fruit Salad'],
      lunch: ['Special Thali', 'Rice', 'Chicken Curry', 'Paneer Butter Masala', 'Naan', 'Dessert'],
      dinner: ['Chinese Night', 'Fried Rice', 'Manchurian', 'Noodles', 'Ice Cream']
    }
  ];

  const mealIcons = {
    breakfast: ChefHat,
    lunch: Clock,
    dinner: Star
  };

  const mealTimes = {
    breakfast: '7:00 AM - 9:30 AM',
    lunch: '12:00 PM - 2:30 PM',
    dinner: '7:00 PM - 9:30 PM'
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <div className="bg-teal-600 p-3 rounded-lg">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Mess Menu</h1>
              <p className="text-gray-600">Weekly meal schedule</p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setSelectedWeek('current')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedWeek === 'current'
                  ? 'bg-teal-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              This Week
            </button>
            <button
              onClick={() => setSelectedWeek('next')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedWeek === 'next'
                  ? 'bg-teal-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Next Week
            </button>
          </div>
        </div>
      </div>

      {/* Meal Timing Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(mealTimes).map(([meal, time]) => {
          const Icon = mealIcons[meal as keyof typeof mealIcons];
          return (
            <div key={meal} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-teal-100 p-2 rounded-lg">
                  <Icon className="h-5 w-5 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 capitalize">{meal}</h3>
                  <p className="text-sm text-gray-600">{time}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly Menu */}
      <div className="space-y-6">
        {messMenu.map((day, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800">{day.day}</h2>
                <span className="text-sm text-gray-600">{new Date(day.date).toLocaleDateString()}</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Breakfast */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <ChefHat className="h-5 w-5 text-orange-600" />
                    <h3 className="font-semibold text-gray-800">Breakfast</h3>
                    <span className="text-xs text-gray-500">7:00-9:30 AM</span>
                  </div>
                  <div className="space-y-2">
                    {day.breakfast.map((item, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                        <span className="text-sm text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lunch */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-800">Lunch</h3>
                    <span className="text-xs text-gray-500">12:00-2:30 PM</span>
                  </div>
                  <div className="space-y-2">
                    {day.lunch.map((item, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span className="text-sm text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dinner */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-purple-600" />
                    <h3 className="font-semibold text-gray-800">Dinner</h3>
                    <span className="text-xs text-gray-500">7:00-9:30 PM</span>
                  </div>
                  <div className="space-y-2">
                    {day.dinner.map((item, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <span className="text-sm text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Feedback Section */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-xl p-6 text-white">
        <h2 className="text-xl font-semibold mb-2">Love our food? Have suggestions?</h2>
        <p className="text-teal-100 mb-4">Your feedback helps us improve the mess menu and food quality.</p>
        <button className="bg-white text-teal-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
          Submit Feedback
        </button>
      </div>
    </div>
  );
};

export default MessMenu;