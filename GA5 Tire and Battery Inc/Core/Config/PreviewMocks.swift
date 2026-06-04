//
//  PreviewMocks.swift
//  GA5 Tire and Battery Inc
//

import Foundation

#if DEBUG
struct PreviewContactActions: ContactActionsServing {
    func call(phoneDigits: String) throws { _ = phoneDigits }
    func sendSMS(phoneDigits: String, body: String?) throws { _ = phoneDigits; _ = body }
    func openEmail(address: String) throws { _ = address }
    func openMaps(query: String) throws { _ = query }
    func openURL(_ url: URL) throws { _ = url }
}
#endif
