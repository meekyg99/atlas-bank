import SwiftUI

struct LoginView: View {
    @EnvironmentObject private var appVM: AppViewModel
    @State private var email = ""
    @State private var password = ""

    var body: some View {
        ZStack {
            AtlasTheme.background.ignoresSafeArea()

            VStack(spacing: 20) {
                Spacer()

                AsyncImage(url: URL(string: "https://res.cloudinary.com/darhndmms/image/upload/v1771652385/images_ymupdp.png")) { image in
                    image
                        .resizable()
                        .scaledToFit()
                        .frame(width: 88, height: 88)
                } placeholder: {
                    ProgressView()
                }

                Text("Chase")
                    .font(.largeTitle.bold())
                    .foregroundStyle(AtlasTheme.primary)

                VStack(spacing: 12) {
                    TextField("Email", text: $email)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .padding()
                        .background(.white)
                        .clipShape(RoundedRectangle(cornerRadius: 12))

                    SecureField("Password", text: $password)
                        .padding()
                        .background(.white)
                        .clipShape(RoundedRectangle(cornerRadius: 12))
                }

                Button("Sign In") {
                    Task {
                        await appVM.signIn(email: email, password: password)
                    }
                }
                .buttonStyle(AtlasButtonStyle())

                if appVM.isLoading {
                    ProgressView("Signing in...")
                }

                if let error = appVM.errorMessage {
                    Text(error)
                        .font(.footnote)
                        .foregroundStyle(.red)
                        .multilineTextAlignment(.center)
                }

                Button("Don't have an account? Create one") {
                    appVM.showSignUp = true
                }
                .font(.footnote)
                .foregroundStyle(AtlasTheme.primary)

                Spacer()
            }
            .padding()
        }
    }
}

#Preview {
    LoginView().environmentObject(AppViewModel())
}
