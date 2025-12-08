import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Edit2, Trash2, Plus, X, Search, Save, ArrowUp, ArrowDown } from 'lucide-react';
import { saveMealTemplate } from '../../data/repositories/mealTemplateStorage';

interface FoodEntry {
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

interface Meal {
  id: string;
  name: string;
  foods: FoodEntry[];
  isExpanded: boolean;
}

interface MealSectionProps {
  meal: Meal;
  mealIndex: number;
  totalMeals: number;
  foodDatabase: FoodEntry[];
  userId: string;
  onToggleExpanded: (mealId: string) => void;
  onRenameMeal: (mealId: string, newName: string) => void;
  onDeleteMeal: (mealId: string) => void;
  onMoveMeal: (fromIndex: number, toIndex: number) => void;
  onAddFood: (mealId: string, food: FoodEntry) => void;
  onRemoveFood: (mealId: string, foodId: string) => void;
  onUpdateFood: (mealId: string, foodId: string, updatedFood: FoodEntry) => void;
  onAddCustomFood: (food: Omit<FoodEntry, 'id'>) => FoodEntry;
}

export function MealSection({
  meal,
  mealIndex,
  totalMeals,
  foodDatabase,
  userId,
  onToggleExpanded,
  onRenameMeal,
  onDeleteMeal,
  onMoveMeal,
  onAddFood,
  onRemoveFood,
  onUpdateFood,
  onAddCustomFood,
}: MealSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(meal.name);
  const [showFoodSearch, setShowFoodSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [editingFoodId, setEditingFoodId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleRename = () => {
    if (editName.trim()) {
      onRenameMeal(meal.id, editName.trim());
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleRename();
    } else if (e.key === 'Escape') {
      setEditName(meal.name);
      setIsEditing(false);
    }
  };

  const mealTotals = meal.foods.reduce(
    (acc, food) => ({
      calories: acc.calories + food.calories,
      protein: acc.protein + food.protein,
      carbs: acc.carbs + food.carbs,
      fat: acc.fat + food.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const handleSaveMealTemplate = () => {
    if (meal.foods.length === 0) {
      alert('Cannot save an empty meal');
      return;
    }

    const templateName = prompt('Enter a name for this saved meal:', meal.name);
    if (templateName) {
      saveMealTemplate(userId, {
        id: `template-${Date.now()}`,
        name: templateName.trim(),
        foods: meal.foods.map(food => ({ ...food })),
        createdAt: new Date().toISOString(),
      });
      alert('Meal saved successfully!');
    }
  };

  const filteredFoods = foodDatabase.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddFood = (food: FoodEntry) => {
    onAddFood(meal.id, food);
    setShowFoodSearch(false);
    setSearchQuery('');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <button
              onClick={() => onToggleExpanded(meal.id)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              {meal.isExpanded ? (
                <ChevronUp className="w-5 h-5 text-gray-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-600" />
              )}
            </button>

            {isEditing ? (
              <input
                ref={inputRef}
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onBlur={handleRename}
                onKeyDown={handleKeyPress}
                className="px-2 py-1 border border-orange-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            ) : (
              <h3 className="text-gray-900">{meal.name}</h3>
            )}

            <button
              onClick={() => setIsEditing(true)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <Edit2 className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-gray-900">{mealTotals.calories.toFixed(0)} cal</p>
              <p className="text-gray-600">
                P: {mealTotals.protein.toFixed(0)}g · C: {mealTotals.carbs.toFixed(0)}g · F: {mealTotals.fat.toFixed(0)}g
              </p>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => onMoveMeal(mealIndex, mealIndex - 1)}
                disabled={mealIndex === 0}
                className={`p-2 rounded transition-colors ${
                  mealIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-100'
                }`}
                title="Move up"
              >
                <ArrowUp className="w-4 h-4 text-gray-600" />
              </button>

              <button
                onClick={() => onMoveMeal(mealIndex, mealIndex + 1)}
                disabled={mealIndex === totalMeals - 1}
                className={`p-2 rounded transition-colors ${
                  mealIndex === totalMeals - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-100'
                }`}
                title="Move down"
              >
                <ArrowDown className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <button
              onClick={handleSaveMealTemplate}
              className="p-2 hover:bg-blue-50 rounded transition-colors"
              title="Save as template"
            >
              <Save className="w-4 h-4 text-blue-500" />
            </button>

            <button
              onClick={() => onDeleteMeal(meal.id)}
              className="p-2 hover:bg-red-50 rounded transition-colors"
            >
              <Trash2 className="w-4 h-4 text-red-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {meal.isExpanded && (
        <div className="p-4">
          {/* Food Entries */}
          {meal.foods.length > 0 && (
            <div className="space-y-2 mb-4">
              {meal.foods.map(food => (
                <div key={food.id}>
                  {editingFoodId === food.id ? (
                    <FoodEditForm
                      food={food}
                      onSave={(updatedFood) => {
                        onUpdateFood(meal.id, food.id, updatedFood);
                        setEditingFoodId(null);
                      }}
                      onCancel={() => setEditingFoodId(null)}
                    />
                  ) : (
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group">
                      <div className="flex-1">
                        <p className="text-gray-900">{food.name}</p>
                        <p className="text-gray-600">
                          {food.serving} · {food.calories} cal · P: {food.protein}g · C: {food.carbs}g · F: {food.fat}g · Na: {food.sodium}mg · Sg: {food.sugar}g
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setEditingFoodId(food.id)}
                          className="p-1 opacity-0 group-hover:opacity-100 hover:bg-blue-100 rounded transition-all"
                        >
                          <Edit2 className="w-4 h-4 text-blue-500" />
                        </button>
                        <button
                          onClick={() => onRemoveFood(meal.id, food.id)}
                          className="p-1 hover:bg-red-100 rounded transition-colors"
                        >
                          <X className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Add Food Button */}
          {!showFoodSearch && (
            <button
              onClick={() => setShowFoodSearch(true)}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-orange-400 hover:text-orange-600 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Food
            </button>
          )}

          {/* Food Search */}
          {showFoodSearch && (
            <div className="border-2 border-orange-300 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search food..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  autoFocus
                />
                <button
                  onClick={() => {
                    setShowFoodSearch(false);
                    setSearchQuery('');
                    setShowCustomForm(false);
                  }}
                  className="p-2 hover:bg-gray-100 rounded transition-colors"
                >
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              {!showCustomForm && (
                <>
                  <div className="max-h-64 overflow-y-auto space-y-1 mb-3">
                    {filteredFoods.length > 0 ? (
                      filteredFoods.map(food => (
                        <button
                          key={food.id}
                          onClick={() => handleAddFood(food)}
                          className="w-full text-left p-3 hover:bg-orange-50 rounded-lg transition-colors"
                        >
                          <p className="text-gray-900">{food.name}</p>
                          <p className="text-gray-600">
                            {food.serving} · {food.calories} cal · P: {food.protein}g · C: {food.carbs}g · F: {food.fat}g · Na: {food.sodium}mg · Sg: {food.sugar}g
                          </p>
                        </button>
                      ))
                    ) : (
                      <p className="text-center text-gray-500 py-4">No foods found</p>
                    )}
                  </div>

                  <button
                    onClick={() => setShowCustomForm(true)}
                    className="w-full py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    Create Custom Food
                  </button>
                </>
              )}

              {showCustomForm && <CustomFoodForm onAddFood={handleAddFood} onAddCustomFood={onAddCustomFood} onCancel={() => setShowCustomForm(false)} />}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface CustomFoodFormProps {
  onAddFood: (food: FoodEntry) => void;
  onAddCustomFood: (food: Omit<FoodEntry, 'id'>) => FoodEntry;
  onCancel: () => void;
}

function CustomFoodForm({ onAddFood, onAddCustomFood, onCancel }: CustomFoodFormProps) {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');
  const [sodium, setSodium] = useState('');
  const [sugar, setSugar] = useState('');
  const [serving, setServing] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && calories && protein && carbs && fat && serving) {
      const customFood = onAddCustomFood({
        name,
        calories: parseFloat(calories),
        protein: parseFloat(protein),
        carbs: parseFloat(carbs),
        fat: parseFloat(fat),
        sodium: parseFloat(sodium) || 0,
        sugar: parseFloat(sugar) || 0,
        serving,
      });
      onAddFood(customFood);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h4 className="text-gray-900">Create Custom Food</h4>
      
      <input
        type="text"
        placeholder="Food name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        required
      />

      <input
        type="text"
        placeholder="Serving size (e.g., 100g, 1 cup)"
        value={serving}
        onChange={(e) => setServing(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        required
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          type="number"
          step="0.1"
          placeholder="Calories"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          required
        />

        <input
          type="number"
          step="0.1"
          placeholder="Protein (g)"
          value={protein}
          onChange={(e) => setProtein(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          required
        />

        <input
          type="number"
          step="0.1"
          placeholder="Carbs (g)"
          value={carbs}
          onChange={(e) => setCarbs(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          required
        />

        <input
          type="number"
          step="0.1"
          placeholder="Fat (g)"
          value={fat}
          onChange={(e) => setFat(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          required
        />

        <input
          type="number"
          step="0.1"
          placeholder="Sodium (mg)"
          value={sodium}
          onChange={(e) => setSodium(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />

        <input
          type="number"
          step="0.1"
          placeholder="Sugar (g)"
          value={sugar}
          onChange={(e) => setSugar(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          Add Food
        </button>
      </div>
    </form>
  );
}

interface FoodEditFormProps {
  food: FoodEntry;
  onSave: (food: FoodEntry) => void;
  onCancel: () => void;
}

function FoodEditForm({ food, onSave, onCancel }: FoodEditFormProps) {
  const [name, setName] = useState(food.name);
  const [calories, setCalories] = useState(food.calories.toString());
  const [protein, setProtein] = useState(food.protein.toString());
  const [carbs, setCarbs] = useState(food.carbs.toString());
  const [fat, setFat] = useState(food.fat.toString());
  const [sodium, setSodium] = useState((food.sodium || 0).toString());
  const [sugar, setSugar] = useState((food.sugar || 0).toString());
  const [serving, setServing] = useState(food.serving);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...food,
      name,
      calories: parseFloat(calories),
      protein: parseFloat(protein),
      carbs: parseFloat(carbs),
      fat: parseFloat(fat),
      sodium: parseFloat(sodium) || 0,
      sugar: parseFloat(sugar) || 0,
      serving,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 bg-blue-50 border-2 border-blue-300 rounded-lg space-y-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Food name"
        required
      />

      <input
        type="text"
        value={serving}
        onChange={(e) => setServing(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Serving"
        required
      />

      <div className="grid grid-cols-2 gap-2">
        <input
          type="number"
          step="0.1"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Calories"
          required
        />
        <input
          type="number"
          step="0.1"
          value={protein}
          onChange={(e) => setProtein(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Protein (g)"
          required
        />
        <input
          type="number"
          step="0.1"
          value={carbs}
          onChange={(e) => setCarbs(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Carbs (g)"
          required
        />
        <input
          type="number"
          step="0.1"
          value={fat}
          onChange={(e) => setFat(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Fat (g)"
          required
        />
        <input
          type="number"
          step="0.1"
          value={sodium}
          onChange={(e) => setSodium(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Sodium (mg)"
        />
        <input
          type="number"
          step="0.1"
          value={sugar}
          onChange={(e) => setSugar(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Sugar (g)"
        />
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Save
        </button>
      </div>
    </form>
  );
}