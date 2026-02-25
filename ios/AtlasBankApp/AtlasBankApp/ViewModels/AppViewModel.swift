import Foundation

@MainActor
final class AppViewModel: ObservableObject {
    private let apiClient: APIClient

    @Published var isAuthenticated = false
    @Published var requiresMFA = false
    @Published var userFirstName = "Shagufta"
    @Published var isLoading = false
    @Published var errorMessage: String?

    @Published var accounts: [BankAccount] = []
    @Published var transactions: [BankTransaction] = []
    @Published var cards: [CardModel] = []

    init(apiClient: APIClient = MockAPIClient()) {
        self.apiClient = apiClient
    }

    func signIn(email: String, password: String) async {
        guard !email.isEmpty, !password.isEmpty else {
            errorMessage = "Email and password are required."
            return
        }

        isLoading = true
        defer { isLoading = false }

        do {
            let response = try await apiClient.signIn(email: email, password: password)
            requiresMFA = response.requiresMFA
            isAuthenticated = true
            errorMessage = nil
        } catch {
            errorMessage = "Sign in failed. Please try again."
        }
    }

    func verifyMFA(code: String) async {
        isLoading = true
        defer { isLoading = false }

        do {
            let isValid = try await apiClient.verifyMFA(code: code)
            if isValid {
                try await loadDashboard()
                errorMessage = nil
            } else {
                errorMessage = "Invalid verification code."
            }
        } catch {
            errorMessage = "Verification failed."
        }
    }

    func loadDashboard() async throws {
        let dashboard = try await apiClient.fetchDashboard()
        accounts = dashboard.accounts
        transactions = dashboard.transactions
        cards = dashboard.cards
        if requiresMFA {
            requiresMFA = false
        }
    }

    func sendTransfer(toAccount: String, amountText: String, note: String) async -> Bool {
        guard let amount = Decimal(string: amountText), amount > 0 else {
            errorMessage = "Enter a valid transfer amount."
            return false
        }

        isLoading = true
        defer { isLoading = false }

        do {
            try await apiClient.createTransfer(toAccount: toAccount, amount: amount, note: note.isEmpty ? nil : note)
            errorMessage = nil
            return true
        } catch {
            errorMessage = "Transfer failed. Try again."
            return false
        }
    }

    func signOut() {
        isAuthenticated = false
        requiresMFA = false
        accounts = []
        transactions = []
        cards = []
    }

    func toggleFreeze(cardId: UUID) {
        guard let idx = cards.firstIndex(where: { $0.id == cardId }) else { return }
        cards[idx].isFrozen.toggle()
    }
}
