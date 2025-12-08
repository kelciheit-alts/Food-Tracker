// HomePageViewModel.ts

import { getMealDataForDate, getDailyTotals } from '../data/repositories/mealStorage';
import { getUserGoals } from '../data/repositories/goalsStorage';

export function createHomePageVM(userId: string) {
  const today = new Date();

  const todayTotals = getDailyTotals(userId, today);
  const userGoals = getUserGoals(userId);

  // Memory
  
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() - (6 - i));
    return {
      date,
      totals: getDailyTotals(userId, date),
    };
  });

  // Weekly Macro Trends

  const weeklyAvg = last7Days.reduce(
    (acc, day) => ({
      calories: acc.calories + day.totals.calories / 7,
      protein: acc.protein + day.totals.protein / 7,
      carbs: acc.carbs + day.totals.carbs / 7,
      fat: acc.fat + day.totals.fat / 7,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );

  // Avg Calories

  const calorieChange = ((todayTotals.calories - weeklyAvg.calories) / weeklyAvg.calories) * 100;
  const proteinChange = ((todayTotals.protein - weeklyAvg.protein) / weeklyAvg.protein) * 100;

  // Macro Data - Bar Chart & Pie Chart

  const macroData = [
    { name: 'Protein', value: todayTotals.protein, color: '#3b82f6' },
    { name: 'Carbs', value: todayTotals.carbs, color: '#10b981' },
    { name: 'Fat', value: todayTotals.fat, color: '#f59e0b' },
  ];

  const caloriePercentage = (todayTotals.calories / userGoals.maxCalories) * 100;
  const mealsTrackedCount = last7Days.filter((d) => d.totals.calories > 0).length;

  // Mini calendar - current week
  
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    return date;
  });

  const isToday = (date: Date) => date.toDateString() === today.toDateString();
  const hasMeals = (date: Date) => getMealDataForDate(userId, date).meals.some((m) => m.foods.length > 0);

  const formatDate = (date: Date) => date.getDate();

  return {
    today,
    todayTotals,
    userGoals,
    last7Days,
    weeklyAvg,
    calorieChange,
    proteinChange,
    macroData,
    caloriePercentage,
    mealsTrackedCount,
    weekDays,
    isToday,
    hasMeals,
    formatDate,
  };
}
