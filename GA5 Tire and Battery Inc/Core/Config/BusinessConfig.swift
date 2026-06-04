//
//  BusinessConfig.swift
//  GA5 Tire and Battery Inc
//
//  Production-facing config. Demo values come from SampleData until you replace them.
//

import Foundation

enum BusinessConfig {
    static let displayName = SampleData.Business.displayName
    static let tagline = SampleData.Business.tagline

    static let phone = SampleData.Business.phone
    static let phoneDigits = SampleData.Business.phoneDigits
    static let smsPhoneDigits = phoneDigits

    static let email = SampleData.Business.email

    static let streetAddress = SampleData.Business.streetAddress
    static let city = SampleData.Business.city
    static let state = SampleData.Business.state
    static let postalCode = SampleData.Business.postalCode

    static var fullAddress: String {
        SampleData.Business.fullAddress
    }

    static var mapsQuery: String {
        fullAddress.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) ?? fullAddress
    }

    static let bookingURLString = SampleData.Business.bookingURLString
    static let websiteURLString = SampleData.Business.websiteURLString

    static let hours = SampleData.Business.hours

    static let services = SampleData.Services.catalog

    static var featuredServices: [ServiceItem] {
        SampleData.Services.featured
    }

    static var contactMethods: [ContactMethod] {
        var methods: [ContactMethod] = [
            ContactMethod(kind: .phone, label: AppCopy.callNow, value: phoneDigits, systemImageName: "phone.fill"),
            ContactMethod(kind: .sms, label: "Text Shop", value: smsPhoneDigits, systemImageName: "message.fill"),
            ContactMethod(kind: .email, label: "Email", value: email, systemImageName: "envelope.fill")
        ]
        if let booking = effectiveBookingURL?.absoluteString, !bookingURLString.isEmpty {
            methods.append(
                ContactMethod(kind: .booking, label: AppCopy.requestService, value: booking, systemImageName: "calendar.badge.plus")
            )
        }
        if URL(string: websiteURLString) != nil {
            methods.append(
                ContactMethod(kind: .website, label: "Website", value: websiteURLString, systemImageName: "globe")
            )
        }
        return methods
    }

    static var effectiveBookingURL: URL? {
        if let url = URL(string: bookingURLString), !bookingURLString.isEmpty {
            return url
        }
        return URL(string: "tel:\(phoneDigits)")
    }
}
