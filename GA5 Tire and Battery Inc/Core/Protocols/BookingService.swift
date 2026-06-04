//
//  BookingService.swift
//  GA5 Tire and Battery Inc
//
//  Future: integrate scheduling API.
//

import Foundation

struct AppointmentRequest {
    var fullName: String
    var phone: String
    var email: String
    var vehicle: String
    var serviceName: String
    var preferredDate: Date
    var notes: String
}

protocol BookingService: Sendable {
    func submitRequest(_ request: AppointmentRequest) async throws
}

struct NoOpBookingService: BookingService {
    func submitRequest(_ request: AppointmentRequest) async throws {
        _ = request
    }
}
