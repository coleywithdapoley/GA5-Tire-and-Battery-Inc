//
//  AppTab.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

/// Top-level sections shown in the root tab bar.
enum AppTab: Hashable, CaseIterable {
    case home
    case services
    case request
    case contact

    var title: String {
        switch self {
        case .home: "Home"
        case .services: "Services"
        case .request: "Request"
        case .contact: "Contact"
        }
    }

    var systemImage: String {
        switch self {
        case .home: "house.fill"
        case .services: "wrench.and.screwdriver.fill"
        case .request: "calendar.badge.plus"
        case .contact: "mappin.and.ellipse"
        }
    }

    @ViewBuilder
    func rootContent(selectTab: @escaping (AppTab) -> Void) -> some View {
        switch self {
        case .home:
            HomeView()
        case .services:
            ServicesView()
        case .request:
            BookingView()
        case .contact:
            ContactView()
        }
    }
}
