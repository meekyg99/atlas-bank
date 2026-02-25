import SwiftUI

struct CardsView: View {
    @EnvironmentObject private var appVM: AppViewModel

    var body: some View {
        NavigationStack {
            List {
                ForEach(appVM.cards) { card in
                    VStack(alignment: .leading, spacing: 10) {
                        Text(card.nickname).font(.headline)
                        Text("•••• \(card.last4)").foregroundStyle(.secondary)
                        Text("Daily limit: \(card.dailyLimit as NSNumber, format: .currency(code: "USD"))")
                            .font(.subheadline)

                        Toggle(isOn: Binding(
                            get: { card.isFrozen },
                            set: { _ in appVM.toggleFreeze(cardId: card.id) }
                        )) {
                            Text("Frozen")
                        }
                    }
                    .padding(.vertical, 8)
                }
            }
            .navigationTitle("Cards")
        }
    }
}

#Preview {
    CardsView().environmentObject(AppViewModel())
}
