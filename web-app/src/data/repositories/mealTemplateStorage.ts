import { FoodEntry } from './mealStorage';

export interface MealTemplate {
  id: string;
  name: string;
  foods: FoodEntry[];
  createdAt: string;
}

// Get user-specific storage key
const getUserStorageKey = (userId: string): string => {
  return `user_${userId}_mealTemplates`;
};

// Get all meal templates for a user
export const getMealTemplates = (userId: string): MealTemplate[] => {
  try {
    const stored = localStorage.getItem(getUserStorageKey(userId));
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

// Save meal template
export const saveMealTemplate = (userId: string, template: MealTemplate): void => {
  const templates = getMealTemplates(userId);
  localStorage.setItem(getUserStorageKey(userId), JSON.stringify([...templates, template]));
};

// Delete meal template
export const deleteMealTemplate = (userId: string, templateId: string): void => {
  const templates = getMealTemplates(userId);
  const filtered = templates.filter(t => t.id !== templateId);
  localStorage.setItem(getUserStorageKey(userId), JSON.stringify(filtered));
};

// Update meal template
export const updateMealTemplate = (userId: string, template: MealTemplate): void => {
  const templates = getMealTemplates(userId);
  const updated = templates.map(t => t.id === template.id ? template : t);
  localStorage.setItem(getUserStorageKey(userId), JSON.stringify(updated));
};
