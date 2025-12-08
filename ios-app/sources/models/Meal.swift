struct Meal: Codable, Identifiable {
    let id: Int
    let name: String
    let foods: [FoodEntry]
    var isExpanded: Bool = false
}
