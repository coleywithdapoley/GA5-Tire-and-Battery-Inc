//
//  ContactQuickActionsSection.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct ContactQuickActionsSection: View {
    let onCall: () -> Void
    let onDirections: () -> Void
    let onRequestService: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: Spacing.md) {
            SectionHeader(title: AppCopy.quickActions)
            PrimaryButton(AppCopy.callNow, systemImageName: "phone.fill", action: onCall)
            PrimaryButton(AppCopy.getDirections, systemImageName: "map.fill", action: onDirections)
            SecondaryButton(AppCopy.requestService, systemImageName: "calendar.badge.plus", action: onRequestService)
        }
    }
}

#Preview {
    ContactQuickActionsSection(onCall: {}, onDirections: {}, onRequestService: {})
        .padding()
        .appScreenBackground()
}
