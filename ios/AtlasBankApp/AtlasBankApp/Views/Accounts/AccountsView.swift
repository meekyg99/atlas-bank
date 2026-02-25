import SwiftUI

struct AccountsView: View {
    @EnvironmentObject private var appVM: AppViewModel

    var body: some View {
        NavigationStack {
            List {
                Section("Accounts") {
                    ForEach(appVM.accounts) { account in
                        VStack(alignment: .leading, spacing: 6) {
                            Text(account.name).font(.headline)

                            HStack(spacing: 16) {
                                Label(account.maskedNumber, systemImage: "number.circle")
                                    .font(.caption)
                                    .foregroundStyle(.secondary)

                                Label("Routing: \(account.routingNumber)", systemImage: "arrow.triangle.branch")
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                            }

                            Text(account.balance as NSNumber, format: .currency(code: account.currency))
                                .font(.title3.bold())
                                .foregroundStyle(AtlasTheme.primary)
                        }
                        .padding(.vertical, 8)
                    }
                }

                Section("Transactions") {
                    ForEach(appVM.transactions) { tx in
                        HStack {
                            VStack(alignment: .leading) {
                                Text(tx.title)
                                Text(tx.category).font(.caption).foregroundStyle(.secondary)
                            }
                            Spacer()
                            Text(tx.amount as NSNumber, format: .currency(code: "USD"))
                                .foregroundStyle(tx.amount < 0 ? .red : .green)
                        }
                    }
                }
            }
            .navigationTitle("Accounts")
        }
    }
}

#Preview {
    AccountsView().environmentObject(AppViewModel())
}
