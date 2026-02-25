import SwiftUI

struct DashboardView: View {
    @EnvironmentObject private var appVM: AppViewModel

    private var totalBalance: Decimal {
        appVM.accounts.map(\.balance).reduce(0, +)
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    Text("Welcome, \(appVM.userFirstName)")
                        .font(.title2.bold())

                    VStack(alignment: .leading, spacing: 8) {
                        Text("Total Balance")
                            .foregroundStyle(AtlasTheme.textSecondary)
                        Text(totalBalance as NSNumber, format: .currency(code: "USD"))
                            .font(.largeTitle.bold())
                            .foregroundStyle(AtlasTheme.primary)
                    }
                    .padding()
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(.white)
                    .clipShape(RoundedRectangle(cornerRadius: 16))

                    Text("Recent Activity")
                        .font(.headline)

                    ForEach(appVM.transactions.prefix(5)) { tx in
                        HStack {
                            VStack(alignment: .leading) {
                                Text(tx.title).font(.subheadline.bold())
                                Text(tx.category).font(.caption).foregroundStyle(.secondary)
                            }
                            Spacer()
                            Text(tx.amount as NSNumber, format: .currency(code: "USD"))
                                .foregroundStyle(tx.amount < 0 ? .red : .green)
                        }
                        .padding()
                        .background(.white)
                        .clipShape(RoundedRectangle(cornerRadius: 12))
                    }
                }
                .padding()
            }
            .background(AtlasTheme.background)
            .navigationTitle("Dashboard")
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Refresh") {
                        Task {
                            try? await appVM.loadDashboard()
                        }
                    }
                }
            }
            .task {
                if appVM.accounts.isEmpty {
                    try? await appVM.loadDashboard()
                }
            }
        }
    }
}

#Preview {
    DashboardView().environmentObject(AppViewModel())
}
