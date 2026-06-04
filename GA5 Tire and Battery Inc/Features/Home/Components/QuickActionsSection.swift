//
//  QuickActionsSection.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct QuickActionsSection: View {
    let onCall: () -> Void
    let onRequestService: () -> Void
    let onDirections: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: Spacing.md) {
            SectionHeader(title: AppCopy.quickActions)
            PrimaryButton(AppCopy.callNow, systemImageName: "phone.fill", action: onCall)
            PrimaryButton(AppCopy.requestService, systemImageName: "calendar.badge.plus", action: onRequestService)
            SecondaryButton(AppCopy.getDirections, systemImageName: "map.fill", action: onDirections)
        }
    }
}

#Preview {
    QuickActionsSection(onCall: {}, onRequestService: {}, onDirections: {})
        .padding()
        .appScreenBackground()
}
