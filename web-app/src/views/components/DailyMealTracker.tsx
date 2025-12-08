import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus, BookOpen } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { MealSection } from './MealSection';
import { SavedMealsPanel } from './SavedMealsPanel';
import { 
  getAllFoods, 
  getMealDataForDate, 
  saveMealDataForDate,
  saveCustomFood 
} from '../../data/repositories/mealStorage';
import { Meal } from '../../data/models/Meal';
import { FoodEntry } from '../../data/models/FoodEntry';

interface DailyMealTrackerProps {
  userId: string;
  selectedDate?: Date;
}

export function DailyMealTracker({ userId, selectedDate }: DailyMealTrackerProps) {
  const [currentDate, setCurrentDate] = useState(selectedDate || new Date());
  const [meals, setMeals] = useState<Meal[]>([]);
  const [foodDatabase, setFoodDatabase] = useState<FoodEntry[]>(getAllFoods(userId));
  const [showSavedMeals, setShowSavedMeals] = useState(false);

  // Load data when date changes
  useEffect(() => {
    const data = getMealDataForDate(userId, currentDate);
    setMeals(data.meals);
    setFoodDatabase(getAllFoods(userId));
  }, [currentDate, userId]);

  // Save data when meals change
  useEffect(() => {
    if (meals.length > 0) {
      saveMealDataForDate(userId, currentDate, { meals, customFoods: [] });
    }
  }, [meals, currentDate, userId]);

  // Update current date when selectedDate prop changes
  useEffect(() => {
    if (selectedDate) {
      setCurrentDate(selectedDate);
    }
  }, [selectedDate]);

  const previousDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 1);
    setCurrentDate(newDate);
  };

  const nextDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 1);
    setCurrentDate(newDate);
  };

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const addMeal = () => {
    const newMeal: Meal = {
      id: `m${Date.now()}`,
      name: `Meal ${meals.length + 1}`,
      foods: [],
      isExpanded: true,
    };
    setMeals([...meals, newMeal]);
  };

  const toggleMealExpanded = (mealId: string) => {
    setMeals(meals.map(meal =>
      meal.id === mealId ? { ...meal, isExpanded: !meal.isExpanded } : meal
    ));
  };

  const renameMeal = (mealId: string, newName: string) => {
    setMeals(meals.map(meal =>
      meal.id === mealId ? { ...meal, name: newName } : meal
    ));
  };

  const deleteMeal = (mealId: string) => {
    setMeals(meals.filter(meal => meal.id !== mealId));
  };

  const addFoodToMeal = (mealId: string, food: FoodEntry) => {
    setMeals(meals.map(meal =>
      meal.id === mealId ? { ...meal, foods: [...meal.foods, { ...food, id: `${food.id}-${Date.now()}` }] } : meal
    ));
  };

  const removeFoodFromMeal = (mealId: string, foodId: string) => {
    setMeals(meals.map(meal =>
      meal.id === mealId ? { ...meal, foods: meal.foods.filter(food => food.id !== foodId) } : meal
    ));
  };

  const addCustomFood = (food: Omit<FoodEntry, 'id'>) => {
    const newFood: FoodEntry = {
      ...food,
      id: `custom-${Date.now()}`,
    };
    saveCustomFood(userId, newFood);
    setFoodDatabase(getAllFoods(userId));
    return newFood;
  };

  const updateFoodEntry = (mealId: string, foodId: string, updatedFood: FoodEntry) => {
    setMeals(meals.map(meal =>
      meal.id === mealId 
        ? { ...meal, foods: meal.foods.map(food => food.id === foodId ? updatedFood : food) }
        : meal
    ));
  };

  // Calculate totals
  const totals = meals.reduce(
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

  const macroData = [
    { name: 'Protein', value: totals.protein, color: '#3b82f6' },
    { name: 'Carbs', value: totals.carbs, color: '#10b981' },
    { name: 'Fat', value: totals.fat, color: '#f59e0b' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Date Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <button
            onClick={previousDay}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          
          <h1 className="text-gray-900">{formatDate(currentDate)}</h1>
          
          <button
            onClick={nextDay}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Macro Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-gray-900 mb-6">Daily Summary</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-col justify-center space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Total Calories</span>
              <span className="text-gray-900">{totals.calories.toFixed(0)} kcal</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <span className="text-blue-700">Protein</span>
              <span className="text-blue-900">{totals.protein.toFixed(1)}g</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <span className="text-green-700">Carbs</span>
              <span className="text-green-900">{totals.carbs.toFixed(1)}g</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-amber-50 rounded-lg">
              <span className="text-amber-700">Fat</span>
              <span className="text-amber-900">{totals.fat.toFixed(1)}g</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <span className="text-purple-700">Sodium</span>
              <span className="text-purple-900">{totals.sodium.toFixed(1)}mg</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-pink-50 rounded-lg">
              <span className="text-pink-700">Sugar</span>
              <span className="text-pink-900">{totals.sugar.toFixed(1)}g</span>
            </div>
          </div>
        </div>
      </div>

      {/* Add Meal Button */}
      <button
        onClick={addMeal}
        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 mb-4"
      >
        <Plus className="w-5 h-5" />
        Add Meal
      </button>

      {/* Saved Meals Toggle */}
      <button
        onClick={() => setShowSavedMeals(!showSavedMeals)}
        className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 mb-6"
      >
        <BookOpen className="w-5 h-5" />
        {showSavedMeals ? 'Hide' : 'View'} Saved Meals
      </button>

      {/* Saved Meals Panel */}
      {showSavedMeals && (
        <SavedMealsPanel
          userId={userId}
          onAddMealFromTemplate={(templateName, templateFoods) => {
            const newMeal: Meal = {
              id: `m${Date.now()}`,
              name: templateName,
              foods: templateFoods,
              isExpanded: true,
            };
            setMeals([...meals, newMeal]);
            setShowSavedMeals(false);
          }}
        />
      )}

      {/* Meal Sections */}
      <div className="space-y-4">
        {meals.map((meal, index) => (
          <MealSection
            key={meal.id}
            meal={meal}
            mealIndex={index}
            totalMeals={meals.length}
            foodDatabase={foodDatabase}
            userId={userId}
            onToggleExpanded={toggleMealExpanded}
            onRenameMeal={renameMeal}
            onDeleteMeal={deleteMeal}
            onMoveMeal={(fromIndex, toIndex) => {
              const newMeals = [...meals];
              const [removed] = newMeals.splice(fromIndex, 1);
              newMeals.splice(toIndex, 0, removed);
              setMeals(newMeals);
            }}
            onAddFood={addFoodToMeal}
            onRemoveFood={removeFoodFromMeal}
            onUpdateFood={updateFoodEntry}
            onAddCustomFood={addCustomFood}
          />
        ))}
      </div>
    </div>
  );
}