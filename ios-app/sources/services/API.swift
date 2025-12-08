import Foundation

class API {
    static let shared = API()
    private let base = URL(string: "http://localhost:3000")!

    func getTasks() async throws -> [Task] {
        let (data, _) = try await URLSession.shared.data(
            from: base.appendingPathComponent("tasks")
        )
        return try JSONDecoder().decode([Task].self, from: data)
    }

    func fetchMeals(date: String, token: String) async throws -> [Meal] {
        let url = URL(string: "\(baseURL)/meals/\(date)")!

        var request = URLRequest(url: url)
        request.addValue("Bearer \(token)", forHTTPHeaderField: "Authorization")

        let (data, _) = try await URLSession.shared.data(for: request)
        return try JSONDecoder().decode([Meal].self, from: data)
    }

}
