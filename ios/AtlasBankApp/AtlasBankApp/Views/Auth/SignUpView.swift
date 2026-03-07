import SwiftUI

struct SignUpView: View {
    @EnvironmentObject private var appVM: AppViewModel
    @State private var email = ""
    @State private var username = ""
    @State private var password = ""
    @State private var confirmPassword = ""
    @State private var localError: String?

    var body: some View {
        ZStack {
            AtlasTheme.background.ignoresSafeArea()

            ScrollView {
                VStack(spacing: 20) {
                    Spacer().frame(height: 20)

                    AsyncImage(url: URL(string: "https://res.cloudinary.com/darhndmms/image/upload/v1771652385/images_ymupdp.png")) { image in
                        image
                            .resizable()
                            .scaledToFit()
                            .frame(width: 88, height: 88)
                    } placeholder: {
                        ProgressView()
                    }

                    Text("Create your profile")
                        .font(.title2.bold())
                        .foregroundStyle(AtlasTheme.primary)

                    Text("Sign up with email, password, and a username.")
                        .font(.subheadline)
                        .foregroundStyle(AtlasTheme.textSecondary)
                        .multilineTextAlignment(.center)

                    VStack(spacing: 12) {
                        TextField("Email", text: $email)
                            .textInputAutocapitalization(.never)
                            .autocorrectionDisabled()
                            .keyboardType(.emailAddress)
                            .padding()
                            .background(.white)
                            .clipShape(RoundedRectangle(cornerRadius: 12))

                        TextField("Username", text: $username)
                            .textInputAutocapitalization(.never)
                            .autocorrectionDisabled()
                            .padding()
                            .background(.white)
                            .clipShape(RoundedRectangle(cornerRadius: 12))

                        SecureField("Password", text: $password)
                            .padding()
                            .background(.white)
                            .clipShape(RoundedRectangle(cornerRadius: 12))

                        SecureField("Confirm password", text: $confirmPassword)
                            .padding()
                            .background(.white)
                            .clipShape(RoundedRectangle(cornerRadius: 12))
                    }

                    Button("Create account") {
                        localError = nil
                        guard password == confirmPassword else {
                            localError = "Passwords do not match."
                            return
                        }
                        Task {
                            await appVM.signUp(email: email, username: username, password: password)
                        }
                    }
                    .buttonStyle(AtlasButtonStyle())

                    if appVM.isLoading {
                        ProgressView("Creating account...")
                    }

                    if let error = localError ?? appVM.errorMessage {
                        Text(error)
                            .font(.footnote)
                            .foregroundStyle(.red)
                            .multilineTextAlignment(.center)
                    }

                    Button("Already have an account? Sign in") {
                        appVM.showSignUp = false
                    }
                    .font(.footnote)
                    .foregroundStyle(AtlasTheme.primary)

                    Spacer()
                }
                .padding()
            }
        }
    }
}

#Preview {
    SignUpView().environmentObject(AppViewModel())
}
