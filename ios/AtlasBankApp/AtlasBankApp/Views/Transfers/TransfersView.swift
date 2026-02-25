import SwiftUI

struct TransfersView: View {
    @EnvironmentObject private var appVM: AppViewModel
    @State private var toAccount = ""
    @State private var amount = ""
    @State private var note = ""
    @State private var didSubmit = false

    var body: some View {
        NavigationStack {
            Form {
                Section("New Transfer") {
                    TextField("Recipient account", text: $toAccount)
                    TextField("Amount (USD)", text: $amount)
                        .keyboardType(.decimalPad)
                    TextField("Note", text: $note)
                }

                Button("Send Transfer") {
                    Task {
                        let ok = await appVM.sendTransfer(toAccount: toAccount, amountText: amount, note: note)
                        if ok {
                            didSubmit = true
                            amount = ""
                            note = ""
                        }
                    }
                }
                .buttonStyle(AtlasButtonStyle())

                if appVM.isLoading {
                    ProgressView("Submitting transfer...")
                }

                if let error = appVM.errorMessage {
                    Text(error)
                        .font(.footnote)
                        .foregroundStyle(.red)
                }
            }
            .navigationTitle("Transfer")
            .alert("Transfer submitted", isPresented: $didSubmit) {
                Button("OK", role: .cancel) { }
            }
        }
    }
}

#Preview {
    TransfersView().environmentObject(AppViewModel())
}
