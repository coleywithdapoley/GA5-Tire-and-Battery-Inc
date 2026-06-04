//
//  HomeViewModel.swift
//  GA5 Tire and Battery Inc
//

import Combine
import Foundation
import SwiftUI

@MainActor
final class HomeViewModel: ObservableObject {
    @Published var alertMessage: String?

    let businessName = BusinessConfig.displayName
    let tagline = BusinessConfig.tagline
    let todayHoursStatus = BusinessConfig.hours.todayStatus()
    let featuredServices = BusinessConfig.featuredServices
    let phoneDisplay = BusinessConfig.phone
    let popularServicesSubtitle = AppCopy.homeServicesSubtitle

    private let contactActions: any ContactActionsServing

    private lazy var contactHandler: ContactActionHandler = {
        ContactActionHandler(service: contactActions) { [weak self] message in
            self?.alertMessage = message
        }
    }()

    init(contactActions: (any ContactActionsServing)? = nil) {
        self.contactActions = contactActions ?? ContactActionsService()
    }

    func callShop() { contactHandler.callShop() }
    func getDirections() { contactHandler.openDirections() }

    #if DEBUG
    @MainActor
    static var preview: HomeViewModel {
        HomeViewModel(contactActions: PreviewContactActions())
    }
    #endif
}
