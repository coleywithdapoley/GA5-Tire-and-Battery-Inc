//
//  ServicesHelpSection.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct ServicesHelpSection: View {
    let onCallForHelp: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: Spacing.md) {
            SectionHeader(
                title: AppCopy.servicesHelpTitle,
                subtitle: AppCopy.servicesHelpSubtitle
            )
            PrimaryButton(AppCopy.callForHelp, systemImageName: "phone.fill", action: onCallForHelp)
        }
        .appAccentPanel()
    }
}

#Preview {
    ServicesHelpSection(onCallForHelp: {})
        .padding()
        .appScreenBackground()
}
