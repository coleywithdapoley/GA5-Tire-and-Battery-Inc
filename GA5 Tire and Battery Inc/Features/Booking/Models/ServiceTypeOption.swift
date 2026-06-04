//
//  ServiceTypeOption.swift
//  GA5 Tire and Battery Inc
//

import Foundation

enum ServiceTypeOption: String, CaseIterable, Identifiable {
    case tireInstall = "Tire Install"
    case batteryReplacement = "Battery Replacement"
    case tireRotation = "Tire Rotation"
    case flatRepair = "Flat Repair"
    case generalService = "General Service"

    var id: String { rawValue }
}
