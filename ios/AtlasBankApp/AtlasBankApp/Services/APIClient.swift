import Foundation

struct SignInResponse {
    let requiresMFA: Bool
}

struct DashboardResponse {
    let accounts: [BankAccount]
    let transactions: [BankTransaction]
    let cards: [CardModel]
}

protocol APIClient {
    func signIn(email: String, password: String) async throws -> SignInResponse
    func verifyMFA(code: String) async throws -> Bool
    func fetchDashboard() async throws -> DashboardResponse
    func createTransfer(toAccount: String, amount: Decimal, note: String?) async throws
}
