import { ChefHat, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Line, LineChart } from 'recharts';
import { getMealDataForDate, getDailyTotals } from '../../data/repositories/mealStorage';
import { getUserGoals } from '../../data/repositories/goalsStorage';
import { GoalsConfig } from './GoalsConfig';
import { useState } from 'react';

interface HomePageProps {
  userId: string;
  onNavigate: (page: 'calendar' | 'meal' | 'tracker', mealId?: string, date?: Date) => void;
}

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function HomePage({
  userId,
  onNavigate,
}: HomePageProps) {
  const [showGoalsConfig, setShowGoalsConfig] = useState(false);
  const today = new Date();
  const todayTotals = getDailyTotals(userId, today);
  const userGoals = getUserGoals(userId);

  // Get last 7 days of macro data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() - (6 - i));
    return {
      date,
      totals: getDailyTotals(userId, date),
    };
  });

  // Calculate weekly averages
  const weeklyAvg = last7Days.reduce(
    (acc, day) => ({
      calories: acc.calories + day.totals.calories / 7,
      protein: acc.protein + day.totals.protein / 7,
      carbs: acc.carbs + day.totals.carbs / 7,
      fat: acc.fat + day.totals.fat / 7,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );

  // Compare today vs weekly average
  const calorieChange =
    ((todayTotals.calories - weeklyAvg.calories) /
      weeklyAvg.calories) *
    100;
  const proteinChange =
    ((todayTotals.protein - weeklyAvg.protein) /
      weeklyAvg.protein) *
    100;

  const macroData = [
    {
      name: "Protein",
      value: todayTotals.protein,
      color: "#3b82f6",
    },
    {
      name: "Carbs",
      value: todayTotals.carbs,
      color: "#10b981",
    },
    { name: "Fat", value: todayTotals.fat, color: "#f59e0b" },
  ];

  const caloriePercentage =
    (todayTotals.calories / userGoals.maxCalories) * 100;
  const mealsTrackedCount = last7Days.filter(
    (d) => d.totals.calories > 0,
  ).length;

  // Custom tooltip for pie chart
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-gray-900">{payload[0].name}</p>
          <p className="text-gray-700">
            {payload[0].value.toFixed(1)}g
          </p>
        </div>
      );
    }
    return null;
  };

  // Mini calendar - current week
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    return date;
  });

  const formatDate = (date: Date) => {
    return date.getDate();
  };

  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  const hasMeals = (date: Date) => {
    const data = getMealDataForDate(userId, date);
    return data.meals.some((m) => m.foods.length > 0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">
          Your Meal Dashboard
        </h1>
        <p className="text-gray-600">
          Plan, track, and enjoy your meals
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Today's Macros Pie Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Today's Macros</h3>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                    />
                  ))}
                </Pie>
                <Pie
                  data={[
                    { value: todayTotals.calories },
                    {
                      value: Math.max(
                        0,
                        userGoals.maxCalories -
                          todayTotals.calories,
                      ),
                    },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={45}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                >
                  <Cell fill="#f97316" />
                  <Cell fill="#f3f4f6" />
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center mt-2">
            <p className="text-gray-900">
              {todayTotals.calories.toFixed(0)} /{" "}
              {userGoals.maxCalories} kcal
            </p>
            <p className="text-gray-600">
              {caloriePercentage.toFixed(0)}% of goal
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Goals</h3>
            <button
              onClick={() => setShowGoalsConfig(true)}
              className="text-orange-600 hover:text-orange-700"
            >
              Configure
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-700">Protein</span>
                <span className="text-gray-900">
                  {todayTotals.protein.toFixed(0)} /{" "}
                  {userGoals.maxProtein}g
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{
                    width: `${Math.min(100, (todayTotals.protein / userGoals.maxProtein) * 100)}%`,
                  }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-700">Carbs</span>
                <span className="text-gray-900">
                  {todayTotals.carbs.toFixed(0)} /{" "}
                  {userGoals.maxCarbs}g
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{
                    width: `${Math.min(100, (todayTotals.carbs / userGoals.maxCarbs) * 100)}%`,
                  }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-700">Fat</span>
                <span className="text-gray-900">
                  {todayTotals.fat.toFixed(0)} /{" "}
                  {userGoals.maxFat}g
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-amber-500 h-2 rounded-full"
                  style={{
                    width: `${Math.min(100, (todayTotals.fat / userGoals.maxFat) * 100)}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Avg Calories</h3>
            {calorieChange > 0 ? (
              <ArrowUp className="w-5 h-5 text-green-500" />
            ) : (
              <ArrowDown className="w-5 h-5 text-red-500" />
            )}
          </div>
          <p className="text-gray-900 mb-2">
            {weeklyAvg.calories.toFixed(0)} kcal/day
          </p>
          <ResponsiveContainer width="100%" height={80}>
            <LineChart
              data={last7Days.map((day) => ({
                value: day.totals.calories,
              }))}
            >
              <Line
                type="monotone"
                dataKey="value"
                stroke="#f97316"
                strokeWidth={2}
                dot={false}
              />
              <Tooltip />
            </LineChart>
          </ResponsiveContainer>
          <p
            className={`mt-2 ${calorieChange > 0 ? "text-green-600" : "text-red-600"}`}
          >
            {Math.abs(calorieChange).toFixed(1)}% vs today
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Macro Data Trends */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">
              Weekly Macro Trends
            </h2>
            <button
              onClick={() =>
                onNavigate("tracker", undefined, today)
              }
              className="text-orange-600 hover:text-orange-700"
            >
              Track Today
            </button>
          </div>

          <div className="space-y-6">
            {/* Protein Bar Chart */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-900">
                  Protein (g)
                </span>
                <span className="text-blue-700">
                  {weeklyAvg.protein.toFixed(1)}g avg
                </span>
              </div>
              <ResponsiveContainer width="100%" height={120}>
                <BarChart
                  data={last7Days.map((day, idx) => ({
                    day: daysOfWeek[day.date.getDay()],
                    value: day.totals.protein,
                  }))}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar
                    dataKey="value"
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Carbs Bar Chart */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-900">Carbs (g)</span>
                <span className="text-green-700">
                  {weeklyAvg.carbs.toFixed(1)}g avg
                </span>
              </div>
              <ResponsiveContainer width="100%" height={120}>
                <BarChart
                  data={last7Days.map((day, idx) => ({
                    day: daysOfWeek[day.date.getDay()],
                    value: day.totals.carbs,
                  }))}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar
                    dataKey="value"
                    fill="#10b981"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Fat Bar Chart */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-900">Fat (g)</span>
                <span className="text-amber-700">
                  {weeklyAvg.fat.toFixed(1)}g avg
                </span>
              </div>
              <ResponsiveContainer width="100%" height={120}>
                <BarChart
                  data={last7Days.map((day, idx) => ({
                    day: daysOfWeek[day.date.getDay()],
                    value: day.totals.fat,
                  }))}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar
                    dataKey="value"
                    fill="#f59e0b"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Meals Calendar */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">This Week</h2>
            <button
              onClick={() => onNavigate("calendar")}
              className="text-orange-600 hover:text-orange-700"
            >
              View Calendar
            </button>
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-7 gap-2 mb-4">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="text-center text-gray-600"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {weekDays.map((date, idx) => (
                <button
                  key={idx}
                  onClick={() =>
                    onNavigate("tracker", undefined, date)
                  }
                  className={`aspect-square rounded-lg border-2 flex items-center justify-center transition-all relative ${
                    isToday(date)
                      ? "border-orange-500 bg-orange-50 text-orange-700"
                      : hasMeals(date)
                        ? "border-green-300 bg-green-50 text-green-700 hover:bg-green-100"
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span>{formatDate(date)}</span>
                  {isToday(date) && (
                    <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-2">
              <p className="text-gray-700">Quick Access:</p>
              {weekDays
                .slice(0, 3)
                .filter((date) => hasMeals(date))
                .map((date, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      onNavigate("tracker", undefined, date)
                    }
                    className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
                  >
                    <p className="text-gray-900">
                      {date.toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <p className="text-gray-600">
                      {getDailyTotals(
                        userId,
                        date,
                      ).calories.toFixed(0)}{" "}
                      cal
                    </p>
                  </button>
                ))}
            </div>
          </div>
        </div>
      </div>

      {showGoalsConfig && (
        <GoalsConfig
          userId={userId}
          onClose={() => setShowGoalsConfig(false)}
        />
      )}
    </div>
  );
}