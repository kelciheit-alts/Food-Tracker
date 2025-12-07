import { Clock, Users, Flame, ChefHat, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MealPageProps {
  mealId: string | null;
  onNavigate: (page: 'home' | 'calendar') => void;
}

const mealDatabase: Record<string, {
  name: string;
  image: string;
  prepTime: string;
  servings: number;
  calories: number;
  category: string;
  ingredients: string[];
  instructions: string[];
}> = {
  '1': {
    name: 'Grilled Chicken Salad',
    image: 'healthy salad',
    prepTime: '20 mins',
    servings: 2,
    calories: 380,
    category: 'Lunch',
    ingredients: [
      '2 chicken breasts',
      '4 cups mixed greens',
      '1 cup cherry tomatoes',
      '1/2 cucumber',
      '1/4 red onion',
      '2 tbsp olive oil',
      '1 tbsp balsamic vinegar',
    ],
    instructions: [
      'Season chicken breasts with salt, pepper, and herbs',
      'Grill chicken for 6-7 minutes per side until cooked through',
      'Let chicken rest for 5 minutes, then slice',
      'Prepare salad with mixed greens, tomatoes, cucumber, and onion',
      'Add sliced chicken on top',
      'Drizzle with olive oil and balsamic vinegar',
    ],
  },
  '2': {
    name: 'Margherita Pizza',
    image: 'pizza margherita',
    prepTime: '45 mins',
    servings: 4,
    calories: 520,
    category: 'Dinner',
    ingredients: [
      '1 pizza dough',
      '1 cup tomato sauce',
      '8 oz fresh mozzarella',
      'Fresh basil leaves',
      '2 tbsp olive oil',
      'Salt to taste',
    ],
    instructions: [
      'Preheat oven to 475°F (245°C)',
      'Roll out pizza dough on a floured surface',
      'Spread tomato sauce evenly over the dough',
      'Tear mozzarella and distribute over sauce',
      'Drizzle with olive oil and season with salt',
      'Bake for 12-15 minutes until crust is golden',
      'Top with fresh basil leaves before serving',
    ],
  },
};

export function MealPage({ mealId, onNavigate }: MealPageProps) {
  const meal = mealId ? mealDatabase[mealId] : null;

  if (!meal) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="text-center py-12">
          <p className="text-gray-600">Meal not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => onNavigate('home')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <ImageWithFallback
          src={`https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=400&fit=crop`}
          alt={meal.name}
          className="w-full h-64 object-cover"
        />

        <div className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-gray-900 mb-2">{meal.name}</h1>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full">
                {meal.category}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <Clock className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-gray-600">Prep Time</p>
                <p className="text-gray-900">{meal.prepTime}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <Users className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-gray-600">Servings</p>
                <p className="text-gray-900">{meal.servings}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <Flame className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-gray-600">Calories</p>
                <p className="text-gray-900">{meal.calories}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <ChefHat className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-gray-600">Difficulty</p>
                <p className="text-gray-900">Easy</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-gray-900 mb-4">Ingredients</h2>
              <ul className="space-y-2">
                {meal.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></span>
                    <span className="text-gray-700">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-gray-900 mb-4">Instructions</h2>
              <ol className="space-y-3">
                {meal.instructions.map((instruction, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{instruction}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 flex gap-4">
            <button className="flex-1 bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors">
              Add to Calendar
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              Save Recipe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
