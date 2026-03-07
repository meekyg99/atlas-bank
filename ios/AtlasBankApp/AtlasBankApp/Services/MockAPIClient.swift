import Foundation

final class MockAPIClient: APIClient {
    func signIn(email: String, password: String) async throws -> SignInResponse {
        try await Task.sleep(nanoseconds: 300_000_000)
        return SignInResponse(requiresMFA: true)
    }

    func signUp(email: String, username: String, password: String) async throws -> SignUpResponse {
        try await Task.sleep(nanoseconds: 400_000_000)
        return SignUpResponse(requiresMFA: true, username: username)
    }

    func verifyMFA(code: String) async throws -> Bool {
        try await Task.sleep(nanoseconds: 250_000_000)
        return code.count == 6
    }

    func fetchDashboard() async throws -> DashboardResponse {
        try await Task.sleep(nanoseconds: 250_000_000)

        let accounts: [BankAccount] = [
            .init(name: "Checking", maskedNumber: "•••• 1209", routingNumber: "021000021", balance: 752841.33, currency: "USD"),
            .init(name: "Savings", maskedNumber: "•••• 4421", routingNumber: "021000021", balance: 245918.76, currency: "USD"),
            .init(name: "Momentum Savings", maskedNumber: "•••• 7735", routingNumber: "021000021", balance: 128450.00, currency: "USD"),
            .init(name: "Premium Savings", maskedNumber: "•••• 3382", routingNumber: "021000021", balance: 142610.30, currency: "USD"),
            .init(name: "Money Market", maskedNumber: "•••• 5590", routingNumber: "021000021", balance: 17612.50, currency: "USD")
        ]

        let transactions: [BankTransaction] = [
            .init(title: "Payroll", date: .now.addingTimeInterval(-86400), amount: 3200, category: "Income"),
            .init(title: "Groceries", date: .now.addingTimeInterval(-30000), amount: -82.19, category: "Food"),
            .init(title: "Electric Bill", date: .now.addingTimeInterval(-150000), amount: -121.03, category: "Utilities")
        ]

        let cards: [CardModel] = [
            .init(nickname: "Primary Debit", last4: "9090", isFrozen: false, dailyLimit: 1500),
            .init(nickname: "Virtual Card", last4: "1118", isFrozen: true, dailyLimit: 300)
        ]

        return DashboardResponse(accounts: accounts, transactions: transactions, cards: cards)
    }

    func createTransfer(toAccount: String, amount: Decimal, note: String?) async throws {
        try await Task.sleep(nanoseconds: 300_000_000)
    }
}
