//
//  ContactMethod.swift
//  GA5 Tire and Battery Inc
//

import Foundation

enum ContactMethodKind: String, Codable {
    case phone
    case sms
    case email
    case website
    case booking
}

struct ContactMethod: Identifiable, Hashable {
    let id: UUID
    let kind: ContactMethodKind
    let label: String
    let value: String
    let systemImageName: String

    init(
        id: UUID = UUID(),
        kind: ContactMethodKind,
        label: String,
        value: String,
        systemImageName: String
    ) {
        self.id = id
        self.kind = kind
        self.label = label
        self.value = value
        self.systemImageName = systemImageName
    }
}
