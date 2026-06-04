//
//  BusinessHours.swift
//  GA5 Tire and Battery Inc
//

import Foundation

enum Weekday: Int, CaseIterable, Codable {
    case sunday = 1
    case monday
    case tuesday
    case wednesday
    case thursday
    case friday
    case saturday

    var shortName: String {
        switch self {
        case .sunday: "Sun"
        case .monday: "Mon"
        case .tuesday: "Tue"
        case .wednesday: "Wed"
        case .thursday: "Thu"
        case .friday: "Fri"
        case .saturday: "Sat"
        }
    }
}

struct DayHours: Codable, Hashable {
    let weekday: Weekday
    let open: String?
    let close: String?

    var isClosed: Bool { open == nil || close == nil }

    var displayText: String {
        if isClosed { return "Closed" }
        return "\(open!) – \(close!)"
    }
}

struct BusinessHours: Codable {
    let schedule: [DayHours]

    func hours(for weekday: Weekday) -> DayHours? {
        schedule.first { $0.weekday == weekday }
    }

    func todayStatus(calendar: Calendar = .current) -> String {
        let weekday = Weekday(rawValue: calendar.component(.weekday, from: Date())) ?? .monday
        guard let today = hours(for: weekday) else { return "Hours unavailable" }
        if today.isClosed { return "Closed today" }
        return "Open today \(today.open!) – \(today.close!)"
    }
}
