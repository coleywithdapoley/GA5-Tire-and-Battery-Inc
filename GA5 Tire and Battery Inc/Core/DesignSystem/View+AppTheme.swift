//
//  View+AppTheme.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

extension View {
    /// Standard screen backdrop for scrollable tabs.
    func appScreenBackground() -> some View {
        background(Color.surface)
    }

    /// Card / row surface with corner radius and light shadow.
    func appCardStyle(inset: CGFloat = Spacing.md) -> some View {
        self
            .padding(inset)
            .background(Color.surfaceElevated)
            .clipShape(RoundedRectangle(cornerRadius: AppRadius.md))
            .shadow(
                color: Color.black.opacity(AppTheme.Shadow.cardOpacity),
                radius: AppTheme.Shadow.cardRadius,
                y: AppTheme.Shadow.cardYOffset
            )
    }

    /// Subtle branded panel (trust lines, help callouts).
    func appAccentPanel(inset: CGFloat = Spacing.md) -> some View {
        self
            .padding(inset)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Color.surfaceAccent)
            .clipShape(RoundedRectangle(cornerRadius: AppRadius.md))
    }
}
