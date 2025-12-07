export interface UserGoals {
  maxCalories: number;
  maxProtein: number;
  maxCarbs: number;
  maxFat: number;
  maxSodium: number;
  maxSugar: number;
}

const DEFAULT_GOALS: UserGoals = {
  maxCalories: 2000,
  maxProtein: 150,
  maxCarbs: 250,
  maxFat: 65,
  maxSodium: 2300,
  maxSugar: 50,
};

// Get user-specific storage key
const getUserStorageKey = (userId: string): string => {
  return `user_${userId}_goals`;
};

// Get user goals
export const getUserGoals = (userId: string): UserGoals => {
  try {
    const stored = localStorage.getItem(getUserStorageKey(userId));
    return stored ? JSON.parse(stored) : DEFAULT_GOALS;
  } catch {
    return DEFAULT_GOALS;
  }
};

// Save user goals
export const saveUserGoals = (userId: string, goals: UserGoals): void => {
  localStorage.setItem(getUserStorageKey(userId), JSON.stringify(goals));
};
