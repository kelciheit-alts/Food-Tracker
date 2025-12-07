import SwiftUI

struct ContentView: View {
    @StateObject var vm = TaskVM()

    var body: some View {
        VStack {
            Button("Add Task") {
                Task {
                    await vm.add(title: "New Task")
                }
            }

            List(vm.tasks) { task in
                Text(task.title)
            }
        }
        .task {
            await vm.load()
        }
    }
}
