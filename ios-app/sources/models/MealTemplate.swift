struct MealTemplate: Codable, Identifiable {
    let id: String
    let name: String
    let foods: [FoodEntry]
    let createdAt: String
}
