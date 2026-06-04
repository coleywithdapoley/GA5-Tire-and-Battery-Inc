//
//  ServiceCard.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct ServiceCard: View {
    let service: ServiceItem
    var compact: Bool = false

    var body: some View {
        VStack(alignment: .leading, spacing: Spacing.sm) {
            Image(systemName: service.systemImageName)
                .font(compact ? .title3 : .title2)
                .foregroundStyle(Color.accent)
            Text(service.name)
                .font(compact ? .appSubheadline : .appHeadline)
                .foregroundStyle(Color.primary)
                .lineLimit(2)
            if !compact {
                Text(service.description)
                    .font(.appCaption)
                    .foregroundStyle(Color.textSecondary)
                    .lineLimit(3)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .appCardStyle()
    }
}

#Preview {
    ServiceCard(service: SampleData.Services.tireInstall)
        .padding()
        .appScreenBackground()
}
