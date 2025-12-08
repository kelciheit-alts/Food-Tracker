import { FoodEntry } from './FoodEntry';
import { Meal } from './Meal';

export interface DayMealData {
  meals: Meal[];
  customFoods: FoodEntry[];
}