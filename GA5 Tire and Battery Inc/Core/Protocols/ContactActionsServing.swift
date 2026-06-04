//
//  ContactActionsServing.swift
//  GA5 Tire and Battery Inc
//

import Foundation

enum ContactActionError: LocalizedError {
    case invalidURL
    case actionUnavailable

    var errorDescription: String? {
        switch self {
        case .invalidURL:
            "That link is not valid. Please try again or call the shop."
        case .actionUnavailable:
            "This action is not available on your device."
        }
    }
}

protocol ContactActionsServing: Sendable {
    func call(phoneDigits: String) throws
    func sendSMS(phoneDigits: String, body: String?) throws
    func openEmail(address: String) throws
    func openMaps(query: String) throws
    func openURL(_ url: URL) throws
}
