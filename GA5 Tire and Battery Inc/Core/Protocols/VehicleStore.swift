//
//  VehicleStore.swift
//  GA5 Tire and Battery Inc
//
//  Future: saved vehicles and vehicle selector.
//

import Foundation

struct Vehicle: Identifiable, Codable, Hashable {
    let id: UUID
    var year: String
    var make: String
    var model: String
    var nickname: String?

    var displayName: String {
        if let nickname, !nickname.isEmpty { return nickname }
        return "\(year) \(make) \(model)"
    }
}

protocol VehicleStore: Sendable {
    func loadVehicles() async -> [Vehicle]
    func save(_ vehicle: Vehicle) async throws
}

struct EmptyVehicleStore: VehicleStore {
    func loadVehicles() async -> [Vehicle] { [] }
    func save(_ vehicle: Vehicle) async throws {
        _ = vehicle
    }
}
