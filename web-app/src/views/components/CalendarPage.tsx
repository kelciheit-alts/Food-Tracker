import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { getDailyTotals } from '../../data/repositories/mealStorage';

interface CalendarPageProps {
  userId: string;
  onNavigate: (page: 'tracker', mealId?: string, date?: Date) => void;
}

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

type ViewMode = 'week' | 'month';

export function CalendarPage({ userId, onNavigate }: CalendarPageProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1)); // December 2025
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const previousPeriod = () => {
    if (viewMode === 'month') {
      setCurrentDate(new Date(year, month - 1, 1));
    } else {
      const newDate = new Date(currentDate);
      newDate.setDate(currentDate.getDate() - 7);
      setCurrentDate(newDate);
    }
  };
  
  const nextPeriod = () => {
    if (viewMode === 'month') {
      setCurrentDate(new Date(year, month + 1, 1));
    } else {
      const newDate = new Date(currentDate);
      newDate.setDate(currentDate.getDate() + 7);
      setCurrentDate(newDate);
    }
  };

  const getCalendarDays = () => {
    if (viewMode === 'month') {
      const firstDayOfMonth = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      
      const days: (Date | null)[] = [];
      for (let i = 0; i < firstDayOfMonth; i++) {
        days.push(null);
      }
      for (let day = 1; day <= daysInMonth; day++) {
        days.push(new Date(year, month, day));
      }
      return days;
    } else {
      // Week view
      const startOfWeek = new Date(currentDate);
      startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
      
      return Array.from({ length: 7 }, (_, i) => {
        const date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + i);
        return date;
      });
    }
  };

  const calendarDays = getCalendarDays();

  const getMealIndicator = (date: Date) => {
    const totals = getDailyTotals(userId, date);
    if (totals.calories === 0) return null;
    
    return (
      <div className="mt-1">
        <div className="text-xs text-gray-600">
          {totals.calories.toFixed(0)} cal
        </div>
        <div className="flex gap-0.5 mt-1">
          <div className="flex-1 h-1 bg-blue-400 rounded"></div>
          <div className="flex-1 h-1 bg-green-400 rounded"></div>
          <div className="flex-1 h-1 bg-amber-400 rounded"></div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-gray-900">
            {viewMode === 'month' 
              ? `${months[month]} ${year}`
              : `Week of ${calendarDays[0] instanceof Date ? calendarDays[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''}`
            }
          </h1>
          <div className="flex gap-2">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('week')}
                className={`px-3 py-1 rounded transition-colors ${
                  viewMode === 'week' ? 'bg-white shadow-sm' : 'text-gray-600'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setViewMode('month')}
                className={`px-3 py-1 rounded transition-colors ${
                  viewMode === 'month' ? 'bg-white shadow-sm' : 'text-gray-600'
                }`}
              >
                Month
              </button>
            </div>
            <button
              onClick={previousPeriod}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={nextPeriod}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center py-2 text-gray-600">
              {day}
            </div>
          ))}
        </div>

        <div className={`grid grid-cols-7 gap-2 ${viewMode === 'week' ? '' : ''}`}>
          {calendarDays.map((day, index) => (
            <div
              key={index}
              className={`${viewMode === 'week' ? 'min-h-48' : 'min-h-32'} p-2 border border-gray-200 rounded-lg ${
                day ? 'bg-white hover:bg-orange-50 cursor-pointer transition-colors' : 'bg-gray-50'
              }`}
              onClick={() => day && onNavigate('tracker', undefined, day)}
            >
              {day && (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-900">
                      {day.getDate()}
                    </span>
                    {day.toDateString() === new Date().toDateString() && (
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    )}
                  </div>
                  
                  {getMealIndicator(day)}
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-400 rounded"></div>
          <span className="text-gray-600">Protein</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-400 rounded"></div>
          <span className="text-gray-600">Carbs</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-400 rounded"></div>
          <span className="text-gray-600">Fat</span>
        </div>
      </div>
    </div>
  );
}