struct User: Codable, Identifiable {
    let id: String
    let email: String
    let password: String
    let createdAt: String
}
