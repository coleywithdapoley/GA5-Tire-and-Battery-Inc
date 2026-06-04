//
//  SampleData.swift
//  GA5 Tire and Battery Inc
//
//  Centralized demo content for the app and SwiftUI previews.
//  Replace values in BusinessConfig when production details are confirmed.
//

import Foundation

enum SampleData {
    // Stable IDs keep previews and lists consistent across launches.
    private enum ServiceID {
        static let tireInstall = UUID(uuidString: "A1000001-0000-4000-8000-000000000001")!
        static let battery = UUID(uuidString: "A1000002-0000-4000-8000-000000000002")!
        static let rotation = UUID(uuidString: "A1000003-0000-4000-8000-000000000003")!
        static let flatRepair = UUID(uuidString: "A1000004-0000-4000-8000-000000000004")!
        static let alignment = UUID(uuidString: "A1000005-0000-4000-8000-000000000005")!
        static let oilChange = UUID(uuidString: "A1000006-0000-4000-8000-000000000006")!
        static let brakes = UUID(uuidString: "A1000007-0000-4000-8000-000000000007")!
        static let maintenance = UUID(uuidString: "A1000008-0000-4000-8000-000000000008")!
    }

    enum Business {
        static let displayName = "GA5 Tire and Battery Inc"
        static let tagline = "Tires, batteries, and dependable auto service in North Georgia"
        static let phone = "(770) 555-0142"
        static let phoneDigits = "7705550142"
        static let email = "service@ga5tireandbattery.com"
        static let streetAddress = "2840 Peachtree Industrial Blvd"
        static let city = "Duluth"
        static let state = "GA"
        static let postalCode = "30097"
        static let websiteURLString = "https://www.ga5tireandbattery.com"
        static let bookingURLString = ""

        static var fullAddress: String {
            "\(streetAddress), \(city), \(state) \(postalCode)"
        }

        static let hours = BusinessHours(schedule: [
            DayHours(weekday: .monday, open: "8:00 AM", close: "6:00 PM"),
            DayHours(weekday: .tuesday, open: "8:00 AM", close: "6:00 PM"),
            DayHours(weekday: .wednesday, open: "8:00 AM", close: "6:00 PM"),
            DayHours(weekday: .thursday, open: "8:00 AM", close: "6:00 PM"),
            DayHours(weekday: .friday, open: "8:00 AM", close: "6:00 PM"),
            DayHours(weekday: .saturday, open: "8:00 AM", close: "2:00 PM"),
            DayHours(weekday: .sunday, open: nil, close: nil)
        ])
    }

    enum Services {
        static let tireInstall = ServiceItem(
            id: ServiceID.tireInstall,
            name: "Tire Install",
            description: "New tire mounting, balancing, and a quick safety check before you roll out.",
            systemImageName: "circle.circle",
            isFeatured: true
        )

        static let batteryReplacement = ServiceItem(
            id: ServiceID.battery,
            name: "Battery Replacement",
            description: "Battery test, terminal cleaning, and replacement with charging system check.",
            systemImageName: "bolt.car.fill",
            isFeatured: true
        )

        static let tireRotation = ServiceItem(
            id: ServiceID.rotation,
            name: "Tire Rotation",
            description: "Rotate tires to promote even wear and extend tread life.",
            systemImageName: "arrow.triangle.2.circlepath",
            isFeatured: true
        )

        static let flatRepair = ServiceItem(
            id: ServiceID.flatRepair,
            name: "Flat Repair",
            description: "Repair punctures when the tire is safe to service — we will advise if replacement is needed.",
            systemImageName: "wrench.and.screwdriver.fill",
            isFeatured: true
        )

        static let alignment = ServiceItem(
            id: ServiceID.alignment,
            name: "Wheel Alignment",
            description: "Precision alignment to reduce uneven wear and improve handling.",
            systemImageName: "arrow.left.and.right",
            isFeatured: false
        )

        static let oilChange = ServiceItem(
            id: ServiceID.oilChange,
            name: "Oil Change",
            description: "Conventional or synthetic oil change with fluid top-offs.",
            systemImageName: "drop.fill",
            isFeatured: false
        )

        static let brakeService = ServiceItem(
            id: ServiceID.brakes,
            name: "Brake Service",
            description: "Brake inspection, pads, rotors, and fluid service.",
            systemImageName: "exclamationmark.brake.signal",
            isFeatured: false
        )

        static let generalMaintenance = ServiceItem(
            id: ServiceID.maintenance,
            name: "General Maintenance",
            description: "Filters, fluids, and preventative checks to keep you road-ready.",
            systemImageName: "gearshape.2",
            isFeatured: false
        )

        /// Full shop catalog.
        static let catalog: [ServiceItem] = [
            tireInstall,
            batteryReplacement,
            tireRotation,
            flatRepair,
            alignment,
            oilChange,
            brakeService,
            generalMaintenance
        ]

        /// Primary list shown on the Services tab.
        static let primary: [ServiceItem] = [
            tireInstall,
            batteryReplacement,
            tireRotation,
            flatRepair
        ]

        static var featured: [ServiceItem] {
            catalog.filter(\.isFeatured)
        }
    }

    enum BookingForm {
        static let fullName = "Jordan Mitchell"
        static let phone = "7705550198"
        static let email = "jordan.mitchell@email.com"
        static let vehicle = "2020 Honda Accord"
        static let notes = "Front tires wearing on the outside. Would like rotation and a tread check."
        static let serviceType: ServiceTypeOption = .tireRotation
    }
}
