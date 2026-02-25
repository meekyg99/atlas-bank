import Foundation

struct BankAccount: Identifiable {
    let id = UUID()
    let name: String
    let maskedNumber: String
    let routingNumber: String
    let balance: Decimal
    let currency: String
}

struct BankTransaction: Identifiable {
    let id = UUID()
    let title: String
    let date: Date
    let amount: Decimal
    let category: String
}

struct CardModel: Identifiable {
    let id = UUID()
    let nickname: String
    let last4: String
    var isFrozen: Bool
    var dailyLimit: Decimal
}
