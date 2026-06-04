//
//  ServiceCardView.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct ServiceCardView: View {
    let service: ServiceItem
    let onRequest: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: Spacing.md) {
            HStack(alignment: .top, spacing: Spacing.md) {
                Image(systemName: service.systemImageName)
                    .font(.title2)
                    .foregroundStyle(Color.accent)
                    .frame(width: 36, height: 36)
                    .accessibilityHidden(true)

                VStack(alignment: .leading, spacing: Spacing.xs) {
                    Text(service.name)
                        .font(.appHeadline)
                        .foregroundStyle(Color.primary)
                    Text(service.description)
                        .font(.appBody)
                        .foregroundStyle(Color.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }

            SecondaryButton(AppCopy.requestThisService, systemImageName: "arrow.right.circle", action: onRequest)
        }
        .appCardStyle()
        .accessibilityElement(children: .contain)
    }
}

#Preview {
    ServiceCardView(service: SampleData.Services.tireInstall, onRequest: {})
        .padding()
        .appScreenBackground()
}
