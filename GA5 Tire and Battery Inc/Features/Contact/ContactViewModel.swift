//
//  ContactViewModel.swift
//  GA5 Tire and Battery Inc
//

import Combine
import Foundation
import SwiftUI

@MainActor
final class ContactViewModel: ObservableObject {
    @Published var alertMessage: String?

    let trustLine = AppCopy.trustBanner
    let businessName = BusinessConfig.displayName
    let address = BusinessConfig.fullAddress
    let phone = BusinessConfig.phone
    let email = BusinessConfig.email
    let hoursSchedule = BusinessConfig.hours.schedule

    private let contactActions: any ContactActionsServing

    private lazy var contactHandler: ContactActionHandler = {
        ContactActionHandler(service: contactActions) { [weak self] message in
            self?.alertMessage = message
        }
    }()

    init(contactActions: (any ContactActionsServing)? = nil) {
        self.contactActions = contactActions ?? ContactActionsService()
    }

    func callShop() {
        contactHandler.callShop()
    }

    func getDirections() {
        contactHandler.openDirections()
    }

    func openEmail() {
        contactHandler.openEmail()
    }

    #if DEBUG
    @MainActor
    static var preview: ContactViewModel {
        ContactViewModel(contactActions: PreviewContactActions())
    }
    #endif
}
