import Foundation

final class LiveAPIClient: APIClient {
    private let baseURL: URL

    init(baseURL: URL) {
        self.baseURL = baseURL
    }

    func signIn(email: String, password: String) async throws -> SignInResponse {
        _ = baseURL
        // TODO: Wire to Auth service endpoint.
        return SignInResponse(requiresMFA: true)
    }

    func signUp(email: String, username: String, password: String) async throws -> SignUpResponse {
        _ = baseURL
        // TODO: Wire to Auth service sign-up endpoint.
        return SignUpResponse(requiresMFA: true, username: username)
    }

    func verifyMFA(code: String) async throws -> Bool {
        _ = baseURL
        // TODO: Wire to MFA endpoint.
        return code.count == 6
    }

    func fetchDashboard() async throws -> DashboardResponse {
        _ = baseURL
        // TODO: Wire to Accounts + Transactions + Cards endpoints.
        return try await MockAPIClient().fetchDashboard()
    }

    func createTransfer(toAccount: String, amount: Decimal, note: String?) async throws {
        _ = baseURL
        // TODO: Wire to Transfers endpoint.
    }
}
