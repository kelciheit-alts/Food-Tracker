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

    func createTask(title: String) async throws -> Task {
        var req = URLRequest(url: base.appendingPathComponent("tasks"))
        req.httpMethod = "POST"
        req.addValue("application/json", forHTTPHeaderField: "Content-Type")
        req.httpBody = try JSONEncoder().encode(["title": title])

        let (data, _) = try await URLSession.shared.data(for: req)
        return try JSONDecoder().decode(Task.self, from: data)
    }
}
