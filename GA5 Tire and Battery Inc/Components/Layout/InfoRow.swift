//
//  InfoRow.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct InfoRow: View {
    let systemImageName: String
    let title: String
    let value: String
    var action: (() -> Void)?

    var body: some View {
        Group {
            if let action {
                Button(action: action) { rowContent }
                    .buttonStyle(.plain)
            } else {
                rowContent
            }
        }
        .accessibilityElement(children: .combine)
    }

    private var rowContent: some View {
        HStack(alignment: .top, spacing: Spacing.md) {
            Image(systemName: systemImageName)
                .font(.appSubheadline)
                .foregroundStyle(Color.accent)
                .frame(width: AppTheme.Layout.iconRowWidth)
            VStack(alignment: .leading, spacing: Spacing.xs) {
                Text(title)
                    .font(.appCaption)
                    .foregroundStyle(Color.textSecondary)
                Text(value)
                    .font(.appBody)
                    .foregroundStyle(Color.textPrimary)
                    .multilineTextAlignment(.leading)
            }
            Spacer(minLength: 0)
            if action != nil {
                Image(systemName: "chevron.right")
                    .font(.caption)
                    .foregroundStyle(Color.textSecondary)
            }
        }
        .appCardStyle()
    }
}

#Preview {
    InfoRow(systemImageName: "clock.fill", title: "Hours", value: "Mon–Fri 8:00 AM – 6:00 PM")
        .padding()
        .appScreenBackground()
}
