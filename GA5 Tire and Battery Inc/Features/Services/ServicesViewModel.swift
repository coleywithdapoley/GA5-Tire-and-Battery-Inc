//
//  ServicesViewModel.swift
//  GA5 Tire and Battery Inc
//

import Combine
import Foundation
import SwiftUI

@MainActor
final class ServicesViewModel: ObservableObject {
    @Published var alertMessage: String?

    let introLine = AppCopy.servicesIntro
    let services = SampleData.Services.primary

    private let contactActions: any ContactActionsServing

    private lazy var contactHandler: ContactActionHandler = {
        ContactActionHandler(service: contactActions) { [weak self] message in
            self?.alertMessage = message
        }
    }()

    init(contactActions: (any ContactActionsServing)? = nil) {
        self.contactActions = contactActions ?? ContactActionsService()
    }

    func callForHelp() {
        contactHandler.callShop()
    }

    #if DEBUG
    @MainActor
    static let preview = ServicesViewModel(contactActions: PreviewContactActions())
    #endif
}
