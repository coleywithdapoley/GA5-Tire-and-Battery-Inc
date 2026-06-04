//
//  ContactActionsService.swift
//  GA5 Tire and Battery Inc
//

import UIKit

struct ContactActionsService: ContactActionsServing {
    func call(phoneDigits: String) throws {
        try openURLString("tel:\(sanitizeDigits(phoneDigits))")
    }

    func sendSMS(phoneDigits: String, body: String?) throws {
        var urlString = "sms:\(sanitizeDigits(phoneDigits))"
        if let body, let encoded = body.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) {
            urlString += "&body=\(encoded)"
        }
        try openURLString(urlString)
    }

    func openEmail(address: String) throws {
        try openURLString("mailto:\(address)")
    }

    func openMaps(query: String) throws {
        let encoded = query.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) ?? query
        try openURLString("http://maps.apple.com/?q=\(encoded)")
    }

    func openURL(_ url: URL) throws {
        guard UIApplication.shared.canOpenURL(url) else {
            throw ContactActionError.actionUnavailable
        }
        UIApplication.shared.open(url)
    }

    private func openURLString(_ string: String) throws {
        guard let url = URL(string: string) else {
            throw ContactActionError.invalidURL
        }
        try openURL(url)
    }

    private func sanitizeDigits(_ value: String) -> String {
        value.filter { $0.isNumber }
    }
}
