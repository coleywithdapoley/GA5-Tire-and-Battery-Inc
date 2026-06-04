//
//  ContactActionHandler.swift
//  GA5 Tire and Battery Inc
//

import Foundation

@MainActor
struct ContactActionHandler {
    let service: any ContactActionsServing
    let onError: (String) -> Void

    func perform(_ action: () throws -> Void) {
        do {
            try action()
        } catch {
            onError(error.localizedDescription)
        }
    }

    func callShop() {
        perform { try service.call(phoneDigits: BusinessConfig.phoneDigits) }
    }

    func textShop() {
        perform { try service.sendSMS(phoneDigits: BusinessConfig.smsPhoneDigits, body: nil) }
    }

    func openBooking() {
        guard let url = BusinessConfig.effectiveBookingURL else {
            onError(ContactActionError.invalidURL.localizedDescription)
            return
        }
        if url.scheme == "tel" {
            perform { try service.call(phoneDigits: BusinessConfig.phoneDigits) }
        } else {
            perform { try service.openURL(url) }
        }
    }

    func openDirections() {
        perform { try service.openMaps(query: BusinessConfig.fullAddress) }
    }

    func openWebsite() {
        guard let url = URL(string: BusinessConfig.websiteURLString) else {
            onError(ContactActionError.invalidURL.localizedDescription)
            return
        }
        perform { try service.openURL(url) }
    }

    func openEmail() {
        perform { try service.openEmail(address: BusinessConfig.email) }
    }

    func open(method: ContactMethod) {
        switch method.kind {
        case .phone:
            perform { try service.call(phoneDigits: method.value) }
        case .sms:
            perform { try service.sendSMS(phoneDigits: method.value, body: nil) }
        case .email:
            perform { try service.openEmail(address: method.value) }
        case .website, .booking:
            guard let url = URL(string: method.value) else {
                onError(ContactActionError.invalidURL.localizedDescription)
                return
            }
            if url.scheme == "tel" {
                perform { try service.call(phoneDigits: BusinessConfig.phoneDigits) }
            } else {
                perform { try service.openURL(url) }
            }
        }
    }
}
