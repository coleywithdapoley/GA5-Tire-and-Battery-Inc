//
//  BookingViewModel.swift
//  GA5 Tire and Battery Inc
//

import Combine
import Foundation
import SwiftUI

@MainActor
final class BookingViewModel: ObservableObject {
    @Published var fullName = ""
    @Published var phone = ""
    @Published var email = ""
    @Published var vehicle = ""
    @Published var serviceType: ServiceTypeOption = .tireInstall
    @Published var preferredDate = Date()
    @Published var notes = ""

    @Published var validationMessage: String?
    @Published var showConfirmation = false
    @Published var confirmationMessage = ""

    let introTitle = AppCopy.bookingIntroTitle
    let introDetail = AppCopy.bookingIntroDetail

    private let bookingService: any BookingService

    init(
        bookingService: (any BookingService)? = nil,
        useSampleDefaults: Bool = false
    ) {
        self.bookingService = bookingService ?? NoOpBookingService()
        if useSampleDefaults {
            applySampleDefaults()
        }
    }

    func submitRequest() {
        guard let request = buildValidatedRequest() else { return }

        Task {
            try? await bookingService.submitRequest(request)
            await MainActor.run {
                confirmationMessage = AppCopy.bookingConfirmation(
                    name: request.fullName,
                    service: request.serviceName,
                    shopName: BusinessConfig.displayName
                )
                showConfirmation = true
                resetForm()
            }
        }
    }

    func applySampleDefaults() {
        fullName = SampleData.BookingForm.fullName
        phone = SampleData.BookingForm.phone
        email = SampleData.BookingForm.email
        vehicle = SampleData.BookingForm.vehicle
        serviceType = SampleData.BookingForm.serviceType
        notes = SampleData.BookingForm.notes
        preferredDate = Date()
    }

    private func buildValidatedRequest() -> AppointmentRequest? {
        let trimmedName = fullName.trimmingCharacters(in: .whitespacesAndNewlines)
        let trimmedPhone = phone.trimmingCharacters(in: .whitespacesAndNewlines)
        let trimmedEmail = email.trimmingCharacters(in: .whitespacesAndNewlines)
        let trimmedVehicle = vehicle.trimmingCharacters(in: .whitespacesAndNewlines)
        let trimmedNotes = notes.trimmingCharacters(in: .whitespacesAndNewlines)

        if trimmedName.isEmpty {
            validationMessage = "Please enter your full name."
            return nil
        }
        if trimmedPhone.count < 10 {
            validationMessage = "Please enter a valid phone number."
            return nil
        }
        if trimmedEmail.isEmpty || !trimmedEmail.contains("@") {
            validationMessage = "Please enter a valid email address."
            return nil
        }
        if trimmedVehicle.isEmpty {
            validationMessage = "Please enter your vehicle (example: 2020 Honda Accord)."
            return nil
        }

        validationMessage = nil
        return AppointmentRequest(
            fullName: trimmedName,
            phone: trimmedPhone,
            email: trimmedEmail,
            vehicle: trimmedVehicle,
            serviceName: serviceType.rawValue,
            preferredDate: preferredDate,
            notes: trimmedNotes
        )
    }

    private func resetForm() {
        fullName = ""
        phone = ""
        email = ""
        vehicle = ""
        serviceType = .tireInstall
        preferredDate = Date()
        notes = ""
    }

    #if DEBUG
    @MainActor
    static var preview: BookingViewModel {
        BookingViewModel(useSampleDefaults: true)
    }
    #endif
}
