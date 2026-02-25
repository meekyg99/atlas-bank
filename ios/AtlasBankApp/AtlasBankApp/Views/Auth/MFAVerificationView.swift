import SwiftUI

struct MFAVerificationView: View {
    @EnvironmentObject private var appVM: AppViewModel
    @State private var code = ""

    var body: some View {
        ZStack {
            AtlasTheme.background.ignoresSafeArea()

            VStack(alignment: .leading, spacing: 16) {
                Text("Two-Factor Verification")
                    .font(.title2.bold())

                Text("Enter the 6-digit code sent to your device.")
                    .foregroundStyle(AtlasTheme.textSecondary)

                TextField("123456", text: $code)
                    .keyboardType(.numberPad)
                    .padding()
                    .background(.white)
                    .clipShape(RoundedRectangle(cornerRadius: 12))

                Button("Verify") {
                    Task {
                        await appVM.verifyMFA(code: code)
                    }
                }
                .buttonStyle(AtlasButtonStyle())

                if appVM.isLoading {
                    ProgressView("Verifying...")
                }

                if let error = appVM.errorMessage {
                    Text(error)
                        .font(.footnote)
                        .foregroundStyle(.red)
                        .multilineTextAlignment(.leading)
                }

                Spacer()
            }
            .padding()
        }
    }
}

#Preview {
    MFAVerificationView().environmentObject(AppViewModel())
}
