@MainActor
class MealTemplateVM: ObservableObject {
    @Published var meals: [Meal] = []

    func load(date: String) async {
        do {
            let result = try await API.shared.fetchMeals(date: date, token: auth.token)
            meals = result.map { meal in
                var m = meal
                m.isExpanded = false
                return m
            }
        } catch {
            print("Error: \(error)")
        }
    }
}
