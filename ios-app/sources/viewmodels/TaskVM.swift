import Foundation

@MainActor
class TaskVM: ObservableObject {
    @Published var tasks: [Task] = []

    func load() async {
        tasks = (try? await API.shared.getTasks()) ?? []
    }

    func add(title: String) async {
        _ = try? await API.shared.createTask(title: title)
        await load()
    }
}
