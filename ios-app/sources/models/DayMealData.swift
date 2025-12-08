struct DayMealData: Codable, Identifiable {
  let meals: [Meal]
  let customFoods: [FoodEntry]
}
