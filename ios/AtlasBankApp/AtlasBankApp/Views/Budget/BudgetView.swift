import SwiftUI

struct BudgetView: View {
    private let monthlyBudget: Decimal = 3500
    private let spent: Decimal = 1824.50

    private var ratio: Double {
        let b = NSDecimalNumber(decimal: monthlyBudget).doubleValue
        let s = NSDecimalNumber(decimal: spent).doubleValue
        return min(max(s / b, 0), 1)
    }

    var body: some View {
        NavigationStack {
            VStack(alignment: .leading, spacing: 18) {
                Text("Monthly Budget")
                    .font(.title3.bold())

                ProgressView(value: ratio)
                    .tint(AtlasTheme.accent)
                    .scaleEffect(x: 1, y: 2, anchor: .center)

                HStack {
                    VStack(alignment: .leading) {
                        Text("Spent")
                            .foregroundStyle(.secondary)
                        Text(spent as NSNumber, format: .currency(code: "USD"))
                            .font(.title3.bold())
                    }
                    Spacer()
                    VStack(alignment: .trailing) {
                        Text("Budget")
                            .foregroundStyle(.secondary)
                        Text(monthlyBudget as NSNumber, format: .currency(code: "USD"))
                            .font(.title3.bold())
                    }
                }

                Spacer()
            }
            .padding()
            .navigationTitle("Budget")
            .background(AtlasTheme.background)
        }
    }
}

#Preview {
    BudgetView()
}
