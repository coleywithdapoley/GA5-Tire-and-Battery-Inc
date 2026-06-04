//
//  AppCopy.swift
//  GA5 Tire and Battery Inc
//
//  Shared user-facing strings for consistent CTAs and messaging.
//

import Foundation

enum AppCopy {
    // MARK: - CTAs

    static let callNow = "Call Now"
    static let getDirections = "Get Directions"
    static let requestService = "Request Service"
    static let sendRequest = "Send Request"
    static let requestThisService = "Request This Service"
    static let callForHelp = "Call for Help"

    // MARK: - Section titles

    static let quickActions = "Quick Actions"
    static let popularServices = "Popular Services"
    static let ourServices = "Our Services"
    static let businessInfo = "Business Info"
    static let businessHours = "Business Hours"

    // MARK: - Supporting copy

    static let homeServicesSubtitle = "Same-day options available for many tire and battery services."
    static let servicesIntro =
        "Tires, batteries, rotations, and repairs — done right for daily drivers and fleet vehicles."
    static let bookingIntroTitle = "Request an Appointment"
    static let bookingIntroDetail =
        "Tell us about your vehicle and what you need. We will call or text to confirm your appointment time."
    static let trustBanner =
        "Need fast help? Call us — we will help you pick the right tire, battery, or repair service."
    static let servicesHelpTitle = "Not sure what you need?"
    static let servicesHelpSubtitle =
        "Describe your issue by phone and our team will recommend the right service."
    static let demoBookingNotice =
        "Demo mode: requests stay on this device until shop booking is connected."
    static let mapPreviewHint = "Tap to open in Maps"

    // MARK: - Alerts

    static let alertUnableToComplete = "Unable to Complete"
    static let alertCheckForm = "Check Your Form"
    static let alertRequestReceived = "Request Received"
    static let alertOK = "OK"

    static func bookingConfirmation(name: String, service: String, shopName: String) -> String {
        """
        Thank you, \(name). Your \(service) request is recorded.

        Demo mode — nothing was sent to \(shopName) yet. We will confirm by phone once live booking is enabled.
        """
    }
}
