import { FoodEntry } from './FoodEntry';

export interface MealTemplate {
  id: string;
  name: string;
  foods: FoodEntry[];
  createdAt: string;
}