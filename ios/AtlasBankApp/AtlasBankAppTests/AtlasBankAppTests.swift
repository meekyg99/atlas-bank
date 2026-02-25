import XCTest
@testable import AtlasBankApp

final class AtlasBankAppTests: XCTestCase {
    @MainActor
    func testSignInSetsMFARequired() async {
        let vm = AppViewModel()

        await vm.signIn(email: "user@example.com", password: "StrongPass123")

        XCTAssertTrue(vm.isAuthenticated)
        XCTAssertTrue(vm.requiresMFA)
    }

    @MainActor
    func testVerifyMFAWithSixDigitsUnlocksApp() async {
        let vm = AppViewModel()
        await vm.signIn(email: "user@example.com", password: "StrongPass123")

        await vm.verifyMFA(code: "123456")

        XCTAssertFalse(vm.requiresMFA)
    }
}
