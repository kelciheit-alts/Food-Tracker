import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { getMealTemplates, deleteMealTemplate } from '../../data/repositories/mealTemplateStorage';
import { MealTemplate } from '../../data/models/MealTemplate';
import { FoodEntry } from '../../data/models/FoodEntry';

interface SavedMealsPanelProps {
  userId: string;
  onAddMealFromTemplate: (templateName: string, foods: FoodEntry[]) => void;
}

export function SavedMealsPanel({ userId, onAddMealFromTemplate }: SavedMealsPanelProps) {
  const [templates, setTemplates] = useState<MealTemplate[]>(getMealTemplates(userId));
  const [expandedTemplateId, setExpandedTemplateId] = useState<string | null>(null);

  const handleDelete = (templateId: string) => {
    deleteMealTemplate(userId, templateId);
    setTemplates(getMealTemplates(userId));
  };

  const handleAdd = (template: MealTemplate) => {
    // Create new instances of foods with unique IDs
    const newFoods = template.foods.map(food => ({
      ...food,
      id: `${food.id}-${Date.now()}-${Math.random()}`,
    }));
    onAddMealFromTemplate(template.name, newFoods);
  };

  const toggleExpand = (templateId: string) => {
    setExpandedTemplateId(expandedTemplateId === templateId ? null : templateId);
  };

  const getTotals = (foods: FoodEntry[]) => {
    return foods.reduce(
      (acc, food) => ({
        calories: acc.calories + food.calories,
        protein: acc.protein + food.protein,
        carbs: acc.carbs + food.carbs,
        fat: acc.fat + food.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  };

  if (templates.length === 0) {
    return (
      <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
        <p className="text-center text-blue-700">
          No saved meals yet. Save a meal from the meal sections below to quickly add it later!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-6">
      <h3 className="text-gray-900 mb-4">Saved Meals</h3>
      <div className="space-y-2">
        {templates.map(template => {
          const totals = getTotals(template.foods);
          const isExpanded = expandedTemplateId === template.id;

          return (
            <div key={template.id} className="bg-white rounded-lg border border-blue-200 overflow-hidden">
              <div className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <button
                    onClick={() => toggleExpand(template.id)}
                    className="flex items-center gap-2 flex-1 text-left"
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-600" />
                    )}
                    <span className="text-gray-900">{template.name}</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleAdd(template)}
                      className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </button>
                    <button
                      onClick={() => handleDelete(template.id)}
                      className="p-1 hover:bg-red-100 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>

                <div className="text-gray-600">
                  {totals.calories.toFixed(0)} cal · P: {totals.protein.toFixed(0)}g · C: {totals.carbs.toFixed(0)}g · F: {totals.fat.toFixed(0)}g
                </div>

                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-gray-200 space-y-2">
                    {template.foods.map((food, idx) => (
                      <div key={idx} className="text-gray-700 bg-gray-50 p-2 rounded">
                        <p className="text-gray-900">{food.name}</p>
                        <p className="text-gray-600">
                          {food.serving} · {food.calories} cal
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}