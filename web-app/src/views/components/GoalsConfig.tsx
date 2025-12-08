import { useState } from 'react';
import { X, Target } from 'lucide-react';
import { getUserGoals, saveUserGoals } from '../../data/repositories/goalsStorage';
import { UserGoals } from '../../data/models/UserGoals';


interface GoalsConfigProps {
  userId: string;
  onClose: () => void;
}

export function GoalsConfig({ userId, onClose }: GoalsConfigProps) {
  const currentGoals = getUserGoals(userId);
  const [goals, setGoals] = useState<UserGoals>(currentGoals);

  const handleSave = () => {
    saveUserGoals(userId, goals);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="w-6 h-6 text-orange-500" />
            <h2 className="text-gray-900">Daily Goals</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded transition-colors">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Max Calories (kcal)</label>
            <input
              type="number"
              value={goals.maxCalories}
              onChange={(e) => setGoals({ ...goals, maxCalories: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Max Protein (g)</label>
            <input
              type="number"
              value={goals.maxProtein}
              onChange={(e) => setGoals({ ...goals, maxProtein: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Max Carbs (g)</label>
            <input
              type="number"
              value={goals.maxCarbs}
              onChange={(e) => setGoals({ ...goals, maxCarbs: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Max Fat (g)</label>
            <input
              type="number"
              value={goals.maxFat}
              onChange={(e) => setGoals({ ...goals, maxFat: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Max Sodium (mg)</label>
            <input
              type="number"
              value={goals.maxSodium}
              onChange={(e) => setGoals({ ...goals, maxSodium: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Max Sugar (g)</label>
            <input
              type="number"
              value={goals.maxSugar}
              onChange={(e) => setGoals({ ...goals, maxSugar: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Save Goals
          </button>
        </div>
      </div>
    </div>
  );
}
