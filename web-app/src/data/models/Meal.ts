import { FoodEntry } from './FoodEntry';

export interface Meal {
  id: string;
  name: string;
  foods: FoodEntry[];
  isExpanded: boolean;
}