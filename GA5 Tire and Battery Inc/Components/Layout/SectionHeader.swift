//
//  SectionHeader.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct SectionHeader: View {
    let title: String
    var subtitle: String?

    var body: some View {
        VStack(alignment: .leading, spacing: Spacing.xs) {
            Text(title)
                .font(.appHeadline)
                .foregroundStyle(Color.primary)
            if let subtitle {
                Text(subtitle)
                    .font(.appCaption)
                    .foregroundStyle(Color.textSecondary)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

#Preview {
    SectionHeader(title: "Our Services", subtitle: "What we offer")
        .padding()
}
