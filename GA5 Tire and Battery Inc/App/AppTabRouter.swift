//
//  AppTabRouter.swift
//  GA5 Tire and Battery Inc
//
//  Shared tab selection for cross-tab actions (e.g. Contact → Request).
//

import Combine
import SwiftUI

@MainActor
final class AppTabRouter: ObservableObject {
    @Published var selectedTab: AppTab = .home

    func select(_ tab: AppTab) {
        selectedTab = tab
    }

    func openRequestService() {
        selectedTab = .request
    }
}
