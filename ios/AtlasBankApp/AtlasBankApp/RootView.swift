import SwiftUI

struct RootView: View {
    @EnvironmentObject private var appVM: AppViewModel

    var body: some View {
        Group {
            if !appVM.isAuthenticated {
                LoginView()
            } else if appVM.requiresMFA {
                MFAVerificationView()
            } else {
                MainTabView()
            }
        }
        .preferredColorScheme(.light)
    }
}

#Preview {
    RootView()
        .environmentObject(AppViewModel())
}
