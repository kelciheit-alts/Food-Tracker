export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sodium: number;
  sugar: number;
  serving: string;
}

export interface Meal {
  id: string;
  name: string;
  foods: FoodEntry[];
  isExpanded: boolean;
}

export interface DayMealData {
  meals: Meal[];
  customFoods: FoodEntry[];
}

// Get date key for storage
const getDateKey = (date: Date): string => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

// Get user-specific storage key
const getUserStorageKey = (userId: string, key: string): string => {
  return `user_${userId}_${key}`;
};

// Initial food database
export const initialFoodDatabase: FoodEntry[] = [
  { id: 'f1', name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, sodium: 74, sugar: 0, serving: '100g' },
  { id: 'f2', name: 'Brown Rice', calories: 112, protein: 2.6, carbs: 24, fat: 0.9, sodium: 5, sugar: 0.4, serving: '100g' },
  { id: 'f3', name: 'Broccoli', calories: 55, protein: 3.7, carbs: 11, fat: 0.6, sodium: 33, sugar: 1.7, serving: '100g' },
  { id: 'f4', name: 'Salmon', calories: 208, protein: 20, carbs: 0, fat: 13, sodium: 59, sugar: 0, serving: '100g' },
  { id: 'f5', name: 'Greek Yogurt', calories: 59, protein: 10, carbs: 3.6, fat: 0.4, sodium: 36, sugar: 3.2, serving: '100g' },
  { id: 'f6', name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, sodium: 1, sugar: 12, serving: '1 medium' },
  { id: 'f7', name: 'Almonds', calories: 579, protein: 21, carbs: 22, fat: 50, sodium: 1, sugar: 4, serving: '100g' },
  { id: 'f8', name: 'Eggs', calories: 155, protein: 13, carbs: 1.1, fat: 11, sodium: 124, sugar: 0.4, serving: '2 large' },
  { id: 'f9', name: 'Oatmeal', calories: 389, protein: 17, carbs: 66, fat: 7, sodium: 2, sugar: 1, serving: '100g' },
  { id: 'f10', name: 'Avocado', calories: 160, protein: 2, carbs: 9, fat: 15, sodium: 7, sugar: 0.7, serving: '1/2 fruit' },
];

// Get all custom foods
export const getCustomFoods = (userId: string): FoodEntry[] => {
  try {
    const stored = localStorage.getItem(getUserStorageKey(userId, 'customFoods'));
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

// Save custom food
export const saveCustomFood = (userId: string, food: FoodEntry): void => {
  const customFoods = getCustomFoods(userId);
  localStorage.setItem(getUserStorageKey(userId, 'customFoods'), JSON.stringify([...customFoods, food]));
};

// Get all foods (initial + custom)
export const getAllFoods = (userId: string): FoodEntry[] => {
  return [...initialFoodDatabase, ...getCustomFoods(userId)];
};

// Get meal data for a specific date
export const getMealDataForDate = (userId: string, date: Date): DayMealData => {
  const dateKey = getDateKey(date);
  try {
    const stored = localStorage.getItem(getUserStorageKey(userId, `mealData_${dateKey}`));
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Error loading meal data:', e);
  }
  
  // Return default structure
  return {
    meals: [
      { id: 'm1', name: 'Breakfast', foods: [], isExpanded: true },
      { id: 'm2', name: 'Lunch', foods: [], isExpanded: false },
      { id: 'm3', name: 'Dinner', foods: [], isExpanded: false },
      { id: 'm4', name: 'Snacks', foods: [], isExpanded: false },
    ],
    customFoods: [],
  };
};

// Save meal data for a specific date
export const saveMealDataForDate = (userId: string, date: Date, data: DayMealData): void => {
  const dateKey = getDateKey(date);
  try {
    localStorage.setItem(getUserStorageKey(userId, `mealData_${dateKey}`), JSON.stringify(data));
  } catch (e) {
    console.error('Error saving meal data:', e);
  }
};

// Calculate daily totals
export const getDailyTotals = (userId: string, date: Date) => {
  const data = getMealDataForDate(userId, date);
  return data.meals.reduce(
    (acc, meal) => {
      meal.foods.forEach(food => {
        acc.calories += food.calories;
        acc.protein += food.protein;
        acc.carbs += food.carbs;
        acc.fat += food.fat;
        acc.sodium += food.sodium || 0;
        acc.sugar += food.sugar || 0;
      });
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0, sodium: 0, sugar: 0 }
  );
};