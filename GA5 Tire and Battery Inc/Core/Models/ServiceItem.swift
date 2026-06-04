//
//  ServiceItem.swift
//  GA5 Tire and Battery Inc
//

import Foundation

struct ServiceItem: Identifiable, Codable, Hashable {
    let id: UUID
    let name: String
    let description: String
    let systemImageName: String
    let isFeatured: Bool

    init(
        id: UUID = UUID(),
        name: String,
        description: String,
        systemImageName: String,
        isFeatured: Bool = false
    ) {
        self.id = id
        self.name = name
        self.description = description
        self.systemImageName = systemImageName
        self.isFeatured = isFeatured
    }
}
